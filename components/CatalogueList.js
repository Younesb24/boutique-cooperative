"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import styles from "./CatalogueList.module.css";

// Nom affiché pour chaque valeur de la colonne « category » de la Sheet
const CATEGORY_LABELS = {
  huile: "Huiles",
  miel: "Miel",
  epices: "Épices",
  artisanat: "Artisanat",
};

function label(category) {
  return (
    CATEGORY_LABELS[category] ??
    category.charAt(0).toUpperCase() + category.slice(1)
  );
}

// COOP-37 : choix de tri. « Nouveautés » = derniers produits ajoutés dans la Sheet en premier.
const SORTS = {
  defaut: "Par défaut",
  "prix-asc": "Prix croissant",
  "prix-desc": "Prix décroissant",
  nouveautes: "Nouveautés",
};

function sortProducts(list, sort) {
  if (sort === "prix-asc") return [...list].sort((a, b) => a.price - b.price);
  if (sort === "prix-desc") return [...list].sort((a, b) => b.price - a.price);
  if (sort === "nouveautes") return [...list].reverse();
  return list;
}

// COOP-41 : nombre de produits affichés d'un coup, puis « Voir plus »
const PAGE_SIZE = 16;

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CatalogueList({ products }) {
  const [category, setCategory] = useState("tous");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("defaut");
  const [shown, setShown] = useState(PAGE_SIZE);

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  // COOP-16 — Filtrer par catégorie.
  const categoryProducts =
    category === "tous"
      ? products
      : products.filter((product) => product.category === category);

  // COOP-17 — Rechercher par nom.
  const query = normalize(search.trim());

  const found = categoryProducts.filter((product) =>
    normalize(product.name).includes(query)
  );

  // COOP-37 — Trier (s'applique après le filtre et la recherche).
  const visible = sortProducts(found, sort);

  return (
    <>
      {/* COOP-22 : catégories à gauche, recherche et tri à droite, sur une ligne */}
      <div className={styles.toolbar}>
        <div
          className={`filters ${styles.chips}`}
          role="group"
          aria-label="Filtrer par catégorie"
        >
          <button
            type="button"
            className={category === "tous" ? "chip active" : "chip"}
            aria-pressed={category === "tous"}
            onClick={() => {
              setCategory("tous");
              setShown(PAGE_SIZE);
            }}
          >
            Tous
          </button>

          {categories.map((currentCategory) => (
            <button
              key={currentCategory}
              type="button"
              className={
                category === currentCategory ? "chip active" : "chip"
              }
              aria-pressed={category === currentCategory}
              onClick={() => {
                setCategory(currentCategory);
                setShown(PAGE_SIZE);
              }}
            >
              {label(currentCategory)}
            </button>
          ))}
        </div>

        <div className={styles.controls}>
          {/* COOP-17 — Recherche */}
          <div className={styles.search}>
            <svg
              className={styles.searchIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              className={styles.searchInput}
              id="product-search"
              type="search"
              aria-label="Rechercher un produit"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setShown(PAGE_SIZE);
              }}
              placeholder="Rechercher un produit"
            />
          </div>

          {/* COOP-37 — Tri */}
          <div className={styles.sort}>
            <label htmlFor="product-sort" className={styles.sortLabel}>
              Trier par
            </label>
            <select
              id="product-sort"
              className={styles.sortSelect}
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setShown(PAGE_SIZE);
              }}
            >
              {Object.entries(SORTS).map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <p role="status">
          {query
            ? "Aucun produit ne correspond à votre recherche dans cette catégorie."
            : "Aucun produit dans cette catégorie pour le moment."}
        </p>
      ) : (
        <>
          <div className="grid">
            {visible.slice(0, shown).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* COOP-41 : afficher les produits par lots de 16 */}
          <div className={styles.more}>
            <p className={styles.moreCount} role="status">
              {Math.min(shown, visible.length)} produit
              {Math.min(shown, visible.length) > 1 ? "s" : ""} affiché
              {Math.min(shown, visible.length) > 1 ? "s" : ""} sur {visible.length}
            </p>
            {shown < visible.length && (
              <>
                <div className={styles.moreBar} aria-hidden="true">
                  <span style={{ width: `${(shown / visible.length) * 100}%` }} />
                </div>
                <button
                  type="button"
                  className={styles.moreButton}
                  onClick={() => setShown((n) => n + PAGE_SIZE)}
                >
                  Voir plus de produits
                </button>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}