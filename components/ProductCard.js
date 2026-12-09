import Link from "next/link";
import AddToCart from "@/components/AddToCart";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      {product.image ? (
        <img src={product.image} alt={product.name} className="thumb" />
      ) : (
        <div className="thumb placeholder">Photo à venir</div>
      )}
      <h3 style={{ minHeight: "2.8em", lineHeight: "1.4" }}>
  {product.name}
</h3>
      <p><strong>{product.price} DH</strong></p>

      {/* COOP-20 : Affichage de la disponibilité */}
      {product.inStock ? (
        <p style={{ color: "green" }}>En stock</p>
      ) : (
        <p style={{ color: "red" }}>Rupture de stock</p>
      )}

      {/* COOP-26 : ajout au panier directement depuis le catalogue */}
      {product.inStock !== false && (
        <AddToCart product={product} />
      )}

      <Link href={`/produits/${product.id}`}>Voir le produit</Link>
    </div>
  );
}