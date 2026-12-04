"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

// COOP-12 : choix de la quantité + bouton « Ajouter au panier »
export default function AddToCart({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <div className="add-to-cart">
      <label>
        Quantité{" "}
        <input
          type="number"
          min="1"
          max="99"
          value={quantity}
          onChange={(e) => {
            setQuantity(Math.max(1, Math.min(99, Number(e.target.value) || 1)));
            setAdded(false);
          }}
        />
      </label>
      <button type="button" className="btn" onClick={handleAdd}>
        Ajouter au panier
      </button>
      {added && (
        <p className="success">
          ✓ Ajouté au panier. <Link href="/panier">Voir mon panier</Link>
        </p>
      )}
    </div>
  );
}
