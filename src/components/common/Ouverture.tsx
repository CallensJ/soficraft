import Image from "next/image";
import type { ReactNode } from "react";

// ============================================================
// OUVERTURE DE PAGE
// Une photo qui se fond dans le noir, et le texte à gauche.
// - "moitie" : la photo occupe la moitié droite de l'écran
// - "pleine" : la photo occupe tout l'écran
// Sert aussi de fin de page, avec un titre de niveau 2.
// ============================================================

interface OuvertureProps {
  titre: string;
  image: string;
  imageAlt: string;
  format?: "moitie" | "pleine";
  cadrage?: string; // object-position de la photo
  finDePage?: boolean;
  children: ReactNode;
}

export default function Ouverture({
  titre,
  image,
  imageAlt,
  format = "moitie",
  cadrage = "center",
  finDePage = false,
  children,
}: OuvertureProps) {
  const Titre = finDePage ? "h2" : "h1";

  return (
    <section
      className={`ouverture ouverture--${format}${finDePage ? " ouverture--fin" : ""}`}
    >
      <div className="ouverture__image">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={!finDePage}
          quality={85}
          sizes={
            format === "pleine" ? "100vw" : "(max-width: 1024px) 100vw, 55vw"
          }
          style={{ objectPosition: cadrage }}
        />
      </div>
      <div className="ouverture__contenu">
        <div className="ouverture__texte">
          <Titre className="ouverture__titre">{titre}</Titre>
          {children}
        </div>
      </div>
    </section>
  );
}
