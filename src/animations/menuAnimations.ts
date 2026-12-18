"use client";

import { gsap, registerGsapPlugins } from "@/animations/gsapConfig";
import { GSAP_EASES } from "@/animations/animationHelpers";

export interface MenuAnimationTargets {
  surface: HTMLElement;
  topBar: HTMLElement | null;
  numbers: HTMLElement[];
  titles: HTMLElement[];
  arrows: HTMLElement[];
  separators: HTMLElement[];
  footer: HTMLElement | null;
}

/**
 * Checks whether the user prefers reduced motion at invocation time.
 */
export function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Queries structured animation targets inside the fullscreen navigation overlay.
 */
export function collectMenuTargets(container: HTMLElement): MenuAnimationTargets {
  return {
    surface: container,
    topBar: container.querySelector<HTMLElement>("[data-menu-topbar]"),
    numbers: Array.from(container.querySelectorAll<HTMLElement>("[data-menu-number]")),
    titles: Array.from(container.querySelectorAll<HTMLElement>("[data-menu-title]")),
    arrows: Array.from(container.querySelectorAll<HTMLElement>("[data-menu-arrow-wrap]")),
    separators: Array.from(
      container.querySelectorAll<HTMLElement>("[data-menu-separator]"),
    ),
    footer: container.querySelector<HTMLElement>("[data-menu-footer]"),
  };
}

/**
 * Plays the sequential fullscreen menu opening choreography:
 * 1. Black surface enters cleanly from top (resetting any prior exit transform).
 * 2. Top bar reveals.
 * 3. Row numbers appear first.
 * 4. Navigation titles follow closely.
 * 5. Thin horizontal separators & arrows reveal.
 * 6. Bottom social links & location appear last.
 */
export function playMenuOpenAnimation(
  container: HTMLElement,
): gsap.core.Timeline | null {
  registerGsapPlugins();
  const targets = collectMenuTargets(container);

  if (isReducedMotionPreferred()) {
    gsap.set(
      [
        targets.surface,
        targets.topBar,
        ...targets.numbers,
        ...targets.titles,
        ...targets.arrows,
        ...targets.separators,
        targets.footer,
      ].filter(Boolean),
      { clearProps: "all", opacity: 1 },
    );
    return null;
  }

  const timeline = gsap.timeline({
    defaults: { ease: GSAP_EASES.editorial },
  });

  gsap.set(targets.surface, { yPercent: 0, opacity: 0 });
  if (targets.topBar) {
    gsap.set(targets.topBar, { opacity: 0, y: -10 });
  }
  gsap.set(targets.numbers, { opacity: 0, x: -14 });
  gsap.set(targets.titles, { opacity: 0, yPercent: 35 });
  gsap.set(targets.arrows, { opacity: 0, x: -8 });
  gsap.set(targets.separators, {
    opacity: 0,
    scaleX: 0,
    transformOrigin: "left center",
  });
  if (targets.footer) {
    gsap.set(targets.footer, { opacity: 0, y: 14 });
  }

  timeline
    .to(targets.surface, {
      opacity: 1,
      duration: 0.28,
      ease: "power2.out",
      clearProps: "transform",
    })
    .to(
      targets.topBar,
      {
        opacity: 1,
        y: 0,
        duration: 0.28,
        clearProps: "transform",
      },
      0.08,
    )
    .to(
      targets.numbers,
      {
        opacity: 1,
        x: 0,
        duration: 0.34,
        stagger: 0.032,
        clearProps: "transform",
      },
      0.12,
    )
    .to(
      targets.titles,
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.42,
        stagger: 0.032,
        ease: GSAP_EASES.reveal,
        clearProps: "transform",
      },
      0.17,
    )
    .to(
      targets.separators,
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.4,
        stagger: 0.025,
        clearProps: "transform",
      },
      0.22,
    )
    .to(
      targets.arrows,
      {
        opacity: 1,
        x: 0,
        duration: 0.3,
        stagger: 0.028,
        clearProps: "transform",
      },
      0.26,
    );

  if (targets.footer) {
    timeline.to(
      targets.footer,
      {
        opacity: 1,
        y: 0,
        duration: 0.32,
        clearProps: "transform",
      },
      0.42,
    );
  }

  return timeline;
}

/**
 * Closes the fullscreen overlay with a smooth bottom-to-top upward curtain slide.
 * The entire dark surface sweeps off the top edge (`yPercent: -100`) while
 * inner content gently lifts ahead of the curtain.
 */
export function playMenuCloseAnimation(
  container: HTMLElement,
  onComplete: () => void,
): gsap.core.Timeline | null {
  registerGsapPlugins();

  if (isReducedMotionPreferred()) {
    onComplete();
    return null;
  }

  const targets = collectMenuTargets(container);
  const timeline = gsap.timeline({
    onComplete: () => {
      gsap.set(targets.surface, { clearProps: "transform,opacity" });
      onComplete();
    },
  });

  if (targets.footer) {
    timeline.to(
      targets.footer,
      { opacity: 0, y: -12, duration: 0.2, ease: "power2.in" },
      0,
    );
  }

  timeline
    .to(
      [...targets.titles, ...targets.numbers, ...targets.arrows],
      {
        opacity: 0.25,
        y: -14,
        duration: 0.24,
        stagger: { each: 0.012, from: "end" },
        ease: "power2.in",
      },
      0.02,
    )
    .to(
      targets.surface,
      {
        yPercent: -100,
        duration: 0.56,
        ease: "power4.inOut",
      },
      0.08,
    );

  return timeline;
}
