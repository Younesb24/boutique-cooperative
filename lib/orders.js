// COOP-32 — Enregistrer chaque commande et pré-commande dans l'onglet « Commandes »
// de la Google Sheet du gérant (via /api/orders puis un Google Apps Script).

// Référence lisible et unique : CMD-20261214-8C4E2626A1D6 (commande) ou PRE-… (pré-commande)
export function makeReference(prefix) {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
  return `${prefix}-${date}-${suffix}`;
}

// Envoi « fire and forget » : si l'enregistrement échoue, la commande WhatsApp part quand même.
// keepalive permet à la requête d'aboutir même si le client quitte la page juste après.
export function recordOrder(order) {
  try {
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // navigateur sans fetch/keepalive : on ignore, WhatsApp reste la source de vérité
  }
}
