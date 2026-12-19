"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import { createMotionSafeContext } from "@/animations/gsapConfig";

/**
 * Restrained one-shot entrance choreography for the redesigned minimal
 * editorial Footer ("THE NEXT CHAPTER.").
 */
export function initFooterAnimations(footerEl: HTMLElement | null): () => void {
  return createMotionSafeContext(
    footerEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!footerEl) {
        return;
      }

      const meta = footerEl.querySelectorAll<HTMLElement>("[data-footer-meta]");
      const headlineLines = footerEl.querySelectorAll<HTMLElement>(
        "[data-footer-headline-line]",
      );
      const rows = footerEl.querySelectorAll<HTMLElement>("[data-footer-row]");

      if (prefersReducedMotion) {
        ctxGsap.set([...meta, ...headlineLines, ...rows], {
          clearProps: "all",
          opacity: 1,
        });
        return;
      }

      const tl = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: footerEl,
          start: "top 86%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (meta.length > 0) {
        tl.fromTo(
          meta,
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

      if (headlineLines.length > 0) {
        tl.fromTo(
          headlineLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: GSAP_EASES.reveal,
            clearProps: "transform,opacity",
          },
          0.1,
        );
      }

      if (rows.length > 0) {
        tl.fromTo(
          rows,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          0.28,
        );
      }
    },
  );
}
