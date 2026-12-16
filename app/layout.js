
import "./globals.css";
import Header from "@/components/Header";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Coopérative de l'Oriental",
  description: "Huile d'olive et artisanat, commande sur WhatsApp",
  icons: {
    icon: {
      url: "/images/logo-cooperative-v2.webp",
      type: "image/webp",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
