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
