"use client";
import { useState } from "react";
import Link from "next/link";
import ClientForm from "@/components/ClientForm";
import { useCart } from "@/context/CartContext";
import { buildPreOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { makeReference, recordOrder } from "@/lib/orders";

// COOP-12 : choix de la quantité + bouton « Ajouter au panier »
export default function AddToCart({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  // COOP-32 : formulaire de pré-commande, puis confirmation
  const [showPreOrderForm, setShowPreOrderForm] = useState(false);
  const [preOrder, setPreOrder] = useState(null);

  // COOP-20 : vérifier la disponibilité du produit
  const isOutOfStock = product.inStock === false;

  function handleAdd() {
    // COOP-20 : empêcher l'ajout d'un produit indisponible
    if (isOutOfStock) return;

    addItem(product, quantity);
    setAdded(true);
  }

  // COOP-20 + COOP-32 : la pré-commande part seulement après le formulaire client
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
    setShowPreOrderForm(false);
    setPreOrder({ reference, link });
  }

  return (
    <div
      className="add-to-cart"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        maxWidth: "100%",
        gap: "12px"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}
      >
        <label>
          Quantité{" "}
          <input
            type="number"
            min="1"
            max="99"
            value={quantity}
            disabled={isOutOfStock}
            onChange={(e) => {
              setQuantity(Math.max(1, Math.min(99, Number(e.target.value) || 1)));
              setAdded(false);
            }}
          />
        </label>

        <button
          type="button"
          className="btn"
          onClick={handleAdd}
          disabled={isOutOfStock}
          style={{
            opacity: isOutOfStock ? 0.5 : 1,
            cursor: isOutOfStock ? "not-allowed" : "pointer"
          }}
        >
          Ajouter au panier
        </button>
      </div>

      {/* COOP-20 : proposer une précommande en cas de rupture */}
      {isOutOfStock && !showPreOrderForm && !preOrder && (
        <button
          type="button"
          className="btn"
          onClick={() => setShowPreOrderForm(true)}
          style={{ width: "100%" }}
        >
          Précommander sur WhatsApp
        </button>
      )}

      {/* COOP-32 : le client donne ses coordonnées avant d'envoyer la pré-commande */}
      {isOutOfStock && showPreOrderForm && (
        <ClientForm
          title="Pré-commande"
          submitLabel="Envoyer la pré-commande sur WhatsApp"
          onValid={handlePreOrder}
        />
      )}

      {/* COOP-32 : confirmation, le client reste sur la boutique */}
      {preOrder && (
        <div role="status" className="card">
          <p>
            ✓ Votre pré-commande <strong>{preOrder.reference}</strong> a été préparée.
          </p>
          <p>
            Envoyez le message WhatsApp à la coopérative : elle vous contactera dès
            que le produit sera disponible.
          </p>
          <p>
            <a className="btn" href={preOrder.link} target="_blank" rel="noopener noreferrer">
              Ouvrir WhatsApp à nouveau
            </a>
          </p>
          <Link href="/">Retour au catalogue</Link>
        </div>
      )}

      {added && !isOutOfStock && (
        <p className="success">
          ✓ Ajouté au panier. <Link href="/panier">Voir mon panier</Link>
        </p>
      )}
    </div>
  );
}
