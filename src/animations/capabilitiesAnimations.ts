"use client";

import { createMotionSafeContext } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";

/**
 * Initializes scroll-triggered editorial entrance animations for Chapter 02 (Capabilities).
 * Uses explicit fromTo() tweens with clearProps so React StrictMode remounts and
 * CSS color transitions can never trap any element at opacity: 0.
 */
export function initCapabilitiesAnimations(
  sectionEl: HTMLElement | null,
): () => void {
  return createMotionSafeContext(
    sectionEl,
    ({ gsap, prefersReducedMotion }) => {
      if (!sectionEl) {
        return;
      }

      const labelEl = sectionEl.querySelector<HTMLElement>("[data-cap-label]");
      const dividerEl = sectionEl.querySelector<HTMLElement>(
        "[data-cap-divider]",
      );
      const subtitleEl = sectionEl.querySelector<HTMLElement>(
        "[data-cap-subtitle]",
      );
      const headlineLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-cap-headline-line]",
      );
      const introEl = sectionEl.querySelector<HTMLElement>("[data-cap-intro]");
      const indexWrap = sectionEl.querySelector<HTMLElement>(
        "[data-cap-index]",
      );
      const rows = sectionEl.querySelectorAll<HTMLElement>("[data-cap-row]");
      const closingWrap = sectionEl.querySelector<HTMLElement>(
        "[data-cap-closing]",
      );
      const closingLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-cap-closing-line]",
      );

      if (prefersReducedMotion) {
        gsap.set(
          [
            labelEl,
            dividerEl,
            subtitleEl,
            ...headlineLines,
            introEl,
            ...rows,
            ...closingLines,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      // 1. Chapter Header & Editorial Headline
      const headerTimeline = gsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 85%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (labelEl) {
        headerTimeline.fromTo(
          labelEl,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          0,
        );
      }

      if (dividerEl) {
        headerTimeline.fromTo(
          dividerEl,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.72,
            clearProps: "transform",
          },
          0.08,
        );
      }

      if (subtitleEl) {
        headerTimeline.fromTo(
          subtitleEl,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          0.12,
        );
      }

      if (headlineLines.length > 0) {
        headerTimeline.fromTo(
          headlineLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.12,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.16,
        );
      }

      if (introEl) {
        headerTimeline.fromTo(
          introEl,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          0.38,
        );
      }

      // 2. Capability Index Rows Sequential Reveal
      if (indexWrap && rows.length > 0) {
        gsap.fromTo(
          rows,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: GSAP_EASES.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: indexWrap,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // 3. Closing Typographic Manifesto
      if (closingWrap && closingLines.length > 0) {
        gsap.fromTo(
          closingLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: closingWrap,
              start: "top 88%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    },
  );
}
