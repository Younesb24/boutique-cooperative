"use client";

import { useEffect, useRef, useState } from "react";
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
  // COOP-38 : priorité aux coups de cœur uniquement pour le tri par défaut.
  // Le tri stable conserve l’ordre de la Sheet à l’intérieur de chaque groupe.
  return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
}

// COOP-41 : nombre de produits affichés d'un coup, puis « Voir plus »
const PAGE_SIZE = 16;

// Texte comparable : sans accents, minuscules, apostrophes (' ’) et tirets
// remplacés par des espaces, « 500 ml » collé en « 500ml ».
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’‘`´\-–—]/g, " ")
    .replace(/(\d)\s+(ml|cl|l|g|kg)\b/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

// Petits mots ignorés : « huile d'olive » trouve aussi « huile olive »
const STOP_WORDS = new Set(["d", "de", "du", "des", "la", "le", "les", "l", "a", "au", "aux", "en", "et"]);

// COOP-17 : un produit correspond si chaque mot recherché apparaît dans son nom,
// dans n'importe quel ordre (« olive 500ml » trouve « Huile d'olive … 500 ml »).
function matches(product, query) {
  const words = normalize(query).split(" ").filter((w) => w && !STOP_WORDS.has(w));
  if (words.length === 0) return true;
  const name = normalize(product.name);
  return words.every((word) => name.includes(word));
}

// Le catalogue retrouve filtre, recherche, tri, « Voir plus » et position
// quand on revient d'une fiche produit (mémorisés pour l'onglet en cours).
const STATE_KEY = "catalogue-etat";
const SCROLL_KEY = "catalogue-defilement";

export default function CatalogueList({ products }) {
  const [category, setCategory] = useState("tous");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("defaut");
  const [shown, setShown] = useState(PAGE_SIZE);
  const restored = useRef(false);

  // Relire l'état mémorisé au retour sur le catalogue
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null");
      if (saved) {
        if (typeof saved.category === "string") setCategory(saved.category);
        if (typeof saved.search === "string") setSearch(saved.search);
        if (typeof saved.sort === "string" && SORTS[saved.sort]) setSort(saved.sort);
        if (Number.isInteger(saved.shown) && saved.shown >= PAGE_SIZE) setShown(saved.shown);
      }
    } catch {
      // stockage indisponible : on garde l'état par défaut
    }
    restored.current = true;
  }, []);

  // Mémoriser l'état à chaque changement
  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(STATE_KEY, JSON.stringify({ category, search, sort, shown }));
    } catch {}
  }, [category, search, sort, shown]);

  // Revenir à la même position après l'ouverture d'une fiche produit
  useEffect(() => {
    let y = null;
    try {
      y = sessionStorage.getItem(SCROLL_KEY);
      sessionStorage.removeItem(SCROLL_KEY);
    } catch {}
    if (y !== null) {
      // attendre que les produits mémorisés soient affichés
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, Number(y))));
    }
  }, []);

  function rememberScroll(event) {
    if (event.target.closest && event.target.closest('a[href^="/produits/"]')) {
      try {
        sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      } catch {}
    }
  }

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  // COOP-16 — Filtrer par catégorie.
  const categoryProducts =
    category === "tous"
      ? products
      : products.filter((product) => product.category === category);

  // COOP-17 — Rechercher par nom (mots dans n'importe quel ordre).
  const found = categoryProducts.filter((product) => matches(product, search));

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
              placeholder="Rechercher"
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
          {search.trim()
            ? "Aucun produit ne correspond à votre recherche dans cette catégorie."
            : "Aucun produit dans cette catégorie pour le moment."}
        </p>
      ) : (
        <>
          <div className="grid" onClickCapture={rememberScroll}>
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