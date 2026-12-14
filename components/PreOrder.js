"use client";

import { useState } from "react";
import Link from "next/link";
import ClientForm from "@/components/ClientForm";
import { buildPreOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { makeReference, recordOrder } from "@/lib/orders";

// COOP-20 + COOP-32 : le client donne ses coordonnées, la pré-commande est
// ajoutée à l'onglet « Commandes » puis envoyée sur WhatsApp.
export default function PreOrder({ product }) {
  const [sent, setSent] = useState(null);

  function handlePreOrder(customer) {
    const reference = makeReference("PRE");
    recordOrder({
      reference,
      type: "Pré-commande",
      customer,
      items: [{ name: product.name, quantity: 1 }],
      total: product.price,
    });
    const link = buildWhatsAppLink(buildPreOrderMessage(product, reference, customer));
    window.open(link, "_blank", "noopener,noreferrer");
    setSent({ reference, link });
  }

  if (sent) {
    return (
      <>
        <h1>Pré-commande préparée</h1>

        <div role="status" className="card">
          <p>
            ✓ Votre pré-commande <strong>{sent.reference}</strong> pour{" "}
            <strong>{product.name}</strong> a été préparée.
          </p>
          <p>
            WhatsApp s'est ouvert avec le récapitulatif : envoyez le message à la
            coopérative, elle vous contactera dès que le produit sera disponible.
          </p>
          <p>
            <a className="btn" href={sent.link} target="_blank" rel="noopener noreferrer">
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
      <Link href={`/produits/${product.id}`} className="back-link">
        ← Retour au produit
      </Link>
      <h1>Pré-commande</h1>

      <div className="card" style={{ maxWidth: 600, margin: "0 auto", boxSizing: "border-box" }}>
        <p>
          <strong>{product.name}</strong> — {product.price} DH
        </p>
        <p>
          Ce produit est en rupture de stock. Laissez vos coordonnées : la
          coopérative vous contactera dès qu'il sera disponible.
        </p>
      </div>

      <ClientForm
        title="Informations client"
        submitLabel="Envoyer la pré-commande sur WhatsApp"
        onValid={handlePreOrder}
      />
    </>
  );
}
