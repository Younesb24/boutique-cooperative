import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import styles from "./ProductCard.module.css";

// COOP-22 : carte produit — photo bord à bord, prix et stock sur une ligne,
// action en bas. Toute la carte ouvre la fiche (COOP-39), sans lien en double.
export default function ProductCard({ product }) {
  const inStock = product.inStock !== false;
  const href = `/produits/${product.id}`;

  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        {product.image ? (
          <img src={product.image} alt="" className={styles.photo} loading="lazy" />
        ) : (
          <div className={`${styles.photo} ${styles.placeholder}`}>Photo à venir</div>
        )}
        {product.featured && (
          <span className={styles.featured}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 21C9 18.6 1.3 13.55 1.3 7.85 1.3 4.6 3.59 2.5 6.89 2.5 9.22 2.5 10.83 3.96 12 5.56 13.16 3.96 14.78 2.5 17.1 2.5 20.4 2.5 22.7 4.6 22.7 7.85 22.7 13.58 15 18.6 12 21Z" />
            </svg>
            Coup de cœur
          </span>
        )}
      </div>

      <div className={styles.body}>
        {/* COOP-39 : le lien du titre couvre toute la carte */}
        <h3 className={styles.title}>
          <Link href={href} className={styles.cardLink}>
            {product.name}
          </Link>
        </h3>

        <div className={styles.meta}>
          <p className={styles.price}>{product.price} DH</p>

          {/* COOP-20 : disponibilité */}
          <p className={inStock ? styles.inStock : styles.outOfStock}>
            <span className={styles.dot} aria-hidden="true" />
            {inStock ? "En stock" : "Rupture de stock"}
          </p>
        </div>

        <div className={styles.actions}>
          {inStock ? (
            /* COOP-26 : ajout au panier depuis le catalogue */
            <AddToCart product={product} variant="card" />
          ) : (
            /* En rupture : accès à la fiche (pré-commande COOP-32) */
            <Link href={href} className={styles.secondary} tabIndex={-1} aria-hidden="true">
              Voir le produit
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
