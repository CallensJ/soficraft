import type { Metadata } from "next";
import { Cormorant_Garamond, Imperial_Script } from "next/font/google";
import "../styles/main.scss";
import SmoothScroll from "../components/SmoothScroll";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import { URL_SITE } from "../lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const imperial = Imperial_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-imperial",
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE),
  title: {
    default: "Soficraft, des bijoux nés de ton histoire",
    template: "%s | Soficraft",
  },
  description:
    "Raconte un souvenir, Sophie en fait un bijou. Croquis, métal, puis une pièce unique inspirée des forêts, de la nuit et des éléments.",
  alternates: { canonical: "./" },
  openGraph: { siteName: "Soficraft", locale: "fr_FR", type: "website", url: "./" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${imperial.variable}`}>
      <body>
        <Navbar />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer />
      </body>
    </html>
  );
}
