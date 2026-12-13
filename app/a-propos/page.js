import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "À propos de nous — Coopérative de l’Oriental",
  description:
    "Notre histoire, nos produits et la confiance qui nous lie à nos clients.",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        ← Retour à la boutique
      </Link>

      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Depuis 2005 · Oriental, Maroc</p>

          <h1>Notre histoire commence par une relation de confiance.</h1>

          <p>
            Des produits du terroir, des savoir-faire artisanaux et
            des personnes qui prennent soin de leur travail.
          </p>

          <p>
            <strong>
              Votre confiance donne du sens à notre démarche.
              La préserver est une responsabilité quotidienne.
            </strong>
          </p>

          <Link href="/" className="btn">
            Découvrir nos produits
          </Link>
        </div>

        <div className={styles.heroImage}>
          <Image
            src="/images/recolte-olives.png"
            alt="Illustration de productrices pendant une récolte d’olives"
            fill
            priority
            sizes="(max-width: 700px) 100vw, 464px"
            className={styles.photo}
          />
        </div>
      </section>

      <section className={styles.story} aria-labelledby="histoire">
        <div>
          <p className={styles.eyebrow}>Nos racines</p>
          <h2 id="histoire">Une aventure collective depuis 2005</h2>
        </div>

        <div className={styles.prose}>
          <p>
            Créée en 2005, notre coopérative rassemble des
            productrices, des producteurs et des artisans autour
            d’un projet commun : valoriser leur travail et faire
            découvrir la richesse des produits du terroir marocain.
          </p>

          <p>
            Notre sélection réunit plusieurs produits bio,
            notamment le miel, l’huile d’argan et l’huile d’olive,
            ainsi que des créations artisanales. Chaque univers
            possède ses matières, ses gestes et son histoire.
          </p>

          <p>
            Certains de ces savoir-faire se transmettent au sein
            des familles depuis plusieurs générations. La
            coopérative leur offre un espace commun pour être
            partagés et mieux connus.
          </p>
        </div>
      </section>

      <section className={styles.trust} aria-labelledby="confiance">
        <p className={styles.eyebrow}>Notre engagement envers vous</p>

        <h2 id="confiance">
          La confiance entre vous et nous se construit dans les détails.
        </h2>

        <p className={styles.trustIntro}>
          <strong>
            Derrière chaque commande, vous nous accordez votre
            confiance. Nous souhaitons la mériter par des
            informations claires, une présentation fidèle des
            produits et une relation attentive.
          </strong>
        </p>

        <div className={styles.trustGrid}>
          <article>
            <h3>Présenter fidèlement</h3>
            <p>
              Décrire les produits avec soin et donner les
              informations utiles pour vous permettre de choisir.
            </p>
          </article>

          <article>
            <h3>Respecter le travail des producteurs</h3>
            <p>
              Valoriser les produits qui nous sont confiés et
              respecter leur identité et leur origine.
            </p>
          </article>

          <article>
            <h3>Rester à votre écoute</h3>
            <p>
              Vous permettre de poser vos questions et de
              préciser votre commande directement avec nous.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.work} aria-labelledby="savoir-faire">
        <div className={styles.workImage}>
          <Image
            src="/images/artisanes-cooperative.png"
            alt="Illustration d’artisanes tressant des paniers à la main"
            fill
            sizes="(max-width: 700px) 100vw, 464px"
            className={styles.photo}
          />
        </div>

        <div className={styles.prose}>
          <p className={styles.eyebrow}>Les personnes derrière les produits</p>
          <h2 id="savoir-faire">Des gestes soignés, une histoire à partager</h2>

          <p>
            La récolte, la préparation des matières et la
            fabrication artisanale demandent du temps et de
            l’attention. Notre démarche consiste à faire
            connaître ce travail, au-delà du produit fini.
          </p>

          <p>
            Nous réunissons des produits aux usages variés :
            des saveurs à partager à table, des huiles à
            découvrir et des objets artisanaux à faire
            entrer dans le quotidien.
          </p>

          <p>
            <strong>
              La confiance de nos clients et celle des personnes
              qui nous confient leurs produits vont de pair.
              Nous voulons prendre soin de cette relation.
            </strong>
          </p>
        </div>
      </section>

      <section className={styles.charter} aria-labelledby="charte">
        <div className={styles.charterHeading}>
          <p className={styles.eyebrow}>Nos engagements</p>
          <h2 id="charte">Notre charte de confiance</h2>
          <p>
            Les principes qui guident la relation avec nos
            clients et nos partenaires.
          </p>
        </div>

        <ul className={styles.commitments}>
          <li>
            <strong>Clarté</strong>
            <span>Présenter les produits et leurs prix de façon lisible.</span>
          </li>
          <li>
            <strong>Respect</strong>
            <span>Reconnaître le travail et le savoir-faire de chacun.</span>
          </li>
          <li>
            <strong>Écoute</strong>
            <span>Accueillir vos questions et vos retours.</span>
          </li>
          <li>
            <strong>Confiance</strong>
            <span>Construire une relation qui se prolonge après la commande.</span>
          </li>
        </ul>
      </section>

      <section className={styles.closing}>
        <h2>Découvrez ce que nous partageons avec vous.</h2>
        <Link href="/" className="btn">
          Voir le catalogue
        </Link>
      </section>

      
    </div>
  );
}