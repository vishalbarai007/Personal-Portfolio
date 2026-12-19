"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import { createMotionSafeContext } from "@/animations/gsapConfig";

/**
 * Restrained overlapping entrance & editorial typography reveal for Module 11
 * (Contact — The Final Chapter).
 *
 * - Desktop (`>= 1024px`): Subtle scrubbed sheet rise covering the Resume
 *   chapter, followed by a line-by-line headline reveal (with subtle emphasis
 *   on the crimson middle line), supporting copy fade, and email CTA rise.
 * - Tablet & Mobile (`< 1024px`): Natural vertical scrolling with crisp reveals.
 * - `prefers-reduced-motion: reduce`: Immediately static and accessible.
 */
export function initContactAnimations(footerEl: HTMLElement | null): () => void {
  return createMotionSafeContext(
    footerEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!footerEl) {
        return;
      }

      const panelEl = footerEl.querySelector<HTMLElement>("[data-contact-panel]");
      const metaItems = footerEl.querySelectorAll<HTMLElement>(
        "[data-contact-meta]",
      );
      const metaDivider = footerEl.querySelector<HTMLElement>(
        "[data-contact-meta-divider]",
      );
      const line1 = footerEl.querySelector<HTMLElement>(
        "[data-contact-line='1']",
      );
      const line2 = footerEl.querySelector<HTMLElement>(
        "[data-contact-line='2']",
      );
      const line3 = footerEl.querySelector<HTMLElement>(
        "[data-contact-line='3']",
      );
      const copyEl = footerEl.querySelector<HTMLElement>("[data-contact-copy]");
      const ctaEl = footerEl.querySelector<HTMLElement>("[data-contact-cta]");
      const socialsEl = footerEl.querySelector<HTMLElement>(
        "[data-contact-socials]",
      );
      const signatureBar = footerEl.querySelector<HTMLElement>(
        "[data-contact-signature]",
      );

      if (prefersReducedMotion) {
        ctxGsap.set(
          [
            panelEl,
            ...metaItems,
            metaDivider,
            line1,
            line2,
            line3,
            copyEl,
            ctaEl,
            socialsEl,
            signatureBar,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      // Subtle overlapping stacked-panel rise over Resume on desktop
      if (isDesktop && panelEl) {
        ctxGsap.fromTo(
          panelEl,
          { y: 38 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footerEl,
              start: "top bottom",
              end: "top 28%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // Single restrained reveal timeline (runs once, no looping motion)
      const tl = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: footerEl,
          start: "top 78%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (metaItems.length > 0) {
        tl.fromTo(
          metaItems,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          0,
        );
      }

      if (metaDivider) {
        tl.fromTo(
          metaDivider,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.68, clearProps: "transform" },
          0.06,
        );
      }

      if (line1) {
        tl.fromTo(
          line1,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.74,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.12,
        );
      }

      // Subtle editorial emphasis on the crimson middle line
      if (line2) {
        tl.fromTo(
          line2,
          { yPercent: 110, x: -12, opacity: 0 },
          {
            yPercent: 0,
            x: 0,
            opacity: 1,
            duration: 0.82,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.22,
        );
      }

      if (line3) {
        tl.fromTo(
          line3,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.74,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.32,
        );
      }

      if (copyEl) {
        tl.fromTo(
          copyEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.52, clearProps: "transform,opacity" },
          0.44,
        );
      }

      if (ctaEl) {
        tl.fromTo(
          ctaEl,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.58, clearProps: "transform,opacity" },
          0.52,
        );
      }

      if (socialsEl) {
        tl.fromTo(
          socialsEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.48, clearProps: "transform,opacity" },
          0.6,
        );
      }

      if (signatureBar) {
        tl.fromTo(
          signatureBar,
          { opacity: 0 },
          { opacity: 1, duration: 0.52, clearProps: "opacity" },
          0.68,
        );
      }
    },
  );
}
