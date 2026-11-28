"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { items } = useCart();
  return (
    <header className="header">
      <Link href="/">Coopérative de l'Oriental</Link>
      <Link href="/panier">Panier ({items.length})</Link>
    </header>
  );
}
