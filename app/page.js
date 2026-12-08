import { getProducts } from "@/lib/products";
import CatalogueList from "@/components/CatalogueList";

// COOP-19 : les produits viennent de la Google Sheet du gérant (relue toutes les 60 s)
export const revalidate = 60;

export default async function CataloguePage() {
  const products = await getProducts();

  return (
    <>
      <h1>Catalogue</h1>
      {/* COOP-16 : filtre par catégorie (et COOP-17 : recherche) dans CatalogueList */}
      <CatalogueList products={products} />
    </>
  );
}
