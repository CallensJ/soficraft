"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// ACCUEIL 1 ET 2 : ACCROCHE + NAISSANCE D'UN BIJOU
// La forêt de l'accroche reste à l'écran, puis devient le
// carnet, l'établi et le bijou porté au fil du défilement.
//
// Sans JavaScript, sur mobile ou en animations réduites, les
// étapes s'empilent : une image, puis son texte.
// ============================================================

interface Etape {
  id: string;
  titre: string;
  texte: string;
  image?: { src: string; alt: string };
}

const ETAPES: Etape[] = [
  {
    id: "histoire",
    titre: "Ton histoire",
    texte:
      "Tout commence par ce que tu me racontes. Un lieu où tu revenais enfant, quelqu'un qui te manque, un livre que tu n'as jamais vraiment refermé.",
  },
  {
    id: "carnet",
    titre: "Le croquis",
    texte:
      "J'ouvre mon carnet et je cherche une forme. En un ou deux jours, tu reçois un premier croquis, et on le reprend ensemble jusqu'à ce qu'il te parle.",
    image: {
      src: "/images/Hero-background/workshop.webp",
      alt: "Un carnet de croquis ouvert sur l'établi de l'atelier",
    },
  },
  {
    id: "etabli",
    titre: "Le métal",
    texte:
      "Ensuite vient le métal. Je scie, je lime, je soude, une pièce à la fois. Il me faut une à deux semaines.",
    image: {
      src: "/images/about-profile-picture.webp",
      alt: "Sophie façonne un pendentif en argent à son établi",
    },
  },
  {
    id: "porte",
    titre: "Le bijou",
    texte:
      "Puis il arrive chez toi. Les autres verront un joli pendentif. Toi, tu sauras d'où il vient.",
    image: {
      src: "/images/gallery/necklace.webp",
      alt: "Une femme tient entre ses doigts le pendentif qu'elle porte",
    },
  },
];

export default function NaissanceBijou() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia(section);

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        section.classList.add("naissance--fixe");

        const vue = (id: string) => `.naissance__vue--${id}`;
        const photo = (id: string) => `${vue(id)} img`;

        // Le passage d'une image à l'autre se fait entre deux textes
        const passage = (id: string) =>
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section.querySelector(`[data-etape="${id}"]`),
              start: "top 90%",
              end: "top 25%",
              scrub: 0.6,
            },
          });

        // Ton histoire : la forêt s'assombrit pour laisser lire
        passage("histoire").fromTo(
          ".naissance__voile",
          { opacity: 0 },
          { opacity: 1 },
        );

        // Le croquis : l'image s'ouvre à partir du carnet
        passage("carnet")
          .fromTo(
            vue("carnet"),
            { clipPath: "circle(0% at 33% 70%)" },
            { clipPath: "circle(110% at 33% 70%)" },
          )
          .fromTo(photo("carnet"), { scale: 1.2 }, { scale: 1 }, 0);

        // Le métal : on s'approche du carnet, l'établi apparaît
        passage("etabli")
          .fromTo(vue("etabli"), { opacity: 0 }, { opacity: 1 })
          .fromTo(
            photo("carnet"),
            { scale: 1 },
            { scale: 1.2, immediateRender: false },
            0,
          )
          .fromTo(photo("etabli"), { scale: 1.12 }, { scale: 1 }, 0);

        // Le bijou : le cadre se resserre sur le pendentif
        passage("porte")
          .fromTo(
            photo("etabli"),
            { scale: 1 },
            { scale: 1.6, immediateRender: false },
          )
          .fromTo(
            vue("porte"),
            { opacity: 0 },
            { opacity: 1, duration: 0.3 },
            0.2,
          );

        return () => section.classList.remove("naissance--fixe");
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="naissance"
      aria-labelledby="accueil-titre"
    >
      {/* ---- Images : seule la forêt sert quand les étapes s'empilent ---- */}
      <div className="naissance__scene" aria-hidden="true">
        <div className="naissance__cadre">
          <div className="naissance__vue naissance__vue--foret">
            <Image
              src="/images/Hero-background/hero-forest.jpg"
              alt=""
              fill
              priority
              quality={75}
              sizes="100vw"
            />
            <span className="naissance__lumiere" />
            <span className="naissance__voile" />
          </div>
          {ETAPES.map(
            ({ id, image }) =>
              image && (
                <div key={id} className={`naissance__vue naissance__vue--${id}`}>
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    quality={85}
                    sizes={id === "porte" ? "50vw" : "100vw"}
                  />
                </div>
              ),
          )}
        </div>
      </div>

      {/* ---- Accroche ---- */}
      <div className="naissance__accroche">
        <div className="naissance__accroche-texte">
          <p className="naissance__surtitre">
            Bijoux faits main, d&apos;après ton histoire
          </p>
          <h1 id="accueil-titre" className="naissance__titre">
            Raconte-moi une histoire, j&apos;en ferai un bijou.
          </h1>
          <p className="naissance__intro">
            Je m&apos;appelle Sophie. Je dessine et je façonne des bagues, des
            colliers et des bracelets inspirés des forêts, de la nuit et des
            vieux contes, à partir de ce que tu me confies.
          </p>
          <div className="naissance__actions">
            <Link href="/commande" className="bouton-or">
              Raconter mon histoire
            </Link>
            <Link href="/galerie" className="lien-clair">
              Voir les bijoux
            </Link>
          </div>
        </div>
      </div>

      {/* ---- Étapes ---- */}
      <ol className="naissance__etapes">
        {ETAPES.map(({ id, titre, texte, image }) => (
          <li
            key={id}
            data-etape={id}
            className={`naissance__etape naissance__etape--${id}`}
          >
            {image && (
              <div className="naissance__etape-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  quality={75}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            )}
            <div className="naissance__etape-texte">
              {id === "histoire" && (
                <h2 className="naissance__question">Comment naît un bijou</h2>
              )}
              <h3 className="naissance__etape-titre">{titre}</h3>
              <p>{texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
