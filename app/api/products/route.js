import { getProducts } from "@/lib/products";

// COOP-18 : le panier enregistré est comparé au catalogue actuel (prix, stock, produits masqués).
// On n'expose que ce dont le panier a besoin. La Sheet est relue au plus toutes les 60 s (lib/products.js).
export async function GET() {
  const products = await getProducts();
  return Response.json(
    products.map(({ id, name, price, inStock, image }) => ({ id, name, price, inStock, image }))
  );
}
