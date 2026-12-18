"use client";

import type { RefObject } from "react";
import { NAVBAR_CONFIG } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MenuToggleProps {
  isOpen: boolean;
  onClick: () => void;
  controlsId: string;
  buttonRef?: RefObject<HTMLButtonElement | null>;
  className?: string;
}

/**
 * Minimalist editorial hamburger toggle with GPU-composited morph into a close (X) control.
 */
export function MenuToggle({
  isOpen,
  onClick,
  controlsId,
  buttonRef,
  className,
}: MenuToggleProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      data-open={isOpen ? "true" : "false"}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      className={cn(
        "menu-toggle-btn group editorial-transition inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-3.5 py-2 pr-2 text-left",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex h-4 w-7 items-center justify-center"
      >
        <span className="hamburger-line hamburger-line--top" />
        <span className="hamburger-line hamburger-line--middle" />
        <span className="hamburger-line hamburger-line--bottom" />
      </span>

      <span className="editorial-transition font-mono text-[var(--text-label)] font-medium uppercase tracking-[0.2em] text-text-primary group-hover:text-accent-crimson">
        {isOpen ? NAVBAR_CONFIG.closeLabel : NAVBAR_CONFIG.menuLabel}
      </span>
    </button>
  );
}
