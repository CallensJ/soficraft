"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  collectionCeltique,
  collectionLunaire,
  collectionElementaire,
  type Collection,
} from "../../data/gallery-data";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// ACCUEIL 4 : TROIS UNIVERS
// Un univers par écran : un grand bijou, deux petits, et une
// couleur de fond qui glisse de l'un à l'autre.
// Les bijoux viennent des données de la galerie.
// ============================================================

interface Univers {
  collection: Collection;
  titre: string;
  texte: string;
  lien: string;
  vedette: string; // id de la création montrée en grand
  autres: string[]; // id des deux créations montrées en petit
}

const UNIVERS: Univers[] = [
  {
    collection: collectionCeltique,
    titre: "Les forêts anciennes",
    texte:
      "Des feuilles d'argent, des runes, un nœud sans début ni fin. Des bijoux que l'on porte comme une protection.",
    lien: "Voir les créations celtiques",
    vedette: "foret-ancienne",
    autres: ["runes-protectrices", "triquetra"],
  },
  {
    collection: collectionLunaire,
    titre: "La nuit",
    texte:
      "Une lune martelée, des étoiles en or blanc, un anneau pour l'heure de minuit. Pour ceux qui pensent mieux quand la maison dort.",
    lien: "Voir les créations lunaires",
    vedette: "lune-argentee",
    autres: ["etoiles-veileuses", "anneau-minuit"],
  },
  {
    collection: collectionElementaire,
    titre: "Les éléments",
    texte:
      "L'eau, la terre, le feu et l'air, des racines d'or et d'argent, deux ailes qui se déplient. Pour les périodes où tout change.",
    lien: "Voir les créations élémentaires",
    vedette: "racines-profondes",
    autres: ["quatre-elements", "ailes-liberees"],
  },
];

export default function UniversBijoux() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia(section);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const panneaux = gsap.utils.toArray<HTMLElement>(
        ".mondes__panneau",
        section,
      );
      // Les couleurs sont lues avant de rendre les panneaux transparents
      const couleurs = panneaux.map((p) => getComputedStyle(p).backgroundColor);

      section.classList.add("mondes--fondu");
      gsap.set(section, { backgroundColor: couleurs[0] });

      panneaux.slice(1).forEach((panneau, i) => {
        gsap.fromTo(
          section,
          { backgroundColor: couleurs[i] },
          {
            backgroundColor: couleurs[i + 1],
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: panneau,
              start: "top 75%",
              end: "top 25%",
              scrub: 0.6,
            },
          },
        );
      });

      return () => section.classList.remove("mondes--fondu");
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mondes"
      aria-labelledby="mondes-titre"
    >
      <h2 id="mondes-titre" className="mondes__titre">
        Trois univers
      </h2>

      {UNIVERS.map(({ collection, titre, texte, lien, vedette, autres }) => {
        const bijou = (id: string) =>
          collection.creations.find((c) => c.id === id)!;
        const grand = bijou(vedette);

        return (
          <article
            key={collection.id}
            className={`mondes__panneau mondes__panneau--${collection.id}`}
          >
            <figure className="mondes__vedette">
              <Image
                src={grand.image}
                alt={grand.imageAlt}
                fill
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <figcaption>{grand.title}</figcaption>
            </figure>

            <div className="mondes__texte">
              <h3 className="mondes__nom">{titre}</h3>
              <p>{texte}</p>

              <ul className="mondes__autres">
                {autres.map(bijou).map((b) => (
                  <li key={b.id}>
                    <div className="mondes__vignette">
                      <Image
                        src={b.image}
                        alt={b.imageAlt}
                        fill
                        quality={75}
                        sizes="(max-width: 640px) 45vw, 220px"
                      />
                    </div>
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/galerie#${collection.id}`}
                className="lien-clair"
              >
                {lien}
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
