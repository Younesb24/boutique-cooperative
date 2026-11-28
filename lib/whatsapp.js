// US-6 — construit le lien https://wa.me/<numéro>?text=<message encodé>
// Le numéro vient de NEXT_PUBLIC_WHATSAPP_NUMBER (voir .env.example).

const PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

// TODO US-6 : construire le récap (produits, quantités, total, nom, téléphone, ville)
export function buildOrderMessage(items, total, customer) {
  return "";
}

export function buildWhatsAppLink(message) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}
