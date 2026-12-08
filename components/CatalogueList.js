"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";

// Noms affichés des catégories (une catégorie inconnue s'affiche avec une majuscule)
const CATEGORY_LABELS = {
  huile: "Huile d'olive",
  artisanat: "Artisanat",
};

function label(category) {
  return CATEGORY_LABELS[category] ?? category.charAt(0).toUpperCase() + category.slice(1);
}

// COOP-16 — Client : filtrer les produits par catégorie
export default function CatalogueList({ products }) {
  const [category, setCategory] = useState("tous");

  // Les catégories viennent des produits eux-mêmes : une nouvelle catégorie
  // ajoutée dans la Google Sheet (COOP-19) apparaît automatiquement.
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];

  let visible = category === "tous" ? products : products.filter((p) => p.category === category);

  // COOP-17 (recherche par nom) : filtrer `visible` ici avec le texte saisi.

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrer par catégorie">
        <button
          type="button"
          className={category === "tous" ? "chip active" : "chip"}
          aria-pressed={category === "tous"}
          onClick={() => setCategory("tous")}
        >
          Tous
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={category === c ? "chip active" : "chip"}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {label(c)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p>Aucun produit dans cette catégorie pour le moment.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
