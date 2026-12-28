"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { prefersReducedMotion } from "../../lib/motion";

// ============================================================================
// SUCCESS PAGE COMPONENT
// ============================================================================

export default function SuccessPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const checkmarkRef = useRef<HTMLDivElement>(null);

  // ──────────────────────────────────────────────────────────────────────
  // ANIMATION - Checkmark reveal + content fade in
  // ──────────────────────────────────────────────────────────────────────

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const timeline = gsap.timeline();

    // Checkmark animation
    if (checkmarkRef.current) {
      timeline.fromTo(
        checkmarkRef.current,
        {
          scale: 0,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "back.out",
        },
        0,
      );
    }

    // Content animations
    const contentElements = containerRef.current?.querySelectorAll(
      "[data-success-content]",
    ) as NodeListOf<HTMLElement>;

    if (contentElements.length > 0) {
      timeline.fromTo(
        contentElements,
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
        0.3,
      );
    }

    // Confetti-like particle effect (optional)
    createConfetti();
  }, []);

  // ──────────────────────────────────────────────────────────────────────
  // CONFETTI EFFECT
  // ──────────────────────────────────────────────────────────────────────

  const createConfetti = () => {
    const container = containerRef.current;
    if (!container) return;

    const particleCount = 30;
    const particles: HTMLElement[] = [];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "success-page__confetti";
      particle.textContent = ["✨", "💚", "🌿", "✨"][i % 4];
      container.appendChild(particle);
      particles.push(particle);

      const xStart = Math.random() * 100 - 50;
      const duration = 2 + Math.random() * 1;
      const delay = Math.random() * 0.3;

      gsap.to(particle, {
        x: xStart * 2,
        y: window.innerHeight + 100,
        opacity: 0,
        duration: duration,
        delay: delay,
        ease: "power1.in",
      });
    }
  };

  // ──────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────

  return (
    <div className="success-page" ref={containerRef}>
      {/* CHECKMARK ICON */}
      <div className="success-page__checkmark" ref={checkmarkRef}>
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="success-page__checkmark-svg"
        >
          <circle
            cx="40"
            cy="40"
            r="38"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M32 42L36 46L48 34"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>

      {/* MAIN MESSAGE */}
      <h2 className="success-page__title" data-success-content>
        Merci d&apos;avoir essayé ce formulaire
      </h2>

      <p className="success-page__subtitle" data-success-content>
        Soficraft est un projet conceptuel : Sophie et ses bijoux sont
        imaginaires. Rien n&apos;a été envoyé, et aucune de tes informations
        n&apos;a été enregistrée.
      </p>

      {/* ACTIONS */}
      <div className="success-page__actions" data-success-content>
        <Link
          href="/"
          className="success-page__button success-page__button--primary"
        >
          ← Revenir à l&apos;accueil
        </Link>
        <Link
          href="/galerie"
          className="success-page__button success-page__button--secondary"
        >
          Découvrir la galerie →
        </Link>
      </div>
    </div>
  );
}
