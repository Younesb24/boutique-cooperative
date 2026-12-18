import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Coopérative de l'Oriental",
  description: "Huile d'olive et artisanat, commande sur WhatsApp",
  icons: {
    icon: {
      url: "/logo-oriental.svg",
      type: "image/svg+xml",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body id="haut-de-page">
        <CartProvider>
          <Header />
          <main>{children}</main>
        </CartProvider>
        <Footer />
      </body>
    </html>
  );
}
