import Image from "next/image";
import { fraunces } from "@/lib/fonts";
import styles from "./CatalogueIntro.module.css";

export default function CatalogueIntro() {
  return (
    <section className={styles.intro} aria-labelledby="catalogue-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Depuis 2005</p>
        <h1 id="catalogue-title" className={`${fraunces.className} ${styles.title}`}>
          Le terroir{" "}<em>de l’Oriental</em>
        </h1>
        <p className={styles.description}>
          Huiles, miels, épices et artisanat de notre coopérative.
        </p>
      </div>
      <Image
        className={styles.grove}
        src="/images/oliveraie.webp"
        alt=""
        width={1040}
        height={390}
        unoptimized
        priority
      />
    </section>
  );
}
