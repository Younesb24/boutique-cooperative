import Link from "next/link";

// Utilisé par US-1. À compléter : photo, mise en forme du prix.
export default function ProductCard({ product }) {
  return (
    <div className="card">
      {/* TODO US-1 : image du produit */}
      <h3>{product.name}</h3>
      <p>{product.price} DH</p>
      <Link href={`/produits/${product.id}`}>Voir le produit</Link>
    </div>
  );
}
