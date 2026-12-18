"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

const navigation = [
  { label: "Catalogue", href: "/" },
  { label: "À propos de nous", href: "/a-propos" },
];

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const brandRef = useRef(null);
  const dialogRef = useRef(null);

  function openMenu() {
    dialogRef.current.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  function onMenuClosed() {
    setMenuOpen(false);
    // Le bouton du menu disparaît quand on passe au format ordinateur.
    const target = menuButtonRef.current?.offsetWidth
      ? menuButtonRef.current
      : brandRef.current;
    target?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (dialogRef.current?.open) closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function checkWidth() {
      if (desktop.matches) closeMenu();
    }

    desktop.addEventListener("change", checkWidth);
    checkWidth();

    return () => {
      desktop.removeEventListener("change", checkWidth);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Le dialogue natif isole la page et gère Échap. Tab reste dans le menu.
  function keepFocus(event) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll("button, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function renderNavigation(mobile = false) {
    return navigation.map(({ label, href }) => (
      <Link
        key={href}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        onClick={mobile ? closeMenu : undefined}
      >
        {label}
      </Link>
    ));
  }

  return (
    <header className={styles.siteHeader}>
      <div className={`shopFrame ${styles.bar}`}>
        <button
          ref={menuButtonRef}
          type="button"
          className={`${styles.start} ${styles.iconButton}`}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          onClick={openMenu}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M2 5h20M2 12h20M2 19h20" />
          </svg>
        </button>

        <Link
          ref={brandRef}
          href="/"
          className={styles.brand}
          aria-label="Coopérative de l'Oriental — Accueil"
        >
          <Image
            src="/logo-oriental.webp"
            alt=""
            width={68}
            height={68}
            unoptimized
            preload
          />
        </Link>

        <nav className={styles.center} aria-label="Navigation principale">
          {renderNavigation()}
        </nav>

        <Link
          href="/panier"
          className={`${styles.end} ${styles.iconButton}`}
          aria-label={`Panier : ${count} ${count === 1 ? "article" : "articles"}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1.5 2h3l2.7 12.2a2 2 0 0 0 2 1.6h9a2 2 0 0 0 2-1.5L22.5 6H5.4" />
            <circle cx="9.5" cy="20.5" r="1.55" />
            <circle cx="18.5" cy="20.5" r="1.55" />
          </svg>
          {count > 0 && (
            <span className={styles.cartCount} aria-hidden="true">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </Link>
      </div>

      <dialog
        id="mobile-navigation"
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="mobile-menu-title"
        onClose={onMenuClosed}
        onKeyDown={keepFocus}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 id="mobile-menu-title">Menu</h2>
            <button
              type="button"
              aria-label="Fermer le menu"
              className={styles.closeButton}
              onClick={closeMenu}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <nav className={styles.mobileLinks} aria-label="Navigation mobile">
            {renderNavigation(true)}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
