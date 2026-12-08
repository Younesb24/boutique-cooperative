import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

// COOP-19 : les produits viennent de la Google Sheet du gérant (relue toutes les 60 s)
export const revalidate = 60;

export default async function CataloguePage() {
  const products = await getProducts();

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
