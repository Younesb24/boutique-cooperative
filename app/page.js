import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

export default function CataloguePage() {
  return (
    <>
      <h1>Catalogue</h1>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
