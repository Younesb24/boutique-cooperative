
"use client";

import ClientForm from "../../components/ClientForm";

export default function OrderPage() {
  return (
    <>
      <h1>Commande</h1>

      {/* US-5 — Informations client */}
      <ClientForm />

      {/* US-6 — Commande WhatsApp */}
      <div className="todo">
        <strong>US-6 à implémenter :</strong> bouton
        « Commander sur WhatsApp » qui ouvre
        <code> buildWhatsAppLink(...)</code>
        (voir <code>lib/whatsapp.js</code>).
      </div>
    </>
  );
}
