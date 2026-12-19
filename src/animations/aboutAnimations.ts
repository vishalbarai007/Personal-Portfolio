"use client";

import { createMotionSafeContext } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";

/**
 * Initializes scroll-triggered editorial entrance animations for Chapter 01 (About).
 * Restrained movement, mobile-simplified visual reveal, full prefers-reduced-motion
 * fallback, and automatic ScrollTrigger cleanup on unmount.
 */
export function initAboutAnimations(aboutEl: HTMLElement | null): () => void {
  return createMotionSafeContext(aboutEl, ({ gsap, prefersReducedMotion }) => {
    if (!aboutEl) {
      return;
    }

    const labelEl = aboutEl.querySelector<HTMLElement>("[data-about-label]");
    const dividerEl = aboutEl.querySelector<HTMLElement>("[data-about-divider]");
    const headlineLines = aboutEl.querySelectorAll<HTMLElement>(
      "[data-about-headline-line]",
    );
    const bodyEl = aboutEl.querySelector<HTMLElement>("[data-about-body]");
    const introItems = aboutEl.querySelectorAll<HTMLElement>(
      "[data-about-intro-item]",
    );
    const visualEl = aboutEl.querySelector<HTMLElement>("[data-about-visual]");
    const philosophyWrap = aboutEl.querySelector<HTMLElement>(
      "[data-about-philosophy]",
    );
    const philosophyRule = aboutEl.querySelector<HTMLElement>(
      "[data-about-philosophy-rule]",
    );
    const philosophyText = aboutEl.querySelector<HTMLElement>(
      "[data-about-philosophy-text]",
    );

    if (prefersReducedMotion) {
      gsap.set(
        [
          labelEl,
          dividerEl,
          ...headlineLines,
          ...introItems,
          visualEl,
          philosophyRule,
          philosophyText,
        ].filter(Boolean),
        { clearProps: "all", opacity: 1 },
      );
      return;
    }

    const isTabletOrDesktop = window.matchMedia("(min-width: 768px)").matches;

    // 1. Section Header & Line-by-Line Editorial Headline
    const headerTimeline = gsap.timeline({
      defaults: { ease: GSAP_EASES.editorial },
      scrollTrigger: {
        trigger: aboutEl,
        start: "top 78%",
        once: true,
        invalidateOnRefresh: true,
      },
    });

    if (labelEl) {
      headerTimeline.from(
        labelEl,
        {
          opacity: 0,
          y: 12,
          duration: 0.48,
          clearProps: "transform",
        },
        0,
      );
    }

    if (dividerEl) {
      headerTimeline.from(
        dividerEl,
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.72,
          clearProps: "transform",
        },
        0.08,
      );
    }

    if (headlineLines.length > 0) {
      headerTimeline.from(
        headlineLines,
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.78,
          stagger: 0.12,
          ease: GSAP_EASES.reveal,
          clearProps: "transform",
        },
        0.16,
      );
    }

    // 2. Asymmetric Two-Column Body (Introduction + Editorial Visual)
    if (bodyEl) {
      const bodyTimeline = gsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: bodyEl,
          start: "top 82%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (introItems.length > 0) {
        bodyTimeline.from(
          introItems,
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
            stagger: 0.1,
            clearProps: "transform",
          },
          0,
        );
      }

      if (visualEl) {
        if (isTabletOrDesktop) {
          bodyTimeline.fromTo(
            visualEl,
            {
              clipPath: "inset(12% 0% 0% 0%)",
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "clipPath,transform",
            },
            0.12,
          );
        } else {
          bodyTimeline.from(
            visualEl,
            {
              opacity: 0,
              y: 16,
              duration: 0.55,
              clearProps: "transform",
            },
            0.12,
          );
        }
      }
    }

    // 3. Closing Personal Philosophy Statement
    if (philosophyWrap) {
      const philosophyTimeline = gsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: philosophyWrap,
          start: "top 88%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (philosophyRule) {
        philosophyTimeline.from(
          philosophyRule,
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
            clearProps: "transform",
          },
          0,
        );
      }

      if (philosophyText) {
        philosophyTimeline.from(
          philosophyText,
          {
            opacity: 0,
            y: 22,
            duration: 0.72,
            ease: GSAP_EASES.reveal,
            clearProps: "transform",
          },
          0.14,
        );
      }
    }

    // 4. Desktop-only overlap hold: once the bottom of About reaches the bottom of
    // the viewport, hold About in place (pinSpacing: false — zero scroll delay) while
    // the opaque Capabilities chapter (z-20) rises upward and progressively covers it.
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const capabilitiesEl = document.getElementById("capabilities");
    const aboutInner = aboutEl.firstElementChild as HTMLElement | null;

    if (isDesktop && capabilitiesEl) {
      gsap.to(aboutInner ?? aboutEl, {
        opacity: 0.35,
        y: -24,
        ease: GSAP_EASES.linear,
        scrollTrigger: {
          trigger: aboutEl,
          start: "bottom bottom",
          endTrigger: capabilitiesEl,
          end: "top top",
          pin: aboutEl,
          pinSpacing: false,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }
  });
}
