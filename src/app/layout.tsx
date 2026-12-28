import type { Metadata } from "next";
import { Cormorant_Garamond, Imperial_Script } from "next/font/google";
import "../styles/main.scss";
import SmoothScroll from "../components/SmoothScroll";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";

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
  title: "SOFICRAFT - Bijoux Fantasy Artisanaux",
  description:
    "Découvrez nos créations uniques de bijoux fantasy artisanaux. Pièces originales inspirées de la nature et du merveilleux.",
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
