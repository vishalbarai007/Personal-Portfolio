/**
 * Shared motion tokens for GSAP timelines and Framer Motion transitions.
 * Kept data-only so both Server and Client modules can import timing constants safely.
 */

export const MOTION_DURATIONS = {
  fast: 0.15,
  base: 0.3,
  editorial: 0.75,
  cinematic: 1.1,
} as const;

export const EDITORIAL_EASE_CUBIC = [0.22, 1, 0.36, 1] as const;

export const GSAP_EASES = {
  editorial: "power3.out",
  reveal: "power4.out",
  linear: "none",
} as const;
