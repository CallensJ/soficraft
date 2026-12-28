"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { prefersReducedMotion } from "../../lib/motion";

// ============================================================================
// TYPES
// ============================================================================

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Combien coûte un bijou ?",
    answer: `Une bague simple coûte entre 80 et 200 €, un collier ou un bracelet entre 120 et 400 €, un ensemble de plusieurs pièces entre 200 et 600 €. Une création très travaillée va de 300 à 800 €, parfois un peu plus.

Tu connais le prix exact au moment du croquis, et il ne change plus ensuite.`,
  },
  {
    id: "faq-2",
    question: "Quand est-ce que je paie ?",
    answer: `Une fois le croquis validé, jamais avant. Tu règles par virement ou par PayPal, puis je commence à travailler le métal.`,
  },
  {
    id: "faq-3",
    question: "Combien de temps faut-il ?",
    answer: `Un à deux jours pour le croquis, une à deux semaines pour le métal, puis deux à cinq jours de livraison. En général, tu reçois ton bijou entre dix jours et trois semaines après ta commande.

Une pièce très complexe peut me demander trois à quatre semaines de travail. Je te le dis dès le croquis.`,
  },
  {
    id: "faq-4",
    question: "Et si le bijou ne me plaît pas ?",
    answer: `C'est pour cela que l'on passe par le croquis. On le reprend ensemble, sans supplément, jusqu'à ce qu'il te parle.

Si le bijou terminé s'éloigne de ce que tu avais validé, dis-le-moi. Je le retouche, ou on cherche une solution ensemble.`,
  },
  {
    id: "faq-5",
    question: "Peut-on modifier un bijou terminé ?",
    answer: `Une petite retouche, oui : une taille, une attache, une chaîne plus longue.

Refaire une partie entière revient presque à recommencer. Dans ce cas, je te donne d'abord un prix et un délai, et c'est toi qui décides.`,
  },
  {
    id: "faq-6",
    question: "Où livres-tu ?",
    answer: `Partout. La livraison est offerte en France métropolitaine. Ailleurs, les frais dépendent du pays, et je te les donne avec le prix.

Chaque colis est suivi et assuré.`,
  },
  {
    id: "faq-7",
    question: "Est-ce que chaque bijou est unique ?",
    answer: `Oui. Je travaille à la main, sans moule. Même si tu choisis un bijou de la galerie, le tien portera ses propres traces d'outil.`,
  },
  {
    id: "faq-8",
    question: "Et si je n'ai pas d'idée précise ?",
    answer: `Choisis « Je ne sais pas encore » et donne-moi trois mots, une couleur ou une saison. Je partirai de là.

Tu peux aussi te promener dans la galerie et me dire quel bijou tu as regardé le plus longtemps.`,
  },
];

// ============================================================================
// FAQ COMPONENT
// ============================================================================

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // ──────────────────────────────────────────────────────────────────────
  // ANIMATION - Accordion items on mount
  // ──────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const items = containerRef.current?.querySelectorAll(
      "[data-faq-item]",
    ) as NodeListOf<HTMLElement>;

    if (items.length > 0) {
      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: "power2.out",
        },
      );
    }
  }, []);

  // ──────────────────────────────────────────────────────────────────────
  // ACCORDION TOGGLE & HEIGHT ANIMATION
  // ──────────────────────────────────────────────────────────────────────

  const toggleItem = (id: string) => {
    const contentRef = contentRefs.current[id];
    const duration = prefersReducedMotion() ? 0 : 0.3;

    if (expandedId === id) {
      // Close
      if (contentRef) {
        gsap.to(contentRef, {
          height: 0,
          opacity: 0,
          duration,
          ease: "power2.inOut",
          paddingTop: 0,
          paddingBottom: 0,
        });
      }
      setExpandedId(null);
    } else {
      // Open previous if exists
      if (expandedId) {
        const prevContentRef = contentRefs.current[expandedId];
        if (prevContentRef) {
          gsap.to(prevContentRef, {
            height: 0,
            opacity: 0,
            duration,
            ease: "power2.inOut",
            paddingTop: 0,
            paddingBottom: 0,
          });
        }
      }

      // Open new
      if (contentRef) {
        gsap.fromTo(
          contentRef,
          {
            height: 0,
            opacity: 0,
            paddingTop: 0,
            paddingBottom: 0,
          },
          {
            height: "auto",
            opacity: 1,
            paddingTop: 20,
            paddingBottom: 20,
            duration,
            ease: "power2.inOut",
          },
        );
      }

      setExpandedId(id);
    }
  };

  // ──────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────

  return (
    <section className="faq" ref={containerRef}>
      {/* HEADER */}
      <div className="faq__header">
        <h2 className="faq__title">Les questions que l&apos;on me pose</h2>
      </div>

      {/* ACCORDION */}
      <div className="faq__accordion">
        {FAQ_ITEMS.map((item) => {
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className={`faq__item ${isExpanded ? "expanded" : ""}`}
              data-faq-item
            >
              {/* QUESTION BUTTON */}
              <button
                onClick={() => toggleItem(item.id)}
                className="faq__question"
                aria-expanded={isExpanded}
                aria-controls={`${item.id}-content`}
              >
                <span className="faq__question-text">{item.question}</span>
                <span className="faq__question-icon">
                  {isExpanded ? "−" : "+"}
                </span>
              </button>

              {/* ANSWER CONTENT */}
              <div
                ref={(el) => {
                  if (el) contentRefs.current[item.id] = el;
                }}
                id={`${item.id}-content`}
                className="faq__answer"
                style={{
                  height: isExpanded ? "auto" : 0,
                  opacity: isExpanded ? 1 : 0,
                  overflow: "hidden",
                }}
              >
                <div className="faq__answer-content">
                  {item.answer.split("\n\n").map((paragraph) => (
                    <p key={paragraph} className="faq__answer-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER CTA */}
      <div className="faq__footer">
        <p className="faq__footer-text">Il te reste une question ?</p>
        <Link href="/contact" className="faq__footer-button">
          M&apos;écrire
        </Link>
      </div>
    </section>
  );
}
