"use client";

import { useState } from "react";
import ClientForm from "../../components/ClientForm";
import {
  buildOrderMessage,
  buildWhatsAppLink,
} from "../../lib/whatsapp";

export default function OrderPage() {
  // TEMPORAIRE — données de test à retirer avant la Pull Request.
const items = [
  { id: 1, name: "Huile d’olive", price: 80, quantity: 2 },
  { id: 2, name: "Panier artisanal", price: 100, quantity: 1 },
];

const total = items.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
  const [error, setError] = useState("");

  function handleOrder(customer) {
    setError("");

    if (items.length === 0) {
      setError("Votre panier est vide. Ajoutez un produit avant de commander.");
      return;
    }

    if (!process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
      setError("Le numéro WhatsApp de la coopérative doit être configuré.");
      return;
    }

    const message = buildOrderMessage(items, total, customer);
    const link = buildWhatsAppLink(message);

    window.location.href = link;
  }

  return (
    <>
      <h1>Commande</h1>

      <ClientForm onValid={handleOrder} />

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}
    </>
  );
}