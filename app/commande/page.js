"use client";

// US-5 — Client : saisir nom, téléphone et ville
// US-6 — Client : envoyer ma commande sur WhatsApp avec un récap pré-rempli
export default function OrderPage() {
  return (
    <>
      <h1>Commande</h1>
      <div className="todo">
        <strong>US-5 à implémenter :</strong> formulaire nom, téléphone, ville (champs obligatoires).<br />
        <strong>US-6 à implémenter :</strong> bouton « Commander sur WhatsApp » qui ouvre
        <code> buildWhatsAppLink(...)</code> (voir <code>lib/whatsapp.js</code>).
      </div>
    </>
  );
}
