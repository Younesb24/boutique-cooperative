
"use client";

import { useState } from "react";
import ClientForm from "../../components/ClientForm";
import { useCart } from "../../context/CartContext";
import {
  buildOrderMessage,
  buildWhatsAppLink,
} from "../../lib/whatsapp";

export default function OrderPage() {
const { items, total } = useCart();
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

    const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const suffix = crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
    const orderId = `CMD-${date}-${suffix}`;
    const message = buildOrderMessage(items, total, customer, orderId);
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