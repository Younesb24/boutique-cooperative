import Image from "next/image";
import { fraunces } from "@/lib/fonts";
import styles from "./page.module.css";

export const metadata = {
  title: "Notre stand — Coopérative de l’Oriental",
  description: "Scannez le QR code pour découvrir notre boutique.",
  robots: { index: false, follow: false },
};

const SHOP_URL = "https://boutique-cooperative.vercel.app/";
const TEAM = [
  { name: "Younes Bouazzaoui", role: "Product Owner · Developer" },
  { name: "Yasmine Larrach", role: "Scrum Master · Developer" },
  { name: "Ilias Amrani", role: "Developer" },
  { name: "Maroua Ouriemchi", role: "Developer" },
];

export default function QrCodePage() {
  return (
    <section className={styles.page} aria-labelledby="stand-title">
      <div className={styles.content}>
        <div className={styles.copy}>
          <Image
            src="/logo-oriental.webp"
            alt="Coopérative de l’Oriental"
            width={112}
            height={112}
            className={styles.logo}
            unoptimized
            priority
          />
          <h1 id="stand-title" className={`${fraunces.className} ${styles.title}`}>
            Le terroir<br />
            <em>de l’Oriental.</em>
          </h1>
          <h2 className={styles.goal} lang="en">Product Goal</h2>
          <p className={styles.description}>
            Permettre à une coopérative de l’Oriental de vendre ses produits
            en ligne et de recevoir les commandes sur WhatsApp.
          </p>
          <div className={styles.landscape}>
            <Image
              src="/images/oliveraie.webp"
              alt=""
              width={1040}
              height={390}
              unoptimized
              priority
            />
          </div>
        </div>

        <a className={styles.scan} href={SHOP_URL}>
          <Image
            src="/images/qr-boutique.png"
            alt="QR code de la boutique"
            width={1200}
            height={1200}
            className={styles.qr}
            unoptimized
            priority
          />
          <strong>Scannez pour découvrir la boutique</strong>
          <span>{new URL(SHOP_URL).hostname}</span>
        </a>
      </div>

      <footer className={styles.credits}>
        <p className={styles.label}>ENSA Oujda · Projet Scrum · Groupe 3 · Sujet 12</p>
        <ul className={styles.team}>
          {TEAM.map(({ name, role }) => (
            <li key={name}>
              <strong>{name}</strong>
              <span lang="en">{role}</span>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
