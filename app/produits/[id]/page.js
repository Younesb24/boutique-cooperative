
import { notFound } from "next/navigation";
import { getProducts, getProduct } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import Link from "next/link";

// COOP-19 : fiches générées à partir de la Google Sheet, relue toutes les 60 s.
// Un produit ajouté plus tard dans la Sheet a aussi sa fiche (générée à la première visite).
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

// US-2 — Client : ouvrir la fiche d'un produit (description, origine, poids)
// US-3 — Client : ajouter un produit au panier avec une quantité
export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <>
      <Link href="/" className="back-link">← Retour au catalogue</Link>
      <h1>{product.name}</h1>
      {product.image ? (
        <img src={product.image} alt={product.name} className="thumb" />
      ) : (
        <div className="thumb placeholder">Photo à venir</div>
      )}
      <p>{product.description}</p>
      <ul>
        <li>Origine : {product.origin}</li>
        <li>Poids : {product.weight}</li>
      </ul>
      <p><strong>{product.price} DH</strong></p>

      {/* COOP-20 : Disponibilité du produit */}
      {product.inStock ? (
        <p style={{ color: "green" }}>En stock</p>
      ) : (
        <p style={{ color: "red" }}>Rupture de stock</p>
      )}

      <AddToCart product={product} />
    </>
  );
}
