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
      <div className={styles.searchContainer}>
        <input
          className={styles.searchInput}
          id="product-search"
          type="search"
          aria-label="Rechercher un produit"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher…"
        />
      </div>

      {/* COOP-16 filtres + COOP-37 tri, sur la même ligne */}
      <div className={styles.toolbar}>
        <div
          className="filters"
          role="group"
          aria-label="Filtrer par catégorie"
        >
          <button
            type="button"
            className={category === "tous" ? "chip active" : "chip"}
            aria-pressed={category === "tous"}
            onClick={() => setCategory("tous")}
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
              onClick={() => setCategory(currentCategory)}
            >
              {label(currentCategory)}
            </button>
          ))}
        </div>

        <div className={styles.sort}>
          <label htmlFor="product-sort" className={styles.sortLabel}>
            Trier par
          </label>
          <select
            id="product-sort"
            className={styles.sortSelect}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {Object.entries(SORTS).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <p role="status">
          {query
            ? "Aucun produit ne correspond à votre recherche dans cette catégorie."
            : "Aucun produit dans cette catégorie pour le moment."}
        </p>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}