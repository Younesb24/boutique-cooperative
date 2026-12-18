import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getProduct } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import SimilarProducts from "@/components/SimilarProducts";
import styles from "./page.module.css";

// COOP-19 : actualisation des produits toutes les 60 secondes.
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  const products = await getProducts();

  if (!product) notFound();

  // COOP-36 : partager le nom, le prix et le lien public du produit.
  const productUrl =
    `https://boutique-cooperative.vercel.app/produits/${encodeURIComponent(id)}`;

  const shareMessage = [
    "Découvre ce produit de la Coopérative de l’Oriental :",
    "",
    product.name,
    `Prix : ${product.price} DH`,
    "",
    productUrl,
  ].join("\n");

  const shareUrl =
    `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <>
      <Link href="/" className="back-link">
        Retour à la boutique
      </Link>

      <article className={styles.product}>
        <div className={styles.imageContainer}>
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className={styles.image}
            />
          ) : (
            <div className={styles.placeholder}>
              Photo à venir
            </div>
          )}
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{product.name}</h1>

          <p className={styles.price}>
            <strong>{product.price} DH</strong>
          </p>

          <p
            className={
              product.inStock ? styles.inStock : styles.outOfStock
            }
          >
            {product.inStock ? "En stock" : "Rupture de stock"}
          </p>

          <div className={styles.actions}>
            <AddToCart product={product} />

            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              aria-label={`Partager ${product.name} sur WhatsApp (nouvel onglet)`}
            >
              Partager sur WhatsApp
            </a>
          </div>

          <div className={styles.description}>
            <h2>À propos de ce produit</h2>

            <p>{product.description}</p>

            <ul className={styles.attributes}>
              <li>
                <strong>Origine :</strong> {product.origin}
              </li>
              <li>
                <strong>Poids :</strong> {product.weight}
              </li>
            </ul>
          </div>
        </div>
      </article>

      {/* COOP-33 : autres produits de la même catégorie */}
      <SimilarProducts product={product} products={products} />
    </>
  );
}