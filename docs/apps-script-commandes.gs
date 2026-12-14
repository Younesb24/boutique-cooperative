/**
 * COOP-32 — Suivi des commandes et pré-commandes (Google Apps Script)
 *
 * À coller dans la Google Sheet « Gestion - Coopérative » :
 * Extensions → Apps Script → remplacer tout le code par ce fichier → Enregistrer.
 *
 * 1. Changez SECRET ci-dessous (un mot que vous inventez), puis le même mot dans Vercel (ORDERS_SECRET).
 * 2. Exécutez une fois la fonction « installer » (menu en haut → installer → Exécuter, autorisez l'accès) :
 *    elle crée l'onglet « Commandes », les en-têtes et la liste déroulante du statut.
 * 3. Déployer → Nouveau déploiement → type « Application Web »
 *    Exécuter en tant que : Moi · Qui peut accéder : Tout le monde → Déployer.
 *    Copiez l'URL (…/exec) dans Vercel (ORDERS_WEBHOOK_URL), puis Redeploy.
 *
 * 4. (Optionnel) Exécutez une fois « tableauDeBord » : crée l'onglet « Tableau de bord » (chiffres + camembert).
 *
 * L'onglet « Commandes » n'est jamais publié sur le Web : il contient des données clients.
 */

const SECRET = "CHANGE-MOI";
const SHEET_NAME = "Commandes";
const HEADERS = ["Date", "Référence", "Type", "Nom", "Téléphone", "Ville", "Produits", "Total (DH)", "Statut"];
const STATUTS = ["À confirmer", "Confirmée", "Livrée", "Annulée"];

