"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";
import { ArrowUpRight } from "lucide-react";
import { FullScreenMenu } from "@/components/layout/FullScreenMenu";
import { MenuToggle } from "@/components/layout/MenuToggle";
import { NAVBAR_CONFIG } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Fixed global editorial navigation bar.
 * Strictly two groups: MENU toggle on the left, CONTACT CTA on the right,
 * and an intentionally empty center.
 */
export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToggleActive, setIsToggleActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > NAVBAR_CONFIG.scrollThresholdPx);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  const handleOpenMenu = useCallback(() => {
    setIsMenuOpen(true);
    setIsToggleActive(true);
  }, []);

  const handleCloseStart = useCallback(() => {
    setIsToggleActive(false);
  }, []);

  const handleCloseComplete = useCallback(() => {
    setIsMenuOpen(false);
    setIsToggleActive(false);
    // Return focus to the invoking MENU control when dismissed
    openButtonRef.current?.focus();
  }, []);

  const handleContactClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const targetElement = document.getElementById("contact");
      if (!targetElement) {
        return;
      }

      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: isReducedMotionPreferred() ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", NAVBAR_CONFIG.contactHref);
    },
    [],
  );

  return (
    <>
      <header
        className={cn(
          "editorial-transition fixed inset-x-0 top-0 z-[var(--z-header)] h-[84px] border-b",
          isScrolled
            ? "border-border-subtle bg-bg-primary/95"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-full w-full items-center justify-between px-[clamp(1.25rem,4.5vw,4.5rem)]">
          {/* LEFT: Hamburger + MENU */}
          <MenuToggle
            buttonRef={openButtonRef}
            isOpen={isToggleActive}
            onClick={handleOpenMenu}
            controlsId="fullscreen-navigation"
          />

          {/* CENTER: Intentionally empty */}

          {/* RIGHT: Understated CONTACT CTA with crimson hairline accent */}
          <a
            href={NAVBAR_CONFIG.contactHref}
            onClick={handleContactClick}
            className="group editorial-transition inline-flex min-h-[44px] items-center gap-2 border-b border-accent-crimson/80 py-2 font-mono text-[var(--text-label)] font-medium uppercase tracking-[0.2em] text-text-primary hover:border-accent-crimson hover:text-accent-crimson"
          >
            <span>{NAVBAR_CONFIG.contactLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </header>

      <FullScreenMenu
        isOpen={isMenuOpen}
        onCloseStart={handleCloseStart}
        onCloseComplete={handleCloseComplete}
      />
    </>
  );
}
