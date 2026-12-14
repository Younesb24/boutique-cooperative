// Préparer le récapitulatif et le lien WhatsApp.
// Le numéro destinataire est défini dans .env.local (et dans Vercel).

const PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

export function buildOrderMessage(items, total, customer, orderId) {
  const productLines = items.map((item) => {
    const subtotal = item.price * item.quantity;
    return `- ${item.name} x ${item.quantity} : ${subtotal.toFixed(2)} DH`;
  });

  return [
    "Bonjour, je souhaite passer une commande.",
    ...(orderId ? [`Référence commande : ${orderId}`] : []),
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

export function buildWhatsAppLink(message) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

// COOP-20 : message de pré-commande (COOP-32 : avec sa référence et le client)
export function buildPreOrderMessage(product, reference, customer) {
  return [
    "Bonjour, je souhaite précommander un produit.",
    ...(reference ? [`Référence pré-commande : ${reference}`] : []),
    "",
    `Produit : ${product.name}`,
    `Prix unitaire : ${product.price} DH`,
    "",
    ...(customer
      ? [
          `Nom : ${customer.nom}`,
          `Téléphone : ${customer.telephone}`,
          `Ville : ${customer.ville}`,
          "",
        ]
      : []),
    "Merci de me contacter lorsque le produit sera disponible.",
  ].join("\n");
}
