"use client";
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const MAX_QTY = 99;
const STORAGE_KEY = "cooperative-cart";

// État du panier partagé par toutes les pages.
// item = { id, name, price, quantity }
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");

  // COOP-18 : relire le panier enregistré au premier affichage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) {
        setItems(
          saved.filter(
            (i) =>
              i &&
              typeof i.id === "string" &&
              typeof i.name === "string" &&
              typeof i.price === "number" &&
              Number.isInteger(i.quantity) &&
              i.quantity > 0
          )
        );
      }
    } catch {
      // localStorage indisponible ou contenu invalide : on part d'un panier vide
    }
    setLoaded(true);
  }, []);

  // COOP-18 : enregistrer le panier à chaque changement (après la lecture initiale)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // stockage plein ou bloqué : le panier reste utilisable, sans sauvegarde
    }
  }, [items, loaded]);

  // COOP-18 : le catalogue a pu changer depuis la dernière visite (COOP-19 / COOP-20).
  // On compare le panier enregistré au catalogue actuel : un produit masqué ou en rupture
  // est retiré, un prix modifié est mis à jour. Si le réseau échoue, le panier reste tel quel.
  useEffect(() => {
    if (!loaded || items.length === 0) return;
    let cancelled = false;
    const restored = items;

    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("catalogue indisponible"))))
      .then((products) => {
        if (cancelled || !Array.isArray(products)) return;
        const byId = new Map(products.map((p) => [p.id, p]));
        const removed = new Map();
        const updates = new Map();
        const priceChanged = [];

        for (const item of restored) {
          const current = byId.get(item.id);
          if (!current || !current.inStock) {
            removed.set(item.id, item.name);
          } else if (
            current.price !== item.price ||
            current.name !== item.name ||
            (current.image || "") !== (item.image || "")
          ) {
            updates.set(item.id, current);
            if (current.price !== item.price) priceChanged.push(current.name);
          }
        }
        if (removed.size === 0 && updates.size === 0) return;

        setItems((prev) =>
          prev
            .filter((i) => !removed.has(i.id))
            .map((i) => {
              const u = updates.get(i.id);
              return u ? { ...i, name: u.name, price: u.price, image: u.image || "" } : i;
            })
        );

        const messages = [];
        if (removed.size > 0) messages.push(`Retiré du panier (plus disponible) : ${[...removed.values()].join(", ")}.`);
        if (priceChanged.length > 0) messages.push(`Prix mis à jour : ${priceChanged.join(", ")}.`);
        if (messages.length > 0) setNotice(messages.join(" "));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
    // Une seule vérification, juste après la relecture du panier enregistré.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  // COOP-12 : ajouter un produit (si déjà présent, on augmente la quantité)
  function addItem(product, quantity = 1) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: Math.min(i.quantity + quantity, MAX_QTY) }
            : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image || "", // miniature du panier et du récapitulatif
          quantity: Math.min(quantity, MAX_QTY),
        },
      ];
    });
  }

  // COOP-13 : changer la quantité (minimum 1, maximum 99)
  function updateQuantity(id, quantity) {
    const q = Math.max(1, Math.min(MAX_QTY, quantity));
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: q } : i)));
  }

  // COOP-13 : supprimer un article
  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  // COOP-31 : vider le panier une fois la commande envoyée
  function clearCart() {
    setItems([]);
    // On vide aussi le stockage tout de suite : la page peut être quittée
    // avant que l'enregistrement automatique (COOP-18) ait eu lieu.
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  function dismissNotice() {
    setNotice("");
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQuantity, removeItem, clearCart, total, count, loaded, notice, dismissNotice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
