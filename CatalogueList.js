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

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CatalogueList({ products }) {
  const [category, setCategory] = useState("tous");
  const [search, setSearch] = useState("");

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

  const visible = categoryProducts.filter((product) =>
    normalize(product.name).includes(query)
  );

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