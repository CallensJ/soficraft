"use client";

import { useFormContext, Controller } from "react-hook-form";
import { FormDataCommande } from "../FormWizard";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../../../lib/motion";

// ============================================================================
// STEP 4 COORDINATES COMPONENT
// ============================================================================

export default function Step4Coordinates() {
  const {
    control,
    register,
    formState: { errors },
    watch,
  } = useFormContext<FormDataCommande>();

  const containerRef = useRef<HTMLDivElement>(null);
  const budgetValue = watch("budgetApproximatif");

  // ──────────────────────────────────────────────────────────────────────
  // ANIMATION - Content fade in on mount
  // ──────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const sections = containerRef.current?.querySelectorAll(
      "[data-coordinate-section]",
    ) as NodeListOf<HTMLElement>;

    if (sections.length > 0) {
      gsap.fromTo(
        sections,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.12,
          ease: "power2.out",
        },
      );
    }
  }, []);

  // ──────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────

  return (
    <div className="step-4-coordinates" ref={containerRef}>
      {/* HEADER */}
      <div className="step-4-coordinates__header">
        <h2 className="step-4-coordinates__title">Toi, et ton budget</h2>
        <p className="step-4-coordinates__subtitle">
          C&apos;est la dernière étape.
        </p>
      </div>

      {/* FORM FIELDS */}

      {/* FIELD 1: NOM */}
      <div className="step-4-coordinates__field" data-coordinate-section>
        <label htmlFor="nom" className="step-4-coordinates__label">
          Ton prénom
          <span className="step-4-coordinates__required">*</span>
        </label>

        <input
          id="nom"
          type="text"
          placeholder="Marie"
          className={`step-4-coordinates__input ${errors.nom ? "error" : ""}`}
          {...register("nom")}
          aria-describedby={errors.nom ? "nom-error" : undefined}
        />

        {errors.nom && (
          <span className="step-4-coordinates__error" id="nom-error">
            {errors.nom.message}
          </span>
        )}
      </div>

      {/* FIELD 2: EMAIL */}
      <div className="step-4-coordinates__field" data-coordinate-section>
        <label htmlFor="email" className="step-4-coordinates__label">
          Ton adresse email
          <span className="step-4-coordinates__required">*</span>
        </label>

        <input
          id="email"
          type="email"
          placeholder="marie@example.com"
          className={`step-4-coordinates__input ${errors.email ? "error" : ""}`}
          {...register("email")}
          aria-describedby={errors.email ? "email-error" : "email-hint"}
        />

        {!errors.email && (
          <span className="step-4-coordinates__hint" id="email-hint">
            Pour t&apos;envoyer le croquis.
          </span>
        )}

        {errors.email && (
          <span className="step-4-coordinates__error" id="email-error">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* FIELD 3: TÉLÉPHONE */}
      <div className="step-4-coordinates__field" data-coordinate-section>
        <label htmlFor="telephone" className="step-4-coordinates__label">
          Ton téléphone, si tu veux
        </label>

        <input
          id="telephone"
          type="tel"
          placeholder="06 12 34 56 78"
          className={`step-4-coordinates__input ${
            errors.telephone ? "error" : ""
          }`}
          {...register("telephone")}
          aria-describedby={
            errors.telephone ? "telephone-error" : "telephone-hint"
          }
        />

        {!errors.telephone && (
          <span className="step-4-coordinates__hint" id="telephone-hint">
            Si tu préfères en parler de vive voix.
          </span>
        )}

        {errors.telephone && (
          <span className="step-4-coordinates__error" id="telephone-error">
            {errors.telephone.message}
          </span>
        )}
      </div>

      {/* FIELD 4: BUDGET SLIDER */}
      <div className="step-4-coordinates__field" data-coordinate-section>
        <label
          htmlFor="budgetApproximatif"
          className="step-4-coordinates__label"
        >
          Ton budget, à peu près
          <span className="step-4-coordinates__required">*</span>
        </label>

        <div className="step-4-coordinates__budget-wrapper">
          <Controller
            name="budgetApproximatif"
            control={control}
            render={({ field }) => (
              <input
                id="budgetApproximatif"
                type="range"
                min="50"
                max="1000"
                step="10"
                className="step-4-coordinates__slider"
                {...field}
                onChange={(e) => field.onChange(Number(e.target.value))}
              />
            )}
          />

          <div className="step-4-coordinates__budget-display">
            <span
              className="step-4-coordinates__budget-value"
            >
              {budgetValue}&nbsp;€
            </span>
          </div>
        </div>

        <div className="step-4-coordinates__budget-guide">
          <p className="step-4-coordinates__budget-guide-title">
            Pour te repérer
          </p>
          <ul className="step-4-coordinates__budget-list">
            <li>
              <span className="step-4-coordinates__budget-range">80 à 200 €</span>
              <span className="step-4-coordinates__budget-description">
                Une bague simple
              </span>
            </li>
            <li>
              <span className="step-4-coordinates__budget-range">120 à 400 €</span>
              <span className="step-4-coordinates__budget-description">
                Un collier ou un bracelet
              </span>
            </li>
            <li>
              <span className="step-4-coordinates__budget-range">200 à 600 €</span>
              <span className="step-4-coordinates__budget-description">
                Un ensemble de plusieurs pièces
              </span>
            </li>
            <li>
              <span className="step-4-coordinates__budget-range">300 à 800 €</span>
              <span className="step-4-coordinates__budget-description">
                Une création très travaillée
              </span>
            </li>
          </ul>
        </div>

        <div className="step-4-coordinates__hint">
          C&apos;est une indication. Le prix exact arrive avec le croquis.
        </div>
      </div>

      {/* FIELD 5: RGPD CONSENT */}
      <div
        className="step-4-coordinates__field step-4-coordinates__field--consent"
        data-coordinate-section
      >
        <div className="step-4-coordinates__consent-wrapper">
          <Controller
            name="consentDonnees"
            control={control}
            render={({ field }) => (
              <label className="step-4-coordinates__consent-label">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  className="step-4-coordinates__consent-input"
                  aria-describedby={
                    errors.consentDonnees ? "consent-error" : undefined
                  }
                />
                <span className="step-4-coordinates__consent-text">
                  J&apos;ai compris que ce formulaire est une démonstration et
                  que rien ne sera envoyé.
                </span>
              </label>
            )}
          />

          {errors.consentDonnees && (
            <span className="step-4-coordinates__error" id="consent-error">
              {errors.consentDonnees.message}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
