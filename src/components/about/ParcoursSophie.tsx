"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// À PROPOS : LE PARCOURS DE SOPHIE
// Trois chapitres. Sur ordinateur, la photo reste en place et
// change avec le texte, et la lumière de la page aussi : chaude
// à l'établi, froide à l'hôpital.
// Sur mobile ou sans animation : chaque photo au-dessus de son
// chapitre.
// ============================================================

interface Chapitre {
  id: string;
  titre: string;
  image: string;
  imageAlt: string;
  textes: string[];
}

const CHAPITRES: Chapitre[] = [
  {
    id: "etabli",
    titre: "L'établi de mon père",
    image: "/images/about/me-child.png",
    imageAlt:
      "Sophie enfant, assise sur un tabouret, regarde les mains de son père travailler un bijou",
    textes: [
      "Mon père était joaillier. Après l'école, je m'asseyais sur un tabouret en bois, dans son atelier, et je regardais ses mains. Un morceau de métal brut devenait une feuille, une aile, une tête de dragon, et je ne voyais jamais à quel moment.",
      "Je dessinais à côté de lui. J'ai rempli des carnets entiers d'elfes, de runes et de bêtes à écailles. Il ne m'a jamais dit que c'étaient des histoires d'enfant. Il me demandait comment on pourrait les fabriquer.",
    ],
  },
  {
    id: "hopital",
    titre: "L'hôpital",
    image: "/images/about/me-nurse.png",
    imageAlt: "Sophie en tenue d'infirmière dans un couloir d'hôpital",
    textes: [
      "Je suis devenue infirmière. J'aime ce métier, et il prend beaucoup de place : les gardes de nuit, les couloirs trop éclairés, les gens que l'on croise le pire jour de leur vie.",
      "Les premières années, je rentrais et je ne faisais plus rien d'autre. Puis un soir, j'ai rallumé la lampe de l'établi. J'y suis restée jusqu'à minuit, pour une petite feuille en argent un peu de travers. Je ne m'étais pas sentie aussi calme depuis longtemps.",
    ],
  },
  {
    id: "soficraft",
    titre: "Les premiers bijoux",
    image: "/images/about/me-working.png",
    imageAlt: "Sophie penchée sur un bijou à son établi",
    textes: [
      "J'ai d'abord travaillé pour mes proches. Une bague pour une amie qui aime les contes, un bracelet à trois runes pour une collègue qui traversait une mauvaise période. Elles m'avaient raconté quelque chose, et je l'avais dessiné.",
      "J'ai montré ces pièces à mon père. Il les a regardées longtemps, sans rien dire, puis il m'a demandé quel nom je comptais leur donner. Soficraft a commencé ce jour-là.",
    ],
  },
];

export default function ParcoursSophie() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia(section);

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        section.classList.add("parcours--fixe");

        const chapitres = gsap.utils.toArray<HTMLElement>(
          ".parcours__chapitre",
          section,
        );
        const photos = gsap.utils.toArray<HTMLElement>(
          ".parcours__vue",
          section,
        );
        const lumieres = ["#2b1f15", "#17222c", "#2b1f15"];
        gsap.set(section, { backgroundColor: lumieres[0] });

        chapitres.slice(1).forEach((chapitre, i) => {
          gsap
            .timeline({
              defaults: { ease: "none", immediateRender: false },
              scrollTrigger: {
                trigger: chapitre,
                start: "top 70%",
                end: "top 20%",
                scrub: 0.6,
              },
            })
            .fromTo(
              section,
              { backgroundColor: lumieres[i] },
              { backgroundColor: lumieres[i + 1] },
            )
            .fromTo(
              photos[i + 1],
              { opacity: 0 },
              { opacity: 1, immediateRender: true },
              0,
            )
            .fromTo(
              photos[i + 1].querySelector("img"),
              { scale: 1.12 },
              { scale: 1, immediateRender: true },
              0,
            );
        });

        return () => section.classList.remove("parcours--fixe");
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="parcours"
      aria-label="Le parcours de Sophie"
    >
      <div className="parcours__contenu">
        <div className="parcours__chapitres">
          {CHAPITRES.map(({ id, titre, image, imageAlt, textes }) => (
            <article key={id} className="parcours__chapitre">
              <div className="parcours__photo">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="parcours__texte">
                <h2 className="parcours__titre">{titre}</h2>
                {textes.map((texte) => (
                  <p key={texte}>{texte}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Photo fixe, ordinateur seulement : les descriptions sont
            portées par les textes à côté */}
        <div className="parcours__cadre" aria-hidden="true">
          <div className="parcours__vues">
            {CHAPITRES.map(({ id, image }) => (
              <div key={id} className="parcours__vue">
                <Image src={image} alt="" fill quality={85} sizes="40vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
