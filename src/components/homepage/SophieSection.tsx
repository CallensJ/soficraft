"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// ACCUEIL 3 : SOPHIE
// Deux portraits : le jour à l'hôpital, le soir à l'établi.
// Au défilement, le premier s'éteint quand le second s'allume.
// ============================================================

export default function SophieSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia(section);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".sophie__portraits",
            start: "top 45%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        })
        .fromTo(".sophie__ombre--jour", { opacity: 0 }, { opacity: 0.62 })
        .fromTo(".sophie__ombre--soir", { opacity: 0.72 }, { opacity: 0 }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="sophie"
      aria-labelledby="sophie-titre"
    >
      <div className="sophie__contenu">
        <div className="sophie__portraits">
          <div className="sophie__portrait">
            <Image
              src="/images/about/me-nurse.png"
              alt="Sophie en tenue d'infirmière dans un couloir d'hôpital"
              fill
              quality={85}
              sizes="(max-width: 1024px) 50vw, 32vw"
            />
            <span className="sophie__ombre sophie__ombre--jour" />
          </div>
          <div className="sophie__portrait sophie__portrait--soir">
            <Image
              src="/images/about/me-working.png"
              alt="Sophie penchée sur un bijou à son établi"
              fill
              quality={85}
              sizes="(max-width: 1024px) 50vw, 32vw"
            />
            <span className="sophie__ombre sophie__ombre--soir" />
          </div>
        </div>

        <div className="sophie__texte">
          <h2 id="sophie-titre" className="sophie__titre">
            Le jour je soigne, le soir je façonne
          </h2>
          <p>
            Mon père était joaillier. J&apos;ai grandi sur un tabouret, dans son
            atelier, à dessiner des elfes et des dragons pendant qu&apos;il
            travaillait. Aujourd&apos;hui je suis infirmière, et quand je rentre
            de l&apos;hôpital, je rallume la lampe de l&apos;établi.
          </p>
          <p>
            Je fais peu de bijoux, parce que chacun me prend plusieurs soirées.
            C&apos;est aussi pour cela que je me souviens de tous.
          </p>
          <Link href="/a-propos" className="sophie__lien">
            Lire mon histoire
          </Link>
        </div>
      </div>
    </section>
  );
}
