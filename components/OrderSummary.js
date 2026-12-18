import styles from "./OrderSummary.module.css";

// Récapitulatif partagé : panier (avec bouton) et page Commande (avec la liste des produits).
export default function OrderSummary({ items, total, showItems = false, children }) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <aside className={styles.summary} aria-labelledby="summary-title">
      <h2 id="summary-title" className={styles.title}>
        Récapitulatif
      </h2>

      {showItems && (
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <span className={styles.thumb}>
                {item.image ? <img src={item.image} alt="" /> : null}
                <span className={styles.qty} aria-label={`Quantité ${item.quantity}`}>
                  {item.quantity}
                </span>
              </span>
              <span className={styles.itemName}>{item.name}</span>
              <span className={styles.itemPrice}>{item.price * item.quantity} DH</span>
            </li>
          ))}
        </ul>
      )}

      <dl className={styles.lines}>
        <div>
          <dt>
            Sous-total ({count} article{count > 1 ? "s" : ""})
          </dt>
          <dd>{total} DH</dd>
        </div>
        <div>
          <dt>Livraison</dt>
          <dd className={styles.muted}>Convenue sur WhatsApp</dd>
        </div>
        <div className={styles.total}>
          <dt>
            Total <span className={styles.totalHint}>hors livraison</span>
          </dt>
          <dd>{total} DH</dd>
        </div>
      </dl>

      {children}

      <p className={styles.note}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        Aucun paiement en ligne : vous confirmez la commande avec la coopérative sur WhatsApp.
      </p>
    </aside>
  );
}
