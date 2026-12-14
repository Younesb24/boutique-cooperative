"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { buildPreOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { makeReference, recordOrder } from "@/lib/orders";

// COOP-12 : choix de la quantité + bouton « Ajouter au panier »
export default function AddToCart({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // COOP-20 : vérifier la disponibilité du produit
  const isOutOfStock = product.inStock === false;

  function handleAdd() {
    // COOP-20 : empêcher l'ajout d'un produit indisponible
    if (isOutOfStock) return;

    addItem(product, quantity);
    setAdded(true);
  }

  // COOP-20 : préparer la demande de précommande
  function handlePreOrder() {
    // COOP-32 : la pré-commande a sa référence et est ajoutée à l'onglet « Commandes »
    const reference = makeReference("PRE");
    recordOrder({
      reference,
      type: "Pré-commande",
      items: [{ name: product.name, quantity: 1 }],
      total: product.price,
    });
    const message = buildPreOrderMessage(product, reference);
    const link = buildWhatsAppLink(message);
    window.open(link, "_blank", "noopener,noreferrer");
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
      {isOutOfStock && (
        <button
          type="button"
          className="btn"
          onClick={handlePreOrder}
          style={{ width: "100%" }}
        >
          Précommander sur WhatsApp
        </button>
      )}

      {added && !isOutOfStock && (
        <p className="success">
          ✓ Ajouté au panier. <Link href="/panier">Voir mon panier</Link>
        </p>
      )}
    </div>
  );
}
