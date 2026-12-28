"use client";

import { useFormContext, Controller } from "react-hook-form";
import { FormDataCommande } from "../FormWizard";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../../../lib/motion";

// ============================================================================
// TYPES
// ============================================================================

interface ApercuProps {
  fichier: File;
  onRetirer: () => void;
}

const TAILLE_MAX = 5 * 1024 * 1024; // 5 Mo
const FORMATS = ["image/jpeg", "image/png", "image/webp"];

// ============================================================================
// APERÇU D'UNE IMAGE AJOUTÉE
// ============================================================================

function Apercu({ fichier, onRetirer }: ApercuProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  // Le fichier reste sur l'appareil : le navigateur lui donne une adresse
  // temporaire, libérée quand l'aperçu disparaît.
  useEffect(() => {
    const adresse = URL.createObjectURL(fichier);
    if (imageRef.current) imageRef.current.src = adresse;
    return () => URL.revokeObjectURL(adresse);
  }, [fichier]);

  return (
    <div className="step-3-inspirations__preview-item">
      {/* next/image n'apporte rien à un fichier local du visiteur */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        alt={fichier.name}
        className="step-3-inspirations__preview-image"
      />
      <button
        type="button"
        onClick={onRetirer}
        className="step-3-inspirations__preview-remove"
        aria-label={`Retirer ${fichier.name}`}
      >
        ✕
      </button>
    </div>
  );
}

// ============================================================================
// STEP 3 INSPIRATIONS COMPONENT
// ============================================================================

export default function Step3Inspirations() {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useFormContext<FormDataCommande>();
  const containerRef = useRef<HTMLDivElement>(null);
  const [refus, setRefus] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const images = (watch("images") ?? []).filter(
    (image): image is File => image instanceof File,
  );
  const description = watch("description");
  const descriptionLength = description?.length || 0;

  // ──────────────────────────────────────────────────────────────────────
  // ANIMATION - Content fade in on mount
  // ──────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const sections = containerRef.current?.querySelectorAll(
      "[data-inspiration-section]",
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
          stagger: 0.15,
          ease: "power2.out",
        },
      );
    }
  }, []);

  // ──────────────────────────────────────────────────────────────────────
  // FILE HANDLING - Upload & Preview
  // ──────────────────────────────────────────────────────────────────────

  const handleFiles = (files: FileList) => {
    const choisis = Array.from(files);
    const valides = choisis.filter(
      (f) => FORMATS.includes(f.type) && f.size <= TAILLE_MAX,
    );
    const refuses = choisis.filter((f) => !valides.includes(f));

    setRefus(
      refuses.length > 0
        ? `Je ne peux pas prendre ${refuses.map((f) => f.name).join(", ")} : il me faut du JPG, PNG ou WebP, de 5 Mo maximum.`
        : "",
    );
    if (valides.length > 0) {
      setValue("images", [...images, ...valides], { shouldValidate: true });
      clearErrors("description");
    }
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
      e.target.value = ""; // Permet de reprendre la même image après l'avoir retirée
    }
  };

  const removeImage = (retiree: File) => {
    setValue(
      "images",
      images.filter((image) => image !== retiree),
    );
  };

  // ──────────────────────────────────────────────────────────────────────
  // VALIDATION - At least one image OR description
  // ──────────────────────────────────────────────────────────────────────

  const hasError = !!errors.description;
  const hasContent =
    images.length > 0 || (description && description.trim().length > 0);

  // ──────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────

  return (
    <div className="step-3-inspirations" ref={containerRef}>
      {/* HEADER */}
      <div className="step-3-inspirations__header" data-inspiration-section>
        <h2 className="step-3-inspirations__title">
          Raconte-moi
        </h2>
        <p className="step-3-inspirations__subtitle">
          Ajoute des images, écris quelques lignes, ou les deux. Il me faut au
          moins l&apos;un des deux pour commencer.
        </p>
      </div>

      {/* ERROR MESSAGE */}
      {hasError && (
        <div className="step-3-inspirations__error" role="alert">
          <span className="step-3-inspirations__error-text">
            {errors.description?.message}
          </span>
        </div>
      )}

      {/* SECTION 1: IMAGE UPLOAD */}
      <section
        className="step-3-inspirations__section"
        data-inspiration-section
      >
        <h3 className="step-3-inspirations__section-title">
          Avec des images
        </h3>

        {/* UPLOAD ZONE */}
        <div
          className={`step-3-inspirations__upload-zone ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileInputChange}
            className="step-3-inspirations__file-input"
            aria-label="Ajouter des images"
          />

          <div className="step-3-inspirations__upload-content">
            <p className="step-3-inspirations__upload-text">
              Glisse tes images ici, ou clique pour les choisir
            </p>
            <p className="step-3-inspirations__upload-hint">
              JPG, PNG ou WebP, 5 Mo maximum par image
            </p>
          </div>
        </div>

        {/* IMAGE PREVIEWS */}
        {images.length > 0 && (
          <div className="step-3-inspirations__previews">
            {images.map((image, i) => (
              <Apercu
                key={`${image.name}-${image.lastModified}-${i}`}
                fichier={image}
                onRetirer={() => removeImage(image)}
              />
            ))}
          </div>
        )}

        {refus && (
          <p className="step-3-inspirations__refus" role="alert">
            {refus}
          </p>
        )}

        {/* HINT */}
        <div className="step-3-inspirations__subsection-hint">
          <span className="step-3-inspirations__hint-text">
            Un dessin, une photo de vacances, une page de livre : tout peut
            servir.
          </span>
        </div>
      </section>

      {/* SECTION 2: DESCRIPTION */}
      <section
        className="step-3-inspirations__section"
        data-inspiration-section
      >
        <h3 className="step-3-inspirations__section-title">
          Avec des mots
        </h3>

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <div className="step-3-inspirations__textarea-wrapper">
              <textarea
                {...field}
                placeholder="Par exemple : la maison de ma grand-mère était au bord d'une forêt de hêtres. J'aimerais une bague fine, avec une seule feuille."
                maxLength={500}
                className="step-3-inspirations__textarea"
                aria-describedby="description-hint description-count"
              />

              {/* CHARACTER COUNT */}
              <div className="step-3-inspirations__textarea-footer">
                <span
                  className="step-3-inspirations__character-count"
                  id="description-count"
                >
                  {descriptionLength}/500
                </span>
              </div>
            </div>
          )}
        />

        {/* HINT */}
        <div className="step-3-inspirations__subsection-hint">
          <span
            className="step-3-inspirations__hint-text"
            id="description-hint"
          >
            Un lieu, une odeur, une personne : les petits détails m&apos;aident
            plus que les grandes idées.
          </span>
        </div>
      </section>

      {/* VALIDATION INDICATOR */}
      {!hasError && hasContent && (
        <div className="step-3-inspirations__success">
          <span className="step-3-inspirations__success-icon">✓</span>
          <span className="step-3-inspirations__success-text">
            C&apos;est noté, tu peux continuer.
          </span>
        </div>
      )}
    </div>
  );
}
