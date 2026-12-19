"use client";

import { GSAP_EASES } from "@/animations/animationHelpers";
import {
  createMotionSafeContext,
  gsap,
  registerGsapPlugins,
} from "@/animations/gsapConfig";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";

/**
 * Natural scroll-triggered editorial reveals for Chapter 05 (Education — The Foundation).
 * Uses explicit `fromTo()` tweens with `clearProps` so StrictMode double-mounts
 * never strand elements invisible and hover transitions stay completely unblocked.
 */
export function initEducationAnimations(
  sectionEl: HTMLElement | null,
): () => void {
  return createMotionSafeContext(
    sectionEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!sectionEl) {
        return;
      }

      const metaLeft = sectionEl.querySelector<HTMLElement>(
        "[data-education-meta-left]",
      );
      const metaDivider = sectionEl.querySelector<HTMLElement>(
        "[data-education-meta-divider]",
      );
      const metaRight = sectionEl.querySelector<HTMLElement>(
        "[data-education-meta-right]",
      );
      const headlineLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-education-headline-line]",
      );
      const introEl = sectionEl.querySelector<HTMLElement>(
        "[data-education-intro]",
      );
      const rows = sectionEl.querySelectorAll<HTMLElement>(
        "[data-education-row]",
      );
      const archiveCta = sectionEl.querySelector<HTMLElement>(
        "[data-education-archive-cta]",
      );

      if (prefersReducedMotion) {
        ctxGsap.set(
          [
            metaLeft,
            metaDivider,
            metaRight,
            ...headlineLines,
            introEl,
            ...rows,
            archiveCta,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      // 1. Opening Composition (Metadata + Masked Headline + Supporting Sentence)
      const headerTimeline = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      if (metaLeft || metaRight) {
        headerTimeline.fromTo(
          [metaLeft, metaRight].filter(Boolean),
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
        headerTimeline.fromTo(
          metaDivider,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.72,
            clearProps: "transform",
          },
          0.08,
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
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            clearProps: "transform,opacity",
          },
          0.34,
        );
      }

      // 2. Three Educational Rows (Sequential Swiss Editorial Reveal)
      if (rows.length > 0) {
        ctxGsap.fromTo(
          rows,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.12,
            ease: GSAP_EASES.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: rows[0],
              start: "top 85%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // 3. Academic Archive CTA Entrance
      if (archiveCta) {
        ctxGsap.fromTo(
          archiveCta,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            ease: GSAP_EASES.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: archiveCta,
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

/**
 * Smooth editorial entrance for the fullscreen Academic Archive modal.
 */
export function playAcademicArchiveOpen(
  surface: HTMLElement,
): gsap.core.Timeline | null {
  registerGsapPlugins();

  const header = surface.querySelector<HTMLElement>("[data-edu-archive-header]");
  const categories = surface.querySelectorAll<HTMLElement>(
    "[data-edu-archive-category]",
  );

  if (isReducedMotionPreferred()) {
    gsap.set([surface, header, ...categories].filter(Boolean), {
      clearProps: "all",
      opacity: 1,
    });
    return null;
  }

  const timeline = gsap.timeline({
    defaults: { ease: GSAP_EASES.editorial },
  });

  timeline.fromTo(
    surface,
    { opacity: 0, y: 18 },
    {
      opacity: 1,
      y: 0,
      duration: 0.34,
      clearProps: "transform,opacity",
    },
    0,
  );

  if (header) {
    timeline.fromTo(
      header,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        clearProps: "transform,opacity",
      },
      0.08,
    );
  }

  if (categories.length > 0) {
    timeline.fromTo(
      categories,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        stagger: 0.09,
        clearProps: "transform,opacity",
      },
      0.16,
    );
  }

  return timeline;
}

/**
 * Restrained reverse-exit animation for the Academic Archive modal.
 * Preserves underlying scroll position and clears inline transforms before close.
 */
export function playAcademicArchiveClose(
  surface: HTMLElement,
  onComplete: () => void,
): gsap.core.Timeline | null {
  registerGsapPlugins();

  if (isReducedMotionPreferred()) {
    onComplete();
    return null;
  }

  const timeline = gsap.timeline({
    onComplete: () => {
      gsap.set(surface, { clearProps: "transform,opacity" });
      onComplete();
    },
  });

  timeline.to(surface, {
    opacity: 0,
    y: 14,
    duration: 0.24,
    ease: "power2.in",
  });

  return timeline;
}
