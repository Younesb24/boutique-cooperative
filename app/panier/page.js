"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

// COOP-13 : voir et modifier mon panier (quantités, suppression, total)
export default function CartPage() {
  const { items, updateQuantity, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <>
        <h1>Mon panier</h1>
        <p>Votre panier est vide.</p>
        <Link href="/">Découvrir le catalogue</Link>
      </>
    );
  }

  return (
    <>
      <h1>Mon panier</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id} className="card cart-item">
            <div>
              <strong>{item.name}</strong>
              <div>{item.price} DH l'unité</div>
            </div>
            <div className="cart-controls">
              <button type="button" aria-label="Diminuer la quantité" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
              <span>{item.quantity}</span>
              <button type="button" aria-label="Augmenter la quantité" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="cart-line-total">{item.price * item.quantity} DH</div>
            <button type="button" className="link-btn" onClick={() => removeItem(item.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
      <p className="cart-total">Total : <strong>{total} DH</strong></p>
      <Link href="/commande" className="btn">Passer la commande</Link>
    </>
  );
}
