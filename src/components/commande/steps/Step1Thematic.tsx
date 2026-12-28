"use client";

import { useFormContext, Controller } from "react-hook-form";
import { FormDataCommande } from "../FormWizard";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { prefersReducedMotion } from "../../../lib/motion";

// ============================================================================
// TYPES
// ============================================================================

interface ThematicOption {
  value: "elfique" | "feerique" | "dragon" | "autre";
  label: string;
  description: string;
  image: string;
}

// ============================================================================
// CONSTANTS
// ============================================================================

const THEMATIC_OPTIONS: ThematicOption[] = [
  {
    value: "elfique",
    label: "Une forêt",
    description: "Elfique : des feuilles, des branches, des runes.",
    image: "/images/gallery/forest-necklace.webp",
  },
  {
    value: "dragon",
    label: "Une créature",
    description: "Dragon : des écailles, du relief, du métal noirci.",
    image: "/images/gallery/racines-profondes.png",
  },
  {
    value: "feerique",
    label: "Un rêve",
    description: "Féerique : des ailes, des étoiles, des lignes très fines.",
    image: "/images/gallery/ailes-liberees.png",
  },
  {
    value: "autre",
    label: "Je ne sais pas encore",
    description: "On cherchera ensemble à partir de ce que tu me racontes.",
    image: "/images/Hero-background/workshop.webp",
  },
];

// ============================================================================
// STEP 1 THEMATIC COMPONENT
// ============================================================================

export default function Step1Thematic() {
  const {
    control,
    formState: { errors },
  } = useFormContext<FormDataCommande>();
  const containerRef = useRef<HTMLDivElement>(null);

  // ──────────────────────────────────────────────────────────────────────
  // ANIMATION - Stagger options in on mount
  // ──────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const options = containerRef.current?.querySelectorAll(
      "[data-thematic-option]",
    ) as NodeListOf<HTMLElement>;

    if (options.length > 0) {
      gsap.fromTo(
        options,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out",
        },
      );
    }
  }, []);

  // ──────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────

  return (
    <div className="step-1-thematic" ref={containerRef}>
      {/* HEADER */}
      <div className="step-1-thematic__header">
        <h2 className="step-1-thematic__title">Ton histoire commence par…</h2>
        <p className="step-1-thematic__subtitle">
          Choisis ce qui s&apos;en approche le plus. Tu pourras revenir en
          arrière si tu changes d&apos;avis.
        </p>
      </div>

      {/* ERROR MESSAGE */}
      {errors.thematique && (
        <div className="step-1-thematic__error" role="alert">
          <span className="step-1-thematic__error-text">
            {errors.thematique.message}
          </span>
        </div>
      )}

      {/* RADIO OPTIONS */}
      <fieldset className="step-1-thematic__fieldset">
        <legend className="sr-only">Sélectionner une thématique</legend>

        <Controller
          name="thematique"
          control={control}
          render={({ field }) => (
            <div className="step-1-thematic__options">
              {THEMATIC_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`step-1-thematic__option ${
                    field.value === option.value ? "selected" : ""
                  }`}
                  data-thematic-option
                >
                  <input
                    type="radio"
                    name="thematique"
                    value={option.value}
                    checked={field.value === option.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={field.onBlur}
                    className="step-1-thematic__input"
                    aria-describedby={`thematic-${option.value}-desc`}
                  />

                  <div className="step-1-thematic__option-image">
                    <Image
                      src={option.image}
                      alt=""
                      fill
                      quality={75}
                      sizes="(max-width: 768px) 100vw, 430px"
                    />
                  </div>

                  <div className="step-1-thematic__option-content">
                    <div className="step-1-thematic__option-header">
                      <span className="step-1-thematic__radio-custom"></span>
                      <span className="step-1-thematic__option-label">
                        {option.label}
                      </span>
                    </div>
                    <p
                      className="step-1-thematic__option-description"
                      id={`thematic-${option.value}-desc`}
                    >
                      {option.description}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        />
      </fieldset>
    </div>
  );
}
