"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isGsapRegistered = false;

/**
 * Registers GSAP plugins once on the client.
 * Safe to call repeatedly across mounted interactive chapters.
 */
export function registerGsapPlugins(): typeof gsap {
  if (typeof window !== "undefined" && !isGsapRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      ease: "power3.out",
      duration: 0.8,
    });
    isGsapRegistered = true;
  }

  return gsap;
}

/**
 * Creates a scoped GSAP matchMedia context that automatically respects
 * `prefers-reduced-motion` and reverts all animations and ScrollTriggers
 * when the returned cleanup function is invoked on unmount.
 */
export function createMotionSafeContext(
  scope: HTMLElement | null,
  setup: (context: {
    gsap: typeof gsap;
    ScrollTrigger: typeof ScrollTrigger;
    prefersReducedMotion: boolean;
  }) => void,
): () => void {
  if (typeof window === "undefined" || !scope) {
    return () => {};
  }

  registerGsapPlugins();

  const mm = gsap.matchMedia(scope);

  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      allowMotion: "(prefers-reduced-motion: no-preference)",
    },
    (context) => {
      const prefersReducedMotion = Boolean(context.conditions?.reduceMotion);
      setup({ gsap, ScrollTrigger, prefersReducedMotion });
    },
  );

  return () => {
    mm.revert();
  };
}

export { gsap, ScrollTrigger };
