"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

export default function Header() {
  const { count } = useCart();

  return (
    <header className={`header ${styles.header}`}>
      <Link href="/">Coopérative de l'Oriental</Link>

      <nav className={styles.navigation} aria-label="Navigation principale">
        <Link href="/a-propos">À propos de nous</Link>
        <Link href="/qr-code">QR code</Link>
        <Link href="/panier">Panier ({count})</Link>
      </nav>
    </header>
  );
}