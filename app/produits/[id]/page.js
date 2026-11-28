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
      <div className="todo">
        <strong>US-2 à implémenter :</strong> description, origine, poids, prix.<br />
        <strong>US-3 à implémenter :</strong> choix de quantité + bouton « Ajouter au panier »
        (client component qui appelle <code>addItem</code> de <code>useCart()</code>).
      </div>
    </>
  );
}
