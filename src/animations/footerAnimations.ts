"use client";

import { createMotionSafeContext } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";

/**
 * Initializes scroll-triggered editorial reveal choreography for the Footer chapter.
 * Uses createMotionSafeContext so prefers-reduced-motion users immediately see
 * static final states and all ScrollTriggers revert cleanly on unmount.
 */
export function initFooterAnimations(footerEl: HTMLElement | null): () => void {
  return createMotionSafeContext(
    footerEl,
    ({ gsap, prefersReducedMotion }) => {
      if (!footerEl) {
        return;
      }

      const topMeta = footerEl.querySelectorAll<HTMLElement>("[data-footer-meta]");
      const headlineWords = footerEl.querySelectorAll<HTMLElement>(
        "[data-footer-word]",
      );
      const copyBlock = footerEl.querySelector<HTMLElement>("[data-footer-copy]");
      const ctaBlock = footerEl.querySelector<HTMLElement>("[data-footer-cta]");
      const bottomRule = footerEl.querySelector<HTMLElement>("[data-footer-rule]");
      const bottomItems = footerEl.querySelectorAll<HTMLElement>(
        "[data-footer-bottom]",
      );

      if (prefersReducedMotion) {
        gsap.set(
          [
            ...topMeta,
            ...headlineWords,
            copyBlock,
            ctaBlock,
            bottomRule,
            ...bottomItems,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: footerEl,
          start: "top 80%",
          once: true,
        },
      });

      if (topMeta.length > 0) {
        timeline.from(
          topMeta,
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            stagger: 0.08,
            clearProps: "transform",
          },
          0,
        );
      }

      if (headlineWords.length > 0) {
        timeline.from(
          headlineWords,
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.82,
            stagger: 0.055,
            ease: GSAP_EASES.reveal,
            clearProps: "transform",
          },
          0.1,
        );
      }

      if (copyBlock) {
        timeline.from(
          copyBlock,
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
            clearProps: "transform",
          },
          0.42,
        );
      }

      if (ctaBlock) {
        timeline.from(
          ctaBlock,
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
            clearProps: "transform",
          },
          0.52,
        );
      }

      if (bottomRule) {
        timeline.from(
          bottomRule,
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.65,
            clearProps: "transform",
          },
          0.58,
        );
      }

      if (bottomItems.length > 0) {
        timeline.from(
          bottomItems,
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            stagger: 0.06,
            clearProps: "transform",
          },
          0.66,
        );
      }
    },
  );
}
