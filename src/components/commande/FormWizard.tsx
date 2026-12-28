"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  FormProvider,
  useForm,
  useFormContext,
  type Resolver,
} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

import StepIndicator from "./StepIndicator";
import SuccessPage from "./SuccessPage";
import Step1Thematic from "./steps/Step1Thematic";
import Step2Materials from "./steps/Step2Materials";
import Step3Inspirations from "./steps/Step3Inspirations";
import Step4Coordinates from "./steps/Step4Coordinates";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollToPlugin);

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface FormDataCommande {
  // Step 1
  thematique: "elfique" | "feerique" | "dragon" | "autre";

  // Step 2
  materiaux: string[]; // ['argent', 'cuivre', 'pierres', 'bois', 'autre']

  // Step 3
  images: (File | string)[];
  description: string;

  // Step 4
  nom: string;
  email: string;
  telephone?: string;
  budgetApproximatif: number;
  consentDonnees: boolean;
}

// ============================================================================
// VALIDATION SCHEMA - YUP
// ============================================================================

const validationSchema = yup.object().shape({
  thematique: yup
    .string()
    .oneOf(
      ["elfique", "feerique", "dragon", "autre"],
      "Choisis une des quatre réponses",
    )
    .required("Choisis une réponse pour continuer"),

  materiaux: yup
    .array()
    .of(yup.string())
    .min(1, "Choisis au moins une matière")
    .required("Choisis au moins une matière"),

  images: yup.array().of(yup.mixed()),

  description: yup
    .string()
    .max(500, "Ton texte dépasse 500 caractères")
    .test(
      "images-or-description",
      "Ajoute une image ou écris quelques mots pour continuer",
      function (value) {
        const { images } = this.parent;
        return (
          (images && images.length > 0) || (value && value.trim().length > 0)
        );
      },
    ),

  nom: yup
    .string()
    .required("Il me manque ton prénom")
    .min(2, "Ton prénom doit contenir au moins 2 caractères"),

  email: yup
    .string()
    .email("Cette adresse ne semble pas complète")
    .required("Il me manque ton adresse email"),

  telephone: yup
    .string()
    .optional()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?([-\s.]?[0-9]{1,4}){2,6}$/, {
      message: "Ce numéro ne semble pas complet",
      excludeEmptyString: true,
    }),

  budgetApproximatif: yup
    .number()
    .required("Choisis un budget")
    .min(50, "Le budget minimum est de 50 €")
    .max(1000, "Le budget maximum est de 1 000 €"),

  consentDonnees: yup
    .boolean()
    .oneOf(
      [true],
      "Coche cette case pour continuer",
    ),
});

// ============================================================================
// THÈME CHOISI SUR L'ACCUEIL (/commande?theme=elfique)
// ============================================================================

const THEMES: FormDataCommande["thematique"][] = [
  "elfique",
  "feerique",
  "dragon",
  "autre",
];

function ThemeChoisi() {
  const { setValue } = useFormContext<FormDataCommande>();
  const demande = useSearchParams().get("theme");

  useEffect(() => {
    const theme = THEMES.find((t) => t === demande);
    if (theme) setValue("thematique", theme);
  }, [demande, setValue]);

  return null;
}

// ============================================================================
// FORM WIZARD COMPONENT
// ============================================================================

