import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getProduct } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import SimilarProducts from "@/components/SimilarProducts";
import styles from "./page.module.css";

// COOP-36 : adresse publique utilisée dans le lien partagé
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://boutique-cooperative.vercel.app";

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

  // COOP-36 : partager le nom, le prix et le lien du produit sur WhatsApp
  const shareMessage = [
    "Découvre ce produit de la Coopérative de l'Oriental :",
    "",
    product.name,
    `Prix : ${product.price} DH`,
    "",
    `${SITE_URL}/produits/${encodeURIComponent(id)}`,
  ].join("\n");
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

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

          <AddToCart product={product} />

          <div className={styles.description}>
            <h2>À propos de ce produit</h2>

            <p>{product.description}</p>

            <ul className={styles.attributes}>
              <li>
                <strong>Origine :</strong> {product.origin}
              </li>
              <li>
                {/* Litres ou millilitres : « Contenance », sinon « Poids » */}
                <strong>{/\b(ml|cl|l)$/i.test(String(product.weight).trim()) ? "Contenance" : "Poids"} :</strong>{" "}
                {product.weight}
              </li>
            </ul>

            {/* COOP-36 : partage discret sous la description, l'achat reste l'action principale */}
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.share}
              aria-label={`Partager ${product.name} sur WhatsApp (nouvel onglet)`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
              </svg>
              Partager sur WhatsApp
            </a>
          </div>
        </div>
      </article>

      {/* COOP-33 : autres produits de la même catégorie */}
      <SimilarProducts product={product} products={products} />
    </>
  );
}