import ProductCard from "@/components/ProductCard";

// COOP-33 : jusqu'à 4 autres produits de la même catégorie, sous la fiche produit.
// Les produits masqués (visible ≠ « oui ») ne sont jamais dans la liste ;
// ceux en rupture restent affichés avec « Rupture de stock » (après ceux en stock).
export default function SimilarProducts({ product, products }) {
  const similar = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .sort((a, b) => Number(b.inStock !== false) - Number(a.inStock !== false))
    .slice(0, 4);

  if (similar.length === 0) return null;

  return (
    <section aria-labelledby="similar-title" style={{ marginTop: 48 }}>
      <h2 id="similar-title">Dans la même catégorie</h2>
      <div className="grid">
        {similar.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
