"use client";

import { createMotionSafeContext, gsap, registerGsapPlugins } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";

/**
 * Initializes scroll-triggered editorial reveals for Chapter 03 (Selected Projects).
 * Uses explicit fromTo() tweens + clearProps so StrictMode remounts never leave
 * any project invisible and CSS hover transitions stay completely unblocked.
 */
export function initProjectsAnimations(
  sectionEl: HTMLElement | null,
): () => void {
  return createMotionSafeContext(
    sectionEl,
    ({ gsap: ctxGsap, prefersReducedMotion }) => {
      if (!sectionEl) {
        return;
      }

      const labelEl = sectionEl.querySelector<HTMLElement>(
        "[data-projects-label]",
      );
      const dividerEl = sectionEl.querySelector<HTMLElement>(
        "[data-projects-divider]",
      );
      const headlineLines = sectionEl.querySelectorAll<HTMLElement>(
        "[data-projects-headline-line]",
      );
      const introEl = sectionEl.querySelector<HTMLElement>(
        "[data-projects-intro]",
      );
      const projectArticles = sectionEl.querySelectorAll<HTMLElement>(
        "[data-project-item]",
      );
      const archiveCta = sectionEl.querySelector<HTMLElement>(
        "[data-projects-archive-cta]",
      );

      if (prefersReducedMotion) {
        ctxGsap.set(
          [
            labelEl,
            dividerEl,
            ...headlineLines,
            introEl,
            ...projectArticles,
            archiveCta,
          ].filter(Boolean),
          { clearProps: "all", opacity: 1 },
        );
        return;
      }

      const isTabletOrDesktop = window.matchMedia("(min-width: 768px)").matches;

      // 1. Section Introduction
      const headerTimeline = ctxGsap.timeline({
        defaults: { ease: GSAP_EASES.editorial },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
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
          0.36,
        );
      }

      // 2. Featured Project Blocks (1 lightweight once-only trigger per featured project)
      projectArticles.forEach((article) => {
        const visual = article.querySelector<HTMLElement>(
          "[data-project-visual]",
        );
        const infoItems = article.querySelectorAll<HTMLElement>(
          "[data-project-info-item]",
        );

        const tl = ctxGsap.timeline({
          defaults: { ease: GSAP_EASES.editorial },
          scrollTrigger: {
            trigger: article,
            start: "top 84%",
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (visual) {
          if (isTabletOrDesktop) {
            tl.fromTo(
              visual,
              { clipPath: "inset(8% 0% 0% 0%)", opacity: 0 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "clipPath,transform,opacity",
              },
              0,
            );
          } else {
            tl.fromTo(
              visual,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                clearProps: "transform,opacity",
              },
              0,
            );
          }
        }

        if (infoItems.length > 0) {
          tl.fromTo(
            infoItems,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.58,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.12,
          );
        }
      });

      // 3. Project Archive CTA Reveal
      if (archiveCta) {
        ctxGsap.fromTo(
          archiveCta,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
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
 * Crisp opening animation for the fullscreen Project Archive modal surface.
 */
export function playArchiveModalOpen(
  surface: HTMLElement,
): gsap.core.Timeline | null {
  registerGsapPlugins();

  const header = surface.querySelector<HTMLElement>("[data-archive-header]");
  const stage = surface.querySelector<HTMLElement>("[data-archive-stage]");
  const controls = surface.querySelector<HTMLElement>(
    "[data-archive-controls]",
  );

  if (isReducedMotionPreferred()) {
    gsap.set([surface, header, stage, controls].filter(Boolean), {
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
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.32, clearProps: "transform,opacity" },
      0.08,
    );
  }

  if (stage) {
    timeline.fromTo(
      stage,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.36, clearProps: "transform,opacity" },
      0.14,
    );
  }

  if (controls) {
    timeline.fromTo(
      controls,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.28, clearProps: "transform,opacity" },
      0.2,
    );
  }

  return timeline;
}

/**
 * Fast, restrained closing animation for the Project Archive modal surface.
 */
export function playArchiveModalClose(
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
