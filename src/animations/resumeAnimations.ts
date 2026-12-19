"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import { createMotionSafeContext } from "@/animations/gsapConfig";

/**
 * Restrained stacked-panel transition & editorial reveal for Module 10 (Resume).
 *
 * - Desktop (`>= 1024px`): Subtle scrubbed upward sheet entry over the closing
 *   Beyond Code chapter, paired with crisp one-shot headline and preview reveals.
 * - Tablet & Mobile (`< 1024px`): Natural vertical scroll reveals with zero pinning.
 * - `prefers-reduced-motion: reduce`: Immediately static and visible.
 */
export function initResumeAnimations(sectionEl: HTMLElement | null): () => void {
  return createMotionSafeContext(
    sectionEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!sectionEl) {
        return;
      }

      const panelEl = sectionEl.querySelector<HTMLElement>("[data-resume-panel]");
      const labelEl = sectionEl.querySelector<HTMLElement>("[data-resume-label]");
      const headlineLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-resume-headline-line]",
      );
      const infoItems = sectionEl.querySelectorAll<HTMLElement>(
        "[data-resume-info-item]",
      );
      const previewEl = sectionEl.querySelector<HTMLElement>(
        "[data-resume-preview]",
      );

      if (prefersReducedMotion) {
        ctxGsap.set(
          [panelEl, labelEl, ...headlineLines, ...infoItems, previewEl].filter(
            Boolean,
          ),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      // Subtle overlapping sheet rise on desktop as Resume enters over Beyond Code
      if (isDesktop && panelEl) {
        ctxGsap.fromTo(
          panelEl,
          { y: 40 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "top 28%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // Restrained editorial content entrance (runs once)
      const tl = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (labelEl) {
        tl.fromTo(
          labelEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: "transform,opacity" },
          0,
        );
      }

      if (headlineLines.length > 0) {
        tl.fromTo(
          headlineLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.76,
            stagger: 0.11,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.1,
        );
      }

      if (infoItems.length > 0) {
        tl.fromTo(
          infoItems,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.54,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          0.26,
        );
      }

      if (previewEl) {
        tl.fromTo(
          previewEl,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.2,
        );
      }
    },
  );
}
