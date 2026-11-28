import products from "@/data/products.json";
// import ProductCard from "@/components/ProductCard";

// US-1 — Client : voir la liste des produits (photo, nom, prix)
export default function CataloguePage() {
  return (
    <>
      <h1>Catalogue</h1>
      <div className="todo">
        <strong>US-1 à implémenter :</strong> afficher les {products.length} produits de
        <code> data/products.json</code> avec le composant <code>ProductCard</code>
        (photo, nom, prix, lien vers la fiche).
      </div>
      {/* <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div> */}
    </>
  );
}
