"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

// État du panier partagé par toutes les pages.
// item = { id, name, price, quantity }
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // TODO US-3 : ajouter un produit (si déjà présent, augmenter la quantité)
  function addItem(product, quantity) {}

  // TODO US-4 : changer la quantité d'un article
  function updateQuantity(id, quantity) {}

  // TODO US-4 : supprimer un article
  function removeItem(id) {}

  // TODO US-4 : total en DH
  const total = 0;

  // TODO US-9 (Sprint 2) : conserver le panier dans localStorage

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem, total, setItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
