
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

export default function Header() {
  const { count } = useCart();

  return (
    <header className={`header ${styles.header}`}>

      {/* COOP-22 : identité visuelle */}
      <Link
        href="/"
        className={styles.brand}
        aria-label="Retour au catalogue"
      >
        <Image
          src="/images/logo-cooperative-v2.webp"
          alt=""
          width={105}
          height={105}
          priority
          className={styles.logoImage}
        />

        {/* Séparateur décoratif marocain */}
        <span
          className={styles.brandDivider}
          aria-hidden="true"
        >
          <svg
            width="24"
            height="80"
            viewBox="0 0 24 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g
              stroke="currentColor"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5V24" />
              <path d="M12 56V75" />

              <path d="M12 2L14 7L12 11L10 7Z" />
              <path d="M12 69L14 73L12 78L10 73Z" />

              <circle cx="12" cy="25" r="2" />
              <circle cx="12" cy="55" r="2" />

              <path d="M12 28L15 34L21 40L15 46L12 52L9 46L3 40L9 34Z" />

              <path d="M12 32L19 40L12 48L5 40Z" />

              <path d="M12 36L16 40L12 44L8 40Z" />

              <path d="M9 29L7 33L9 36" />
              <path d="M15 29L17 33L15 36" />

              <path d="M9 44L7 47L9 51" />
              <path d="M15 44L17 47L15 51" />
            </g>
          </svg>
        </span>

        <span className={styles.brandName}>
          Coopérative de l'Oriental
        </span>
      </Link>

      {/* Navigation principale */}
      <nav
        className={styles.navigation}
        aria-label="Navigation principale"
      >

        {/* COOP-34 : section À propos */}
        <Link
          href="/#a-propos"
          className={styles.aboutLink}
        >
          À propos de nous
        </Link>

        {/* Séparateur vertical minimaliste */}
        <span
          className={styles.navDivider}
          aria-hidden="true"
        />

        {/* COOP-22 : panier dynamique */}
        <Link
          href="/panier"
          className={styles.cart}
          aria-label={`Panier : ${count} articles`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>

          <span className={styles.cartCount}>
            {count}
          </span>
        </Link>

      </nav>
    </header>
  );
}
