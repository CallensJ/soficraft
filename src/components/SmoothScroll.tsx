"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const noSubscribe = () => () => {};
gsap.ticker.lagSmoothing(0);

/**
 * Bridge component — must live INSIDE ReactLenis so useLenis
 * can access the context once the Lenis instance is ready.
 */
function ScrollTriggerSync() {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return;
    ScrollTrigger.refresh();
  }, [lenis]);

  return null;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduced = useSyncExternalStore(
    noSubscribe,
    prefersReducedMotion,
    () => false,
  );

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.5,
        smoothWheel: !reduced,
      }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
