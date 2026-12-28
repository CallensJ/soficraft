"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { BijouxType, collectionCeltique, collectionLunaire, collectionElementaire } from "../../data/gallery-data";
import CollectionSection from "./CollectionSection";
import { prefersReducedMotion } from "../../lib/motion";

gsap.registerPlugin(ScrollToPlugin);

const VALID_FILTERS: BijouxType[] = ["bagues", "colliers", "bracelets", "boucles"];

const UNIVERS = ["celtique", "lunaire", "elementaire"];

function parseFilter(value: string | null): BijouxType | null {
  if (!value) return null;
  return VALID_FILTERS.includes(value as BijouxType) ? (value as BijouxType) : null;
}

export default function GalleryClientWrapper() {
  const searchParams = useSearchParams();
  const activeFilter = parseFilter(searchParams.get("collection"));

  const univers = searchParams.get("univers");

  useEffect(() => {
    // Un type de bijou (?collection=) ou un univers entier (?univers=)
    const selector = activeFilter
      ? `[data-bijou-type="${activeFilter}"]`
      : univers && UNIVERS.includes(univers)
        ? `.collectionSection--${univers} .collectionSection__header`
        : null;
    if (!selector) return;

    // Petit délai pour laisser le DOM et les animations GSAP initiales se stabiliser
    const timer = setTimeout(() => {
      const target = document.querySelector(selector);
      if (!target) return;

      gsap.to(window, {
        scrollTo: { y: target, offsetY: 100 },
        duration: prefersReducedMotion() ? 0 : 1.2,
        ease: "power3.out",
      });
    }, 600);

    return () => clearTimeout(timer);
  }, [activeFilter, univers]);

  return (
    <div className="collectionsStack">
      <CollectionSection
        collection={collectionCeltique}
        stackIndex={0}
        totalSections={3}
        activeFilter={activeFilter}
      />
      <CollectionSection
        collection={collectionLunaire}
        layout="reversed"
        stackIndex={1}
        totalSections={3}
        activeFilter={activeFilter}
      />
      <CollectionSection
        collection={collectionElementaire}
        layout="fullwidth"
        stackIndex={2}
        totalSections={3}
        activeFilter={activeFilter}
      />
    </div>
  );
}
