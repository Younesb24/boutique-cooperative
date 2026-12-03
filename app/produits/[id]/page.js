import { notFound } from "next/navigation";
import products from "@/data/products.json";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

// US-2 — Client : ouvrir la fiche d'un produit (description, origine, poids)
// US-3 — Client : ajouter un produit au panier avec une quantité
export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <>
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

      <div className="todo">
        <strong>COOP-12 (Younes) :</strong> sélecteur de quantité + « Ajouter au panier ».
      </div>
    </>
  );
