import Image from "next/image";
import { Fraunces } from "next/font/google";
import styles from "./page.module.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Notre stand — Coopérative de l’Oriental",
  description: "Scannez le QR code pour découvrir notre boutique.",
  robots: {
    index: false,
    follow: false,
  },
};

const SHOP_URL = "https://boutique-cooperative.vercel.app/";

const TEAM = [
  "Ilyas Amrani",
  "Younes Bouazzaoui",
  "Maroua Ouriemchi",
  "Yasmine Larrach",
];

export default function QrCodePage() {
  return (
    <section className={styles.page} aria-labelledby="stand-title">
      <Image
        src="/images/oliveraie.webp"
        alt=""
        width={1040}
        height={390}
        className={styles.landscape}
        unoptimized
        priority
      />

      <div className={styles.masthead}>
        <div className={styles.brand}>
          <Image
            src="/logo-oriental.webp"
            alt="Logo de la Coopérative de l’Oriental"
            width={112}
            height={112}
            className={styles.logo}
            unoptimized
            priority
          />
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            Depuis 2005 · Oriental, Maroc
          </p>

          <h1
            id="stand-title"
            className={`${fraunces.className} ${styles.title}`}
          >
            Le terroir
            <br />
            <em>de l’Oriental.</em>
          </h1>

          <p className={styles.introduction}>
            Huiles, miels, épices et artisanat.
            <br />
            <strong>Une découverte à partager.</strong>
          </p>
        </div>

        <div className={styles.scan}>
          <a
            href={SHOP_URL}
            className={styles.qrFrame}
            aria-label="Ouvrir la boutique Coopérative de l’Oriental"
          >
            <Image
              src="/images/qr-boutique.png"
              alt="QR code pour ouvrir notre boutique sur votre téléphone"
              width={1200}
              height={1200}
              className={styles.qr}
              unoptimized
              priority
            />
          </a>

          <a href={SHOP_URL} className={styles.address}>
            boutique-cooperative.vercel.app
          </a>

          <p className={styles.instructions}>
            <strong>
              Scannez avec l’appareil photo de votre téléphone.
            </strong>
          </p>
        </div>
      </div>

      <div className={styles.credits}>
        <p className={styles.teamLabel}>
          ENSA Oujda · Projet Scrum · Groupe 12
        </p>

        <ul className={styles.team}>
          {TEAM.map((name) => (
            <li key={name}>
              <strong>{name}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}