export default function FormWizard() {
  // ──────────────────────────────────────────────────────────────────────
  // STATE
  // ──────────────────────────────────────────────────────────────────────

  const [currentStep, setCurrentStep] = useState(1);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // ──────────────────────────────────────────────────────────────────────
  // REACT HOOK FORM SETUP
  // ──────────────────────────────────────────────────────────────────────

  const methods = useForm<FormDataCommande>({
    resolver: yupResolver(
      validationSchema,
    ) as unknown as Resolver<FormDataCommande>,
    mode: "onBlur",
    defaultValues: {
      thematique: undefined,
      materiaux: [],
      images: [],
      description: "",
      nom: "",
      email: "",
      telephone: "",
      budgetApproximatif: 250,
      consentDonnees: false,
    },
  });

  const { handleSubmit, trigger } = methods;

  // ──────────────────────────────────────────────────────────────────────
  // STEP VALIDATION - Valide seulement les champs de l'étape actuelle
  // ──────────────────────────────────────────────────────────────────────

  const validateStep = async (step: number): Promise<boolean> => {
    switch (step) {
      case 1:
        return await trigger("thematique");
      case 2:
        return await trigger("materiaux");
      case 3:
        return await trigger(["images", "description"]);
      case 4:
        return await trigger([
          "nom",
          "email",
          "telephone",
          "budgetApproximatif",
          "consentDonnees",
        ]);
      default:
        return false;
    }
  };

  // ──────────────────────────────────────────────────────────────────────
  // NAVIGATION HANDLERS
  // ──────────────────────────────────────────────────────────────────────

  const handleNextStep = async () => {
    const isStepValid = await validateStep(currentStep);
    if (isStepValid) {
      animateStepTransition(currentStep, currentStep + 1);
      setCurrentStep(currentStep + 1);
      scrollToTop();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      animateStepTransition(currentStep, currentStep - 1);
      setCurrentStep(currentStep - 1);
      scrollToTop();
    }
  };

  // ──────────────────────────────────────────────────────────────────────
  // FORM SUBMISSION
  // ──────────────────────────────────────────────────────────────────────

  // Démonstration : rien n'est envoyé ni conservé.
  const onSubmit = () => {
    setSubmitSuccess(true);
    setTimeout(scrollToTop, 100);
  };

  // ──────────────────────────────────────────────────────────────────────
  // GSAP ANIMATIONS
  // ──────────────────────────────────────────────────────────────────────

  const animateStepTransition = (fromStep: number, toStep: number) => {
    if (prefersReducedMotion()) return;

    const direction = toStep > fromStep ? 1 : -1;
    const formElement = document.querySelector("[data-form-step]");

    if (formElement) {
      gsap.fromTo(
        formElement,
        {
          opacity: 1,
          x: direction * 50,
        },
        {
          opacity: 0,
          x: direction * -50,
          duration: 0.3,
          ease: "power2.inOut",
        },
      );

      setTimeout(() => {
        gsap.fromTo(
          formElement,
          {
            opacity: 0,
            x: direction * -50,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.3,
            ease: "power2.inOut",
          },
        );
      }, 300);
    }
  };

  const scrollToTop = () => {
    const formContainer = document.querySelector("[data-form-wizard]");
    if (formContainer) {
      gsap.to(window, {
        scrollTo: {
          y: formContainer,
          offsetY: 100,
        },
        duration: prefersReducedMotion() ? 0 : 0.5,
        ease: "power2.inOut",
      });
    }
  };

  // ──────────────────────────────────────────────────────────────────────
  // RENDER SUCCESS PAGE
  // ──────────────────────────────────────────────────────────────────────

  if (submitSuccess) {
    return (
      <div data-form-wizard>
        <SuccessPage />
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────────────
  // RENDER FORM WIZARD
  // ──────────────────────────────────────────────────────────────────────

  return (
    <div id="commande-form" className="form-wizard" data-form-wizard>
      {/* PROGRESS INDICATOR */}
      <StepIndicator currentStep={currentStep} totalSteps={4} />

      <p className="form-wizard__demo">
        Ce formulaire est une démonstration : Soficraft est un projet
        conceptuel, et rien ne sera envoyé.
      </p>

      {/* FORM CONTAINER */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="form-wizard__form"
        noValidate
      >
        <div className="form-wizard__steps" data-form-step>
          <FormProvider {...methods}>
            {/* useSearchParams() nécessite Suspense */}
            <Suspense fallback={null}>
              <ThemeChoisi />
            </Suspense>

            {/* STEP 1: THÉMATIQUE */}
            {currentStep === 1 && <Step1Thematic />}

            {/* STEP 2: MATÉRIAUX */}
            {currentStep === 2 && <Step2Materials />}

            {/* STEP 3: INSPIRATIONS */}
            {currentStep === 3 && <Step3Inspirations />}

            {/* STEP 4: COORDONNÉES & BUDGET */}
            {currentStep === 4 && <Step4Coordinates />}
          </FormProvider>
        </div>

        {/* NAVIGATION BUTTONS */}
        <div className="form-wizard__nav">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handlePrevStep}
              className="form-wizard__button form-wizard__button--prev"
              aria-label="Étape précédente"
            >
              Retour
            </button>
          )}

          {currentStep < 4 && (
            <button
              type="button"
              onClick={handleNextStep}
              className="form-wizard__button form-wizard__button--next"
              aria-label="Étape suivante"
            >
              Continuer
            </button>
          )}

          {currentStep === 4 && (
            <button
              type="submit"
              className="form-wizard__button form-wizard__button--submit"
            >
              Terminer la démonstration
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
