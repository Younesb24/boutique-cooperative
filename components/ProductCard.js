
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      {product.image ? (
        <img src={product.image} alt={product.name} className="thumb" />
      ) : (
        <div className="thumb placeholder">Photo à venir</div>
      )}
      <h3>{product.name}</h3>
      <p><strong>{product.price} DH</strong></p>

      {/* COOP-20 : Affichage de la disponibilité */}
      {product.inStock ? (
        <p style={{ color: "green" }}>En stock</p>
      ) : (
        <p style={{ color: "red" }}>Rupture de stock</p>
      )}

      <Link href={`/produits/${product.id}`}>Voir le produit</Link>
    </div>
  );
}
