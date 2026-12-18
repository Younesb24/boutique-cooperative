"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import styles from "./AddToCart.module.css";

// COOP-12 : choix de la quantité + bouton « Ajouter au panier »
// variant="card" : version compacte des cartes du catalogue (COOP-22)
export default function AddToCart({ product, variant }) {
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

  // Carte : « ✓ Ajouté » s'affiche brièvement sur le bouton
  useEffect(() => {
    if (variant !== "card" || !added) return;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added, variant]);

  if (variant === "card") {
    const change = (delta) => {
      setQuantity((q) => Math.max(1, Math.min(99, q + delta)));
      setAdded(false);
    };

    return (
      <div className={styles.cardRow}>
        <div className={styles.stepper} role="group" aria-label={`Quantité de ${product.name}`}>
          <button type="button" onClick={() => change(-1)} disabled={quantity <= 1} aria-label="Retirer un">
            −
          </button>
          <span aria-live="polite">{quantity}</span>
          <button type="button" onClick={() => change(1)} disabled={quantity >= 99} aria-label="Ajouter un">
            +
          </button>
        </div>

        <button
          type="button"
          className={`${styles.addButton} ${added ? styles.added : ""}`}
          onClick={handleAdd}
          aria-label={`Ajouter ${quantity} ${product.name} au panier`}
        >
          <span className={styles.plus} aria-hidden="true">+</span>
          <span className={styles.labelLong}>{added ? "✓ Ajouté" : "Ajouter au panier"}</span>
          <span className={styles.labelShort}>{added ? "✓ Ajouté" : "Ajouter"}</span>
        </button>
      </div>
    );
  }

  // Fiche produit : sélecteur − 1 + et grand bouton (même style que les cartes)
  return (
    <div className={styles.page}>
      {!isOutOfStock && (
        <div className={styles.pageRow}>
          <div className={`${styles.stepper} ${styles.stepperLarge}`} role="group" aria-label="Quantité">
            <button
              type="button"
              onClick={() => {
                setQuantity((q) => Math.max(1, q - 1));
                setAdded(false);
              }}
              disabled={quantity <= 1}
              aria-label="Retirer un"
            >
              −
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              onClick={() => {
                setQuantity((q) => Math.min(99, q + 1));
                setAdded(false);
              }}
              disabled={quantity >= 99}
              aria-label="Ajouter un"
            >
              +
            </button>
          </div>

          <button type="button" className={`${styles.addButton} ${styles.addLarge}`} onClick={handleAdd}>
            Ajouter au panier
          </button>
        </div>
      )}

      {/* COOP-20 : proposer une précommande en cas de rupture
          COOP-32 : elle passe par sa propre page, comme la commande */}
      {isOutOfStock && (
        <Link href={`/precommande/${product.id}`} className={`${styles.addButton} ${styles.addLarge}`}>
          Précommander sur WhatsApp
        </Link>
      )}

      {added && !isOutOfStock && (
        <p className={styles.addedNote} role="status">
          <span>✓ Ajouté au panier</span>
          <Link href="/panier">Voir mon panier →</Link>
        </p>
      )}

      {/* Rassurer au moment de l'achat */}
      <ul className={styles.reassure}>
        <li>Commande confirmée avec la coopérative sur WhatsApp</li>
        <li>Aucun paiement en ligne</li>
        <li>Produits du terroir, sélectionnés par la coopérative</li>
      </ul>
    </div>
  );
}
