// COOP-19 — Le gérant ajoute ou modifie un produit sans toucher au code.
//
// Source des produits : une Google Sheet publiée au format CSV.
// L'URL est dans la variable d'environnement PRODUCTS_CSV_URL (Vercel + .env.local).
// Sans cette variable, ou si Google ne répond pas, on utilise data/products.json :
// le site continue de marcher en local et en cas de panne.
//
// Colonnes de la Sheet : id, name, price, category, origin, weight, description, image, stock, visible, vedette
// - vedette = "oui" pour mettre le produit en avant dans le catalogue (facultatif)
// - stock   = "oui" ou "non" (utilisé par COOP-20 via product.inStock)
// - visible = "oui" pour afficher le produit ; vide ou "non" = masqué (le gérant peut préparer
//             sa ligne tranquillement, le produit n'apparaît que quand il écrit "oui")
// - image   = lien d'une photo ; un lien de partage Google Drive (fichier public) est accepté

import fallbackProducts from "@/data/products.json";

// Le site relit la Sheet au plus toutes les 60 secondes.
export const PRODUCTS_REVALIDATE_SECONDS = 60;

// Un lien de partage Google Drive (".../file/d/<id>/view") ne s'affiche pas tel quel
// dans une page web : on le convertit en lien d'image direct.
function imageUrl(value) {
  const url = String(value ?? "").trim();
  const match = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]+)/);
  return match ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000` : url;
}

function isNo(value) {
  return String(value ?? "").trim().toLowerCase() === "non";
}

function isYes(value) {
  return String(value ?? "").trim().toLowerCase() === "oui";
}

// Lit un CSV (gère les guillemets, les virgules et les retours à la ligne dans une cellule)
// et renvoie une liste d'objets { colonne: valeur }.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else cell += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length > 0) { row.push(cell); rows.push(row); }

  const [header = [], ...lines] = rows.filter((r) => r.some((v) => v.trim() !== ""));
  const keys = header.map((h) => h.trim().replace(/^\uFEFF/, ""));
  return lines.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i] ?? ""])));
}

// Transforme une ligne (Sheet ou JSON) en produit propre, ou null si la ligne est inutilisable.
// fromSheet = true : le produit n'est visible que si la colonne visible vaut "oui".
function normalize(row, fromSheet) {
  const id = String(row.id ?? "").trim();
  const name = String(row.name ?? "").trim();
  const price = Number(String(row.price ?? "").replace(",", ".").trim());
  if (!id || !name || !Number.isFinite(price)) return null;
  // Visibilité sur le catalogue : dans la Sheet, il faut écrire "oui" (vide ou "non" = masqué).
  // data/products.json (secours) n'a pas cette colonne : ses produits restent visibles.
  if (fromSheet ? !isYes(row.visible) : isNo(row.visible)) return null;

  return {
    id,
    name,
    price,
    category: String(row.category ?? "").trim().toLowerCase(),
    origin: String(row.origin ?? "").trim(),
    weight: String(row.weight ?? "").trim(),
    description: String(row.description ?? "").trim(),
    image: imageUrl(row.image),
    // Vide ou "oui" = en stock ; "non" = rupture de stock (COOP-20)
    inStock: !isNo(row.stock),
    featured: isYes(row.vedette),
  };
}

function clean(rows, fromSheet = false) {
  return rows.map((row) => normalize(row, fromSheet)).filter(Boolean);
}

export async function getProducts() {
  const url = process.env.PRODUCTS_CSV_URL;
  if (!url) return clean(fallbackProducts);

  try {
    const res = await fetch(url, { next: { revalidate: PRODUCTS_REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = clean(parseCsv(await res.text()), true);
    return products.length > 0 ? products : clean(fallbackProducts);
  } catch (err) {
    console.error("Lecture de la Google Sheet impossible, produits locaux utilisés :", err.message);
    return clean(fallbackProducts);
  }
}

export async function getProduct(id) {
  const products = await getProducts();
  return products.find((p) => p.id === id) ?? null;
}
