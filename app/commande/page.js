"use client";

import { useState } from "react";
import Link from "next/link";
import ClientForm from "../../components/ClientForm";
import { useCart } from "../../context/CartContext";
import {
  buildOrderMessage,
  buildWhatsAppLink,
} from "../../lib/whatsapp";
import { makeReference, recordOrder } from "../../lib/orders";
import OrderSummary from "../../components/OrderSummary";
import styles from "./page.module.css";

export default function OrderPage() {
  const { items, total, clearCart } = useCart();
  const [error, setError] = useState("");
  // COOP-31 : une fois la commande préparée, on affiche la confirmation à la place du formulaire
  const [sentOrder, setSentOrder] = useState(null);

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

    const orderId = makeReference("CMD");
    const message = buildOrderMessage(items, total, customer, orderId);
    const link = buildWhatsAppLink(message);

    // COOP-32 : la commande est aussi ajoutée à l'onglet « Commandes » du gérant
    recordOrder({
      reference: orderId,
      type: "Commande",
      customer,
      items: items.map(({ name, quantity }) => ({ name, quantity })),
      total,
    });

    // COOP-31 : WhatsApp s'ouvre dans un nouvel onglet pour que le client voie ensuite
    // la confirmation ici ; le panier est vidé dès le clic.
    window.open(link, "_blank", "noopener,noreferrer");
    clearCart();
    setSentOrder({ orderId, link });
  }

  if (sentOrder) {
    return (
      <>
        <h1>Commande préparée</h1>

        <div role="status" className="card">
          <p>
            ✓ Votre commande <strong>{sentOrder.orderId}</strong> a été préparée et
            votre panier est vide.
          </p>
          <p>
            WhatsApp s'est ouvert avec le récapitulatif : envoyez le message à la
            coopérative pour finaliser la commande. Rien ne part tant que vous n'avez
            pas envoyé ce message.
          </p>
          <p>
            <a className="btn" href={sentOrder.link} target="_blank" rel="noopener noreferrer">
              Ouvrir WhatsApp à nouveau
            </a>
          </p>
          <Link href="/">Retour au catalogue</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Link href="/panier" className="back-link">
        Retour au panier
      </Link>
      <h1 className={styles.title}>Finaliser ma commande</h1>

      {/* Formulaire à gauche, récapitulatif à droite (au-dessus sur téléphone) */}
      <div className={styles.layout}>
        <div className={styles.form}>
          <ClientForm onValid={handleOrder} />

          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
        </div>

        {items.length > 0 && <OrderSummary items={items} total={total} showItems />}
      </div>
    </>
  );
}
