"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import { createMotionSafeContext } from "@/animations/gsapConfig";

/**
 * Extremely restrained one-shot editorial reveal for the Quote Interlude:
 * 1. Editorial label and centered italic quote fade in with slight upward drift.
 * 2. Author attribution settles shortly afterward.
 * Zero continuous animations, zero pinning, full `prefers-reduced-motion` support.
 */
export function initQuoteAnimations(sectionEl: HTMLElement | null): () => void {
  return createMotionSafeContext(
    sectionEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!sectionEl) {
        return;
      }

      const labelEl = sectionEl.querySelector<HTMLElement>("[data-quote-label]");
      const quoteEl = sectionEl.querySelector<HTMLElement>("[data-quote-text]");
      const authorEl = sectionEl.querySelector<HTMLElement>(
        "[data-quote-author]",
      );

      if (prefersReducedMotion) {
        ctxGsap.set([labelEl, quoteEl, authorEl].filter(Boolean), {
          clearProps: "all",
          opacity: 1,
        });
        return;
      }

      const tl = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (labelEl) {
        tl.fromTo(
          labelEl,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" },
          0,
        );
      }

      if (quoteEl) {
        tl.fromTo(
          quoteEl,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.72, clearProps: "transform,opacity" },
          0.1,
        );
      }

      if (authorEl) {
        tl.fromTo(
          authorEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.56, clearProps: "transform,opacity" },
          0.32,
        );
      }
    },
  );
}
