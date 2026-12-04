// US-6 — construit le lien https://wa.me/<numéro>?text=<message encodé>
// Le numéro vient de NEXT_PUBLIC_WHATSAPP_NUMBER (voir .env.example).

const PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

// TODO US-6 : construire le récap (produits, quantités, total, nom, téléphone, ville)
export function buildOrderMessage(items, total, customer) {
  return "";
}

export function buildOrderMessage(items, total, customer) {
  const productLines = items.map((item) => {
    const subtotal = item.price * item.quantity;

    return `- ${item.name} x ${item.quantity} : ${subtotal.toFixed(2)} DH`;
  });

  return [
    "Bonjour, je souhaite passer une commande.",
    "",
    "Produits :",
    ...productLines,
    "",
    `Total : ${total.toFixed(2)} DH`,
    "",
    `Nom : ${customer.nom}`,
    `Téléphone : ${customer.telephone}`,
    `Ville : ${customer.ville}`,
  ].join("\n");
}
