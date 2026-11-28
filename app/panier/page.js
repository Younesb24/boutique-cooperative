"use client";
import { useCart } from "@/context/CartContext";

// US-4 — Client : voir et modifier mon panier (quantités, suppression, total)
export default function CartPage() {
  const { items } = useCart();
  return (
    <>
      <h1>Mon panier</h1>
      <p>{items.length} article(s)</p>
      <div className="todo">
        <strong>US-4 à implémenter :</strong> lister les articles, modifier les quantités,
        supprimer, afficher le total, lien vers /commande.
      </div>
    </>
  );
}
