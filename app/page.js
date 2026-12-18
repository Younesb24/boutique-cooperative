import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import CatalogueIntro from "@/components/CatalogueIntro";
import CatalogueList from "@/components/CatalogueList";
import styles from "./page.module.css";
import decor from "./Zellige.module.css";

// COOP-19 : actualisation des produits toutes les 60 secondes.
export const revalidate = 60;

export default async function CataloguePage() {
  const products = await getProducts();

  return (
    <>
      <div className={decor.catalogue} data-catalogue="">
        <div className={decor.zellige} aria-hidden="true">
          <span />
          <span />
        </div>
        <CatalogueIntro />
        <CatalogueList products={products} />
      </div>

      {/* COOP-34 : aperçu de la coopérative sous le catalogue. */}
      <section
  id="a-propos"
  className={styles.about}
  aria-labelledby="about-title"
>
        <div className={styles.content}>
          <span className={styles.eyebrow}>À propos de nous</span>

          <h2 id="about-title" className={styles.title}>
            Notre histoire commence par une relation de confiance.
          </h2>

          <p className={styles.description}>
            Depuis 2005, notre coopérative rassemble des producteurs et des
            artisanes de l’Oriental. Miel, huile d’argan, huile d’olive et
            créations artisanales reflètent la richesse de notre terroir.
            Nous travaillons ensemble pour partager des produits bio et
            préserver les savoir-faire locaux. Derrière chaque produit,
            il y a des personnes et un travail que nous respectons.{" "}
            <strong>
              La confiance entre nous et nos clients est un engagement
              que nous protégeons chaque jour.
            </strong>
          </p>

          <Link href="/a-propos" className={`btn ${styles.more}`}>
            Voir plus
            <span className={styles.srOnly}>
              {" "}sur notre coopérative
            </span>
          </Link>
        </div>

        <div className={styles.imageContainer}>
          <Image
            src="/images/recolte-olives.png"
            alt="Illustration de productrices récoltant des olives"
            fill
            sizes="(max-width: 700px) 100vw, 480px"
            className={styles.image}
          />
          
        </div>
      </section>
    </>
  );
}