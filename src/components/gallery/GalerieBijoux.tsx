"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collections } from "../../data/gallery-data";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// GALERIE : LES DIX BIJOUX
// Un univers après l'autre, chacun avec sa couleur.
// Chaque bijou est dans la pénombre et s'éclaire quand on
// arrive devant lui.
// Le premier bijou d'un univers est montré en grand, les deux
// suivants côte à côte, le quatrième en grand de l'autre côté.
// ============================================================

export default function GalerieBijoux() {
  const galerieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const galerie = galerieRef.current;
    if (!galerie) return;

    const mm = gsap.matchMedia(galerie);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const univers = gsap.utils.toArray<HTMLElement>(".univers", galerie);
      // Les couleurs sont lues avant de rendre les univers transparents
      const couleurs = univers.map((u) => getComputedStyle(u).backgroundColor);

      galerie.classList.add("galerie--fondu");
      gsap.set(galerie, { backgroundColor: couleurs[0] });

      univers.slice(1).forEach((section, i) => {
        gsap.fromTo(
          galerie,
          { backgroundColor: couleurs[i] },
          {
            backgroundColor: couleurs[i + 1],
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "top 25%",
              scrub: 0.6,
            },
          },
        );
      });

      gsap.utils
        .toArray<HTMLElement>(".bijou__ombre", galerie)
        .forEach((ombre) => {
          gsap.fromTo(
            ombre,
            { opacity: 0.62 },
            {
              opacity: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ombre,
                start: "top 85%",
                end: "top 40%",
                scrub: 0.6,
              },
            },
          );
        });

      return () => galerie.classList.remove("galerie--fondu");
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={galerieRef} className="galerie">
      {collections.map(({ id, name, tagline, creations }) => (
        <section
          key={id}
          id={id}
          className={`univers univers--${id}`}
          aria-labelledby={`${id}-titre`}
        >
          <header className="univers__entete">
            <h2 id={`${id}-titre`} className="univers__titre">
              {name}
            </h2>
            <p>{tagline}</p>
          </header>

          <div className="univers__bijoux">
            {creations.map((bijou, i) => (
              <article
                key={bijou.id}
                className={`bijou${i % 3 === 0 ? " bijou--grand" : ""}`}
              >
                <div className="bijou__photo">
                  <Image
                    src={bijou.image}
                    alt={bijou.imageAlt}
                    fill
                    quality={85}
                    sizes={
                      i % 3 === 0
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 40vw"
                    }
                  />
                  <span className="bijou__ombre" />
                </div>
                <div className="bijou__texte">
                  <h3 className="bijou__titre">{bijou.title}</h3>
                  <p>{bijou.description}</p>
                  <p className="bijou__matiere">{bijou.materials}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
