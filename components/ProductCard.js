import Link from "next/link";
import AddToCart from "@/components/AddToCart";

export default function ProductCard({ product }) {
  return (
    <div
      className="card"
      style={{ position: "relative", cursor: "pointer" }}
    >
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="thumb"
        />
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

      {/* COOP-26 : ajout au panier depuis le catalogue */}
      {product.inStock !== false && (
        <div
          style={{
            position: "relative",
            zIndex: 2,
            cursor: "default",
            width: "fit-content"
          }}
        >
          <AddToCart product={product} />
        </div>
      )}

      {/* COOP-39 : rendre toute la carte cliquable */}
      <Link
        href={`/produits/${product.id}`}
        aria-label={`Voir le produit ${product.name}`}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            borderRadius: "8px"
          }}
        />
        Voir le produit
      </Link>
    </div>
  );
}