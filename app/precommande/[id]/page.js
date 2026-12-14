import { notFound } from "next/navigation";
import { getProducts, getProduct } from "@/lib/products";
import PreOrder from "@/components/PreOrder";

// COOP-32 : page de pré-commande d'un produit en rupture (même parcours que /commande)
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

export default async function PreOrderPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return <PreOrder product={product} />;
}
