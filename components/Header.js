
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import styles from "./Header.module.css";

const navigation = [
  { label: "Nos meilleures ventes", href: null },
  { label: "Catalogue", href: "/" },
  { label: "À propos de nous", href: "/a-propos" },
];

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const restoreFocusRef = useRef(true);

  function openMenu() {
    restoreFocusRef.current = true;
    setMenuOpen(true);
  }

  function closeMenu(restoreFocus = true) {
    restoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  }

  // Fermeture lors d'un changement de page.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Gestion du clavier, du focus et du défilement.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }

      if (event.key === "Tab") {
        const focusable = drawerRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex="0"]'
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          (document.activeElement === first ||
            !drawerRef.current.contains(document.activeElement))
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === last ||
            !drawerRef.current.contains(document.activeElement))
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    const desktop = window.matchMedia("(min-width: 768px)");

    function handleResize(event) {
      if (event.matches) {
        closeMenu(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleResize);

      if (restoreFocusRef.current) {
        menuButtonRef.current?.focus();
      }
    };
  }, [menuOpen]);

  function renderNavigation(mobile = false) {
    return navigation.map(({ label, href }) => {
      // COOP-38 : destination à confirmer avec l'équipe.
      if (!href) {
        return (
          <span
            key={label}
            className={styles.pendingLink}
            aria-disabled="true"
          >
            {label}
          </span>
        );
      }

      const active = pathname === href;

      return (
        <Link
          key={href}
          href={href}
          className={`${styles.navLink} ${
            active ? styles.activeLink : ""
          }`}
          aria-current={active ? "page" : undefined}
          onClick={mobile ? () => closeMenu(false) : undefined}
        >
          {label}
        </Link>
      );
    });
  }

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        {/* Menu hamburger : mobile uniquement */}
        <button
          ref={menuButtonRef}
          type="button"
          className={`${styles.start} ${styles.iconButton}`}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={openMenu}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        {/* Logo unique : mobile et desktop */}
        <Link
          href="/"
          className={styles.brand}
          aria-label="Coopérative de l’Oriental — Accueil"
        >
          <Image
            src="/logo-oriental.svg"
            alt=""
            width={44}
            height={44}
            priority
            unoptimized
            className={styles.logoImage}
          />
        </Link>

        {/* Navigation desktop */}
        <nav
          className={styles.center}
          aria-label="Navigation principale"
        >
          {renderNavigation()}
        </nav>

        {/* Panier dynamique */}
        <Link
          href="/panier"
          className={`${styles.end} ${styles.iconButton} ${styles.cart}`}
          aria-label={`Panier : ${count} ${
            count === 1 ? "article" : "articles"
          }`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>

          {count > 0 && (
            <span className={styles.cartCount} aria-hidden="true">
              {count > 99 ? "99+" : count}
            </span>
          )}
        </Link>
      </div>

      {/* Fond sombre du menu mobile */}
      <div
        className={`${styles.overlay} ${
          menuOpen ? styles.overlayOpen : ""
        }`}
        onClick={() => closeMenu()}
        aria-hidden="true"
      />

      {/* Panneau latéral mobile */}
      <aside
        id="mobile-navigation"
        ref={drawerRef}
        className={`${styles.drawer} ${
          menuOpen ? styles.drawerOpen : ""
        }`}
        role="dialog"
        aria-modal={menuOpen ? true : undefined}
        aria-labelledby="mobile-menu-title"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className={styles.drawerHeader}>
          <h2 id="mobile-menu-title">Menu</h2>

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            aria-label="Fermer le menu"
            onClick={() => closeMenu()}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav
          className={styles.drawerNavigation}
          aria-label="Navigation mobile"
        >
          {renderNavigation(true)}
        </nav>
      </aside>
    </header>
  );
}
