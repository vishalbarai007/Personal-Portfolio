"use client";

import { createMotionSafeContext } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";

/**
 * Initializes Chapter 00 (Hero) cinematic entrance sequence and scroll-linked
 * storytelling transitions. Uses separate wrapper targets for scroll scrub vs.
 * entrance tweens so early user scrolling never collides with initial reveals.
 */
export function initHeroAnimations(heroEl: HTMLElement | null): () => void {
  return createMotionSafeContext(heroEl, ({ gsap, prefersReducedMotion }) => {
    if (!heroEl) {
      return;
    }

    const bgScale = heroEl.querySelector<HTMLElement>("[data-hero-bg-scale]");
    const bgParallax = heroEl.querySelector<HTMLElement>(
      "[data-hero-bg-parallax]",
    );
    const overlay = heroEl.querySelector<HTMLElement>("[data-hero-overlay]");
    const gridLines = heroEl.querySelectorAll<HTMLElement>(
      "[data-hero-grid-line]",
    );
    const statAccents = heroEl.querySelectorAll<HTMLElement>(
      "[data-hero-stat-accent]",
    );
    const statValues = heroEl.querySelectorAll<HTMLElement>(
      "[data-hero-stat-value]",
    );
    const statLabels = heroEl.querySelectorAll<HTMLElement>(
      "[data-hero-stat-label]",
    );
    const locationEl = heroEl.querySelector<HTMLElement>(
      "[data-hero-location]",
    );
    const philosophyEl = heroEl.querySelector<HTMLElement>(
      "[data-hero-philosophy]",
    );
    const statsWrap = heroEl.querySelector<HTMLElement>(
      "[data-hero-stats-wrap]",
    );
    const bottomWrap = heroEl.querySelector<HTMLElement>(
      "[data-hero-bottom-wrap]",
    );

    if (prefersReducedMotion) {
      gsap.set(
        [
          bgScale,
          bgParallax,
          overlay,
          ...gridLines,
          ...statAccents,
          ...statValues,
          ...statLabels,
          locationEl,
          philosophyEl,
          statsWrap,
          bottomWrap,
        ].filter(Boolean),
        { clearProps: "all", opacity: 1 },
      );
      return;
    }

    // --- Cinematic Entrance Timeline ---
    const entrance = gsap.timeline({
      defaults: { ease: GSAP_EASES.editorial },
    });

    if (bgScale) {
      entrance.fromTo(
        bgScale,
        { scale: 1.08, opacity: 0.25 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
          clearProps: "transform",
        },
        0,
      );
    }

    if (overlay) {
      entrance.fromTo(
        overlay,
        { opacity: 0.5 },
        { opacity: 1, duration: 0.9, ease: "power2.out" },
        0.1,
      );
    }

    if (gridLines.length > 0) {
      entrance.from(
        gridLines,
        {
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
        },
        0.18,
      );
    }

    if (statAccents.length > 0) {
      entrance.from(
        statAccents,
        {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.5,
          stagger: 0.12,
          clearProps: "transform",
        },
        0.34,
      );
    }

    if (statValues.length > 0) {
      entrance.from(
        statValues,
        {
          yPercent: 108,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: GSAP_EASES.reveal,
          clearProps: "transform",
        },
        0.36,
      );
    }

    if (statLabels.length > 0) {
      entrance.from(
        statLabels,
        {
          y: 12,
          opacity: 0,
          duration: 0.52,
          stagger: 0.12,
          clearProps: "transform",
        },
        0.48,
      );
    }

    if (locationEl) {
      entrance.from(
        locationEl,
        {
          x: -18,
          opacity: 0,
          duration: 0.58,
          clearProps: "transform",
        },
        0.7,
      );
    }

    if (philosophyEl) {
      entrance.from(
        philosophyEl,
        {
          x: 18,
          opacity: 0,
          duration: 0.58,
          clearProps: "transform",
        },
        0.74,
      );
    }

    // --- Scroll Storytelling Transition (Coordinated with About chapter overlap) ---
    // Triggering off #about (top bottom -> top top) ensures 1:1 scrubbed progression
    // both when Hero is lg:sticky on desktop and in natural flow on mobile/tablet.
    const aboutEl = document.getElementById("about");
    const scrollTimeline = gsap.timeline({
      scrollTrigger: aboutEl
        ? {
            trigger: aboutEl,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          }
        : {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
    });

    if (bgParallax) {
      scrollTimeline.to(
        bgParallax,
        {
          yPercent: 14,
          ease: GSAP_EASES.linear,
        },
        0,
      );
    }

    if (statsWrap) {
      scrollTimeline.to(
        statsWrap,
        {
          y: -48,
          opacity: 0.12,
          ease: GSAP_EASES.linear,
        },
        0,
      );
    }

    if (bottomWrap) {
      scrollTimeline.to(
        bottomWrap,
        {
          y: -22,
          opacity: 0,
          ease: GSAP_EASES.linear,
        },
        0,
      );
    }
  });
}
