// COOP-32 — Reçoit une commande ou une pré-commande du site et l'ajoute à l'onglet
// « Commandes » de la Google Sheet du gérant, via un Google Apps Script (docs/apps-script-commandes.gs).
//
// Variables Vercel :
// - ORDERS_WEBHOOK_URL : URL de l'application Web Apps Script (se termine par /exec)
// - ORDERS_SECRET      : le même mot secret que dans le script (empêche les faux envois)
// Sans ces variables, la route ne fait rien : le site et WhatsApp continuent de marcher.

const TYPES = ["Commande", "Pré-commande"];

// Texte court et sans formule : une valeur qui commence par = + - @ serait
// interprétée comme une formule par Google Sheets, on la neutralise avec une apostrophe.
function text(value, max = 200) {
  const s = String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

export async function POST(request) {
  const url = process.env.ORDERS_WEBHOOK_URL;
  if (!url) return new Response(null, { status: 204 });

  let order;
  try {
    order = await request.json();
  } catch {
    return Response.json({ ok: false, error: "JSON invalide" }, { status: 400 });
  }

  const reference = text(order?.reference, 40);
  const type = TYPES.includes(order?.type) ? order.type : null;
  const items = Array.isArray(order?.items) ? order.items.slice(0, 50) : [];
  const total = Number(order?.total);
  if (!/^(CMD|PRE)-\d{8}-[A-Z0-9]{4,12}$/.test(reference) || !type || items.length === 0 || !Number.isFinite(total)) {
    return Response.json({ ok: false, error: "Commande incomplète" }, { status: 400 });
  }

  const produits = items
    .map((i) => `${text(i?.name, 80)} x ${Math.max(1, Math.min(99, Number(i?.quantity) || 1))}`)
    .join(", ");

  const row = {
    secret: process.env.ORDERS_SECRET || "",
    reference,
    type,
    nom: text(order?.customer?.nom, 80),
    // apostrophe : garde le 0 du début (0612…) au lieu d'en faire un nombre
    telephone: order?.customer?.telephone ? `'${text(order.customer.telephone, 20).replace(/^'/, "")}` : "",
    ville: text(order?.customer?.ville, 80),
    produits,
    total: Math.round(total * 100) / 100,
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      redirect: "follow",
      cache: "no-store",
    });
    const result = await res.json().catch(() => null);
    if (!result?.ok) throw new Error(result?.error || `HTTP ${res.status}`);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("COOP-32 : commande non enregistrée dans la Sheet :", err.message);
    return Response.json({ ok: false }, { status: 502 });
  }
}
