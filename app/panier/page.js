"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import OrderSummary from "@/components/OrderSummary";
import styles from "./page.module.css";

// COOP-13 : voir et modifier mon panier (quantités, suppression, total)
// Mise en page : articles à gauche, récapitulatif à droite (sous les articles sur téléphone).
export default function CartPage() {
  const { items, updateQuantity, removeItem, total, loaded, notice, dismissNotice } = useCart();

  // Évite d'afficher « panier vide » pendant la lecture du panier enregistré
  if (!loaded) return <p className={styles.loading}>Chargement du panier…</p>;

  const noticeBox = notice && (
    <p role="status" className={styles.notice}>
      <span>{notice}</span>
      <button type="button" onClick={dismissNotice}>
        OK
      </button>
    </p>
  );

  if (items.length === 0) {
    return (
      <>
        <h1 className={styles.title}>Mon panier</h1>
        {noticeBox}
        <div className={styles.empty}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>
          <p className={styles.emptyTitle}>Votre panier est vide</p>
          <p className={styles.emptyText}>
            Huiles, miels, épices et artisanat de l'Oriental vous attendent.
          </p>
          <Link href="/" className={styles.primary}>
            Découvrir nos produits
          </Link>
        </div>
      </>
    );
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <h1 className={styles.title}>
        Mon panier <span className={styles.count}>({count})</span>
      </h1>
      {noticeBox}

      <div className={styles.layout}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <Link href={`/produits/${item.id}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                {item.image ? <img src={item.image} alt="" /> : null}
              </Link>

              <div className={styles.info}>
                <Link href={`/produits/${item.id}`} className={styles.name}>
                  {item.name}
                </Link>
                <span className={styles.unit}>{item.price} DH l'unité</span>
              </div>

              <div className={styles.stepper} role="group" aria-label={`Quantité de ${item.name}`}>
                <button
                  type="button"
                  aria-label="Diminuer la quantité"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span aria-live="polite">{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Augmenter la quantité"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={item.quantity >= 99}
                >
                  +
                </button>
              </div>

              <span className={styles.lineTotal}>{item.price * item.quantity} DH</span>

              <button
                type="button"
                className={styles.remove}
                onClick={() => removeItem(item.id)}
                aria-label={`Retirer ${item.name} du panier`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        <OrderSummary items={items} total={total}>
          <Link href="/commande" className={styles.primary}>
            Passer la commande
          </Link>
          <Link href="/" className={styles.continue}>
            Continuer mes achats
          </Link>
        </OrderSummary>
      </div>
    </>
  );
}
