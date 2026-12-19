"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import { registerGsapPlugins } from "@/animations/gsapConfig";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hybrid GSAP + ScrollTrigger controller for Module 09 — Beyond Code Magazine.
 *
 * - Desktop (`>= 1024px`, motion allowed):
 *   1. Opening Cover masked typography + subtle parallax.
 *   2. Pinned horizontal page-turn across Spread 01 (Outdoors) & Spread 02 (Discipline)
 *      with opposing parallax on layered inset photography.
 *   3. Natural vertical scroll for Spread 03 (Thinking Mind), Spread 04 (Maker),
 *      Perspective Insert, Spread 05 (Culture + Music), and Closing Collage
 *      with restrained clip-path reveals and parallax depth.
 * - Tablet & Mobile (`< 1024px`, motion allowed):
 *   Natural vertical scrolling across all spreads with crisp lightweight reveals
 *   and zero horizontal pinning.
 * - `prefers-reduced-motion: reduce`:
 *   Static editorial presentation with all photography and copy immediately visible.
 */
export function initBeyondCodeAnimations(
  sectionEl: HTMLElement | null,
): () => void {
  if (typeof window === "undefined" || !sectionEl) {
    return () => {};
  }

  registerGsapPlugins();

  const mm = gsap.matchMedia(sectionEl);

  mm.add(
    {
      isDesktop:
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      isMobileOrTablet:
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {};

      if (reduceMotion) {
        const allNodes = sectionEl.querySelectorAll<HTMLElement>(
          "[data-bc-cover-meta], [data-bc-cover-line], [data-bc-cover-copy], [data-bc-clip-reveal], [data-bc-reveal-item], [data-bc-closing-kicker], [data-bc-closing-line], [data-bc-collage-tile]",
        );
        gsap.set(allNodes, { clearProps: "all", opacity: 1 });
        return;
      }

      // ---------------------------------------------------------------------
      // 1. Opening Magazine Cover Reveal
      // ---------------------------------------------------------------------
      const coverEl = sectionEl.querySelector<HTMLElement>("[data-bc-cover]");
      if (coverEl) {
        const coverMeta = coverEl.querySelector<HTMLElement>(
          "[data-bc-cover-meta]",
        );
        const coverLines = coverEl.querySelectorAll<HTMLElement>(
          "[data-bc-cover-line]",
        );
        const coverCopy = coverEl.querySelector<HTMLElement>(
          "[data-bc-cover-copy]",
        );

        const coverTl = gsap.timeline({
          defaults: { ease: GSAP_EASES.editorial },
          scrollTrigger: {
            trigger: coverEl,
            start: "top 82%",
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (coverMeta) {
          coverTl.fromTo(
            coverMeta,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, clearProps: "transform,opacity" },
            0,
          );
        }

        if (coverLines.length > 0) {
          coverTl.fromTo(
            coverLines,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.82,
              stagger: 0.12,
              ease: GSAP_EASES.reveal,
              clearProps: "transform,opacity",
            },
            0.12,
          );
        }

        if (coverCopy) {
          coverTl.fromTo(
            coverCopy,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.56, clearProps: "transform,opacity" },
            0.32,
          );
        }
      }

      // ---------------------------------------------------------------------
      // 2. Desktop-Only Pinned Horizontal Magazine Turn (Spreads 01 & 02)
      // ---------------------------------------------------------------------
      if (isDesktop) {
        const hPin = sectionEl.querySelector<HTMLElement>(
          "[data-bc-horizontal-pin]",
        );
        const hTrack = sectionEl.querySelector<HTMLElement>(
          "[data-bc-horizontal-track]",
        );
        const hProgress = sectionEl.querySelector<HTMLElement>(
          "[data-bc-horizontal-progress]",
        );

        if (hPin && hTrack) {
          const hParallaxNodes = hTrack.querySelectorAll<HTMLElement>(
            "[data-bc-h-parallax]",
          );

          const hTl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: hPin,
              start: "top top",
              end: "+=140%",
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          // Smooth page-turn slide from Spread 01 (0%) into Spread 02 (-50% of 200vw track)
          hTl.to(hTrack, { xPercent: -50, duration: 1 }, 0);

          if (hProgress) {
            hTl.to(hProgress, { scaleX: 1, duration: 1 }, 0);
          }

          hParallaxNodes.forEach((node) => {
            const delta = Number(node.dataset.bcHParallax ?? "0");
            if (delta !== 0) {
              hTl.fromTo(
                node,
                { x: -delta * 0.5 },
                { x: delta, duration: 1 },
                0,
              );
            }
          });
        }
      }

      // ---------------------------------------------------------------------
      // 3. Vertical Editorial Spreads (Mind, Maker, Perspective Insert, Culture)
      // ---------------------------------------------------------------------
      const verticalSpreads = sectionEl.querySelectorAll<HTMLElement>(
        "[data-bc-vertical-spread]",
      );

      verticalSpreads.forEach((spread) => {
        const revealItems = spread.querySelectorAll<HTMLElement>(
          "[data-bc-reveal-item]",
        );
        const clipFrames = spread.querySelectorAll<HTMLElement>(
          "[data-bc-clip-reveal]",
        );

        if (revealItems.length > 0) {
          gsap.fromTo(
            revealItems,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.08,
              ease: GSAP_EASES.editorial,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: spread,
                start: "top 82%",
                once: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        clipFrames.forEach((frame) => {
          if (isDesktop) {
            gsap.fromTo(
              frame,
              { clipPath: "inset(8% 0% 0% 0%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "clipPath,opacity",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 86%",
                  once: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          } else {
            gsap.fromTo(
              frame,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.58,
                ease: GSAP_EASES.editorial,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 88%",
                  once: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          }
        });
      });

      // ---------------------------------------------------------------------
      // 4. Subtle Desktop Vertical Parallax on Layered Photography & Collage
      // ---------------------------------------------------------------------
      if (isDesktop) {
        const parallaxNodes = sectionEl.querySelectorAll<HTMLElement>(
          "[data-bc-parallax]",
        );

        parallaxNodes.forEach((node) => {
          const offset = Number(node.dataset.bcParallax ?? "0");
          if (offset === 0) return;

          gsap.fromTo(
            node,
            { y: -offset },
            {
              y: offset,
              ease: "none",
              scrollTrigger: {
                trigger: node,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }

      // ---------------------------------------------------------------------
      // 5. Closing Magazine Collage Typography Reveal
      // ---------------------------------------------------------------------
      const closingEl = sectionEl.querySelector<HTMLElement>("[data-bc-closing]");
      if (closingEl) {
        const kicker = closingEl.querySelector<HTMLElement>(
          "[data-bc-closing-kicker]",
        );
        const lines = closingEl.querySelectorAll<HTMLElement>(
          "[data-bc-closing-line]",
        );

        const closingTl = gsap.timeline({
          defaults: { ease: GSAP_EASES.editorial },
          scrollTrigger: {
            trigger: closingEl,
            start: "top 78%",
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (kicker) {
          closingTl.fromTo(
            kicker,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, clearProps: "transform,opacity" },
            0,
          );
        }

        if (lines.length > 0) {
          closingTl.fromTo(
            lines,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.82,
              stagger: 0.12,
              ease: GSAP_EASES.reveal,
              clearProps: "transform,opacity",
            },
            0.12,
          );
        }
      }
    },
  );

  if (typeof document !== "undefined" && document.fonts?.ready) {
    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    mm.revert();
  };
}