function installer() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight("bold");
  sheet.setFrozenRows(1);
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUTS, true).build();
  sheet.getRange(2, HEADERS.length, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reponse({ ok: false, error: "JSON invalide" });
  }
  if (data.secret !== SECRET) return reponse({ ok: false, error: "Secret invalide" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // deux commandes en même temps ne s'écrasent pas
  try {
    const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    if (!sheet) return reponse({ ok: false, error: "Onglet Commandes absent : exécutez installer()" });
    sheet.appendRow([
      new Date(),
      data.reference,
      data.type,
      data.nom || "",
      data.telephone || "",
      data.ville || "",
      data.produits,
      data.total,
      "À confirmer",
    ]);
  } finally {
    lock.releaseLock();
  }
  return reponse({ ok: true });
}

function reponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Tableau de bord du gérant (à exécuter une fois : menu des fonctions → tableauDeBord → Exécuter).
 * Crée l'onglet « Tableau de bord » : les chiffres se mettent à jour tout seuls à chaque commande.
 * On peut le relancer sans risque : il recrée l'onglet à l'identique.
 */
function tableauDeBord() {
  const ss = SpreadsheetApp.getActive();
  const NOM = "Tableau de bord";
  let sh = ss.getSheetByName(NOM);
  if (sh) {
    sh.clear();
    sh.getCharts().forEach((c) => sh.removeChart(c));
  } else {
    sh = ss.insertSheet(NOM, 0);
  }

  const TYPE = "Commandes!C2:C", STATUT = "Commandes!I2:I", TOTAL = "Commandes!H2:H", DATE = "Commandes!A2:A";
  const VERT = "#2f6b3a";

  // Titre
  sh.getRange("A1").setValue("Tableau de bord — Coopérative de l'Oriental").setFontSize(16).setFontWeight("bold").setFontColor(VERT);
  sh.getRange("A2").setValue("Se met à jour automatiquement à chaque commande du site.").setFontStyle("italic").setFontColor("#777777");

  // 1. Nombre de commandes par statut
  sh.getRange("A4:D4").setValues([["Statut", "Commandes", "Pré-commandes", "Total"]]);
  STATUTS.forEach((statut, i) => {
    const r = 5 + i;
    sh.getRange(r, 1, 1, 4).setFormulas([[
      `="${statut}"`,
      `=COUNTIFS(${TYPE},"Commande",${STATUT},A${r})`,
      `=COUNTIFS(${TYPE},"Pré-commande",${STATUT},A${r})`,
      `=B${r}+C${r}`,
    ]]);
  });
  const fin = 4 + STATUTS.length; // ligne 8
  sh.getRange(fin + 1, 1, 1, 4).setFormulas([[
    `="Total"`, `=SUM(B5:B${fin})`, `=SUM(C5:C${fin})`, `=SUM(D5:D${fin})`,
  ]]).setFontWeight("bold");

  // 2. Chiffre d'affaires
  const ca = fin + 3; // ligne 11
  sh.getRange(ca, 1, 1, 2).setValues([["Chiffre d'affaires", "Montant (DH)"]]);
  sh.getRange(ca + 1, 1, 5, 2).setFormulas([
    [`="Livré (encaissé)"`, `=SUMIFS(${TOTAL},${TYPE},"Commande",${STATUT},"Livrée")`],
    [`="Confirmé, à livrer"`, `=SUMIFS(${TOTAL},${TYPE},"Commande",${STATUT},"Confirmée")`],
    [`="Commandes à confirmer"`, `=SUMIFS(${TOTAL},${TYPE},"Commande",${STATUT},"À confirmer")`],
    [`="Panier moyen (hors annulées)"`, `=IFERROR(AVERAGEIFS(${TOTAL},${TYPE},"Commande",${STATUT},"<>Annulée"),0)`],
    [`="Pré-commandes à rappeler"`, `=SUMIFS(${TOTAL},${TYPE},"Pré-commande",${STATUT},"À confirmer")`],
  ]);
  sh.getRange(ca + 1, 2, 5, 1).setNumberFormat("#,##0 \"DH\"");

  // 3. Activité
  const act = ca + 7; // ligne 18
  sh.getRange(act, 1, 1, 2).setValues([["Activité", ""]]);
  sh.getRange(act + 1, 1, 2, 2).setFormulas([
    [`="Commandes aujourd'hui"`, `=COUNTIFS(${DATE},">="&TODAY(),${TYPE},"Commande")`],
    [`="Dernière commande"`, `=IF(COUNT(${DATE})=0,"—",MAX(${DATE}))`],
  ]);
  sh.getRange(act + 2, 2).setNumberFormat("dd/MM/yyyy HH:mm");

  // Mise en forme
  [sh.getRange("A4:D4"), sh.getRange(ca, 1, 1, 2), sh.getRange(act, 1, 1, 2)].forEach((r) =>
    r.setBackground(VERT).setFontColor("#ffffff").setFontWeight("bold"));
  sh.getRange(4, 1, fin - 2, 4).setBorder(true, true, true, true, true, true, "#dce5dc", SpreadsheetApp.BorderStyle.SOLID);
  sh.getRange(ca, 1, 6, 2).setBorder(true, true, true, true, true, true, "#dce5dc", SpreadsheetApp.BorderStyle.SOLID);
  sh.getRange(act, 1, 3, 2).setBorder(true, true, true, true, true, true, "#dce5dc", SpreadsheetApp.BorderStyle.SOLID);
  sh.getRange("B4:D20").setHorizontalAlignment("center");
  sh.setColumnWidth(1, 240);
  sh.setColumnWidths(2, 3, 130);
  sh.setHiddenGridlines(true);

  // Camembert des statuts (mêmes couleurs que l'onglet Commandes)
  const chart = sh.newChart()
    .setChartType(Charts.ChartType.PIE)
    .addRange(sh.getRange(`A5:A${fin}`))
    .addRange(sh.getRange(`D5:D${fin}`))
    .setPosition(4, 6, 0, 0)
    .setOption("title", "Commandes et pré-commandes par statut")
    .setOption("pieHole", 0.4)
    .setOption("slices", {
      0: { color: "#f6b26b" }, // À confirmer
      1: { color: "#6fa8dc" }, // Confirmée
      2: { color: "#93c47d" }, // Livrée
      3: { color: "#b7b7b7" }, // Annulée
    })
    .setOption("width", 420)
    .setOption("height", 300)
    .build();
  sh.insertChart(chart);
}
