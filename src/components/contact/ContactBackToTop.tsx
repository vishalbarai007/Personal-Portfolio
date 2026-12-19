"use client";

import { ArrowUp } from "lucide-react";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";

interface ContactBackToTopProps {
  label: string;
}

/**
 * Minimal Back to Top control respecting `prefers-reduced-motion` and using
 * native browser scrolling without extra dependencies.
 */
export function ContactBackToTop({ label }: ContactBackToTopProps) {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: isReducedMotionPreferred() ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", "#home");
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      className="group editorial-transition inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary"
    >
      <span>{label}</span>
      <ArrowUp
        aria-hidden="true"
        className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:-translate-y-1"
      />
    </button>
  );
}
