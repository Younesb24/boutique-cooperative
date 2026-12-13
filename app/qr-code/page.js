import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Tester la boutique — Coopérative de l’Oriental",
  description: "Scannez le QR code pour ouvrir la boutique sur votre téléphone.",
};

export default function QrCodePage() {
  return (
    <section className={styles.page}>
      <Link href="/" className={styles.back}>
        ← Retour à la boutique
      </Link>

      <div className={styles.card}>
        <h1>La boutique sur votre téléphone</h1>

        <p className={styles.description}>
          Ouvrez l’appareil photo de votre téléphone, visez le QR
          code et appuyez sur le lien proposé.
        </p>

        <Image
          src="/images/qr-boutique.png"
          alt="QR code vers la boutique Coopérative de l’Oriental"
          width={320}
          height={320}
          className={styles.qr}
          priority
        />

        <a
          href="https://boutique-cooperative.vercel.app/"
          className={styles.address}
        >
          boutique-cooperative.vercel.app
        </a>

        <div className={styles.actions}>
          <a
            href="/images/qr-boutique.png"
            download="qr-boutique-cooperative.png"
            className="btn"
          >
            Télécharger le QR code
          </a>

          <Link href="/" className={styles.catalogueLink}>
            Voir le catalogue
          </Link>
        </div>

        <p className={styles.note}>
          Le fichier téléchargé peut être ajouté à l’affiche du stand.
        </p>
      </div>
    </section>
  );
}