import Image from "next/image";
import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import styles from "./Footer.module.css";

// COOP-30 — Le même numéro que pour les commandes, sans message prérempli.
function WhatsAppContact() {
  const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "")
    .trim()
    .replace(/^\+/, "")
    .replace(/[\s().-]/g, "");

  if (!/^[1-9]\d{7,14}$/.test(phone)) {
    return <span>Numéro indisponible</span>;
  }

  const number = "+" + phone.replace(/^(212)(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5 $6");

  return (
    <a
      className={styles.contact}
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter la coopérative sur WhatsApp au ${number} (nouvel onglet)`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M12.28.52C5.94.52.79 5.64.79 11.98c0 2.04.54 4.01 1.53 5.75L.7 23.7l6.1-1.6a11.48 11.48 0 0 0 5.46 1.38c6.31 0 11.44-5.14 11.44-11.47a11.45 11.45 0 0 0-11.42-11.49Zm-.01 1.98a9.5 9.5 0 1 1-4.85 17.66l-.34-.21-3.55.94.96-3.46-.24-.36a9.51 9.51 0 0 1 8.02-14.57ZM8.86 6.63c-.24-.53-.48-.54-.7-.54l-.61-.01c-.2 0-.54.07-.84.39-.29.31-1.09 1.08-1.09 2.63 0 1.54 1.13 3.04 1.28 3.25.16.2 2.25 3.47 5.43 4.7 2.66 1.02 3.17.81 3.74.76.58-.06 1.86-.77 2.11-1.51.26-.73.26-1.35.18-1.48-.08-.14-.29-.21-.6-.37-.32-.16-1.86-.91-2.14-1.02-.3-.1-.52-.16-.72.16-.21.32-.82 1.02-1.01 1.24-.17.22-.36.24-.67.08-.33-.16-1.35-.5-2.57-1.57-.95-.85-1.59-1.88-1.76-2.2-.19-.32-.02-.5.12-.65.15-.14.32-.37.48-.56.15-.17.2-.31.31-.52.1-.21.05-.4-.03-.55L8.86 6.63Z" />
      </svg>
      {number}
      <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.5 18.5l13-13m-11.5 0h11.5V17" />
      </svg>
    </a>
  );
}

export default function Footer() {
  const city = process.env.COOPERATIVE_CITY?.trim() || "Oujda, Maroc";
  const hours = process.env.COOPERATIVE_HOURS?.trim() || "Du lundi au samedi · 9 h – 18 h";

  return (
    <footer className={styles.footer}>
      <Image
        className={styles.branch}
        src="/images/rameau-olivier.webp"
        alt=""
        width={264}
        height={264}
        unoptimized
      />
      <div className="shopFrame">
        <div className={styles.columns}>
          <Link href="/" className={styles.brand}>
            <Image src="/logo-oriental.webp" alt="" width={86} height={86} unoptimized />
            <span className={fraunces.className}>Coopérative<br /><em>de l’Oriental</em></span>
          </Link>

          <div className={styles.details}>
            <h2>Infos pratiques</h2>
            <p>
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10.1c0 5.5-6.45 10.88-7.62 11.74a.65.65 0 0 1-.76 0C10.45 20.98 4 15.6 4 10.1a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.8" />
              </svg>
              {city}
            </p>
            <p>
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" />
                <path d="M12 6.7v5.7l3.7 1.9" />
              </svg>
              {hours}
            </p>
          </div>

          <div>
            <h2>Contact WhatsApp</h2>
            <WhatsAppContact />
          </div>
        </div>

        <div className={styles.links}>
          <small>© {new Date().getFullYear()} Coopérative de l’Oriental</small>
          <nav aria-label="Pied de page">
            <Link href="/">Catalogue</Link>
            <Link href="/a-propos">À propos de nous</Link>
          </nav>
          <a className={styles.top} href="#haut-de-page" aria-label="Haut de page">
            <span>Haut de page</span>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
