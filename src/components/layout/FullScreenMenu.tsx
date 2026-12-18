"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type SyntheticEvent,
} from "react";
import {
  isReducedMotionPreferred,
  playMenuCloseAnimation,
  playMenuOpenAnimation,
} from "@/animations/menuAnimations";
import { MenuLink } from "@/components/layout/MenuLink";
import { MenuToggle } from "@/components/layout/MenuToggle";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { NAVBAR_CONFIG, NAVIGATION_ITEMS } from "@/data/navigation";

interface FullScreenMenuProps {
  isOpen: boolean;
  onCloseStart?: () => void;
  onCloseComplete: () => void;
}

/**
 * Fullscreen top-layer navigation overlay powered by native <dialog>.
 * Features edge-to-edge navigation rows, smooth hamburger-to-close morph,
 * sequential GSAP entrance, and a smooth bottom-to-top upward curtain close.
 */
export function FullScreenMenu({
  isOpen,
  onCloseStart,
  onCloseComplete,
}: FullScreenMenuProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);

  // Drives the smooth hamburger -> X -> hamburger CSS morph inside the overlay
  const [isIconOpen, setIsIconOpen] = useState(false);

  const restoreBodyScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }, []);

  const lockBodyScroll = useCallback(() => {
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }, []);

  const finishClose = useCallback(
    (targetHref?: string) => {
      const dialog = dialogRef.current;
      isClosingRef.current = false;
      setIsIconOpen(false);
      activeTimelineRef.current = null;
      restoreBodyScroll();

      if (dialog?.open) {
        dialog.close();
      }

      onCloseComplete();

      if (targetHref && targetHref.startsWith("#")) {
        const targetId = targetHref.slice(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          window.requestAnimationFrame(() => {
            targetElement.scrollIntoView({
              behavior: isReducedMotionPreferred() ? "auto" : "smooth",
              block: "start",
            });
            window.history.replaceState(null, "", targetHref);
          });
        }
      }
    },
    [onCloseComplete, restoreBodyScroll],
  );

  const requestClose = useCallback(
    (targetHref?: string) => {
      if (isClosingRef.current) {
        return;
      }

      isClosingRef.current = true;
      setIsIconOpen(false);
      onCloseStart?.();
      activeTimelineRef.current?.kill();

      const surface = surfaceRef.current;
      if (!surface) {
        finishClose(targetHref);
        return;
      }

      activeTimelineRef.current = playMenuCloseAnimation(surface, () => {
        finishClose(targetHref);
      });
    },
    [finishClose, onCloseStart],
  );

  // Sync open state with native <dialog>.showModal() and play GSAP entrance
  useEffect(() => {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    if (!dialog || !surface) {
      return;
    }

    let rafId: number | null = null;

    if (isOpen && !dialog.open) {
      isClosingRef.current = false;
      lockBodyScroll();
      dialog.showModal();
      surface.scrollTop = 0;

      // Morph hamburger lines smoothly into X on the next paint frame
      rafId = window.requestAnimationFrame(() => {
        setIsIconOpen(true);
      });

      closeBtnRef.current?.focus();

      activeTimelineRef.current?.kill();
      activeTimelineRef.current = playMenuOpenAnimation(surface);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      activeTimelineRef.current?.kill();
    };
  }, [isOpen, lockBodyScroll]);

  // Ensure body scroll is always restored if the component unmounts unexpectedly
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
      restoreBodyScroll();
    };
  }, [restoreBodyScroll]);

  // Intercept native Escape cancel event so the closing slide runs first
  const handleDialogCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    requestClose();
  };

  // Allow clicking empty backdrop space outside interactive blocks to dismiss
  const handleSurfaceClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (!target) {
      return;
    }
    const clickedInsideContent = target.closest("[data-menu-interactive]");
    if (!clickedInsideContent) {
      requestClose();
    }
  };

  const handleLinkNavigate = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    requestClose(href);
  };

  return (
    <dialog
      ref={dialogRef}
      id="fullscreen-navigation"
      aria-labelledby="fullscreen-menu-heading"
      onCancel={handleDialogCancel}
      className="fullscreen-menu-dialog"
    >
      <div
        ref={surfaceRef}
        onClick={handleSurfaceClick}
        className="h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain border-b border-border-subtle bg-bg-primary text-text-primary will-change-transform"
      >
        <div className="flex min-h-full w-full flex-col justify-between">
          <h1 id="fullscreen-menu-heading" className="visually-hidden">
            Site Navigation
          </h1>

          {/* Top Bar — Mirrors Navbar alignment, strictly empty center */}
          <div
            data-menu-topbar
            data-menu-interactive
            className="flex h-[84px] shrink-0 items-center justify-between px-[clamp(1.25rem,4.5vw,4.5rem)]"
          >
            <MenuToggle
              buttonRef={closeBtnRef}
              isOpen={isIconOpen}
              onClick={() => requestClose()}
              controlsId="fullscreen-navigation"
            />

            <span className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
              {NAVBAR_CONFIG.overlayLabel}
            </span>
          </div>

          {/* Main Full-Width Editorial Navigation List (01 — 09) */}
          <div className="flex w-full flex-1 flex-col justify-center py-4 sm:py-6">
            <nav
              aria-label="Primary"
              data-menu-interactive
              className="w-full"
            >
              <ol className="flex w-full flex-col">
                {NAVIGATION_ITEMS.map((item, idx) => (
                  <MenuLink
                    key={item.id}
                    item={item}
                    isFirst={idx === 0}
                    onNavigate={handleLinkNavigate}
                  />
                ))}
              </ol>
            </nav>
          </div>

          {/* Bottom Meta Bar — Social Links + Location */}
          <div
            data-menu-footer
            data-menu-interactive
            className="flex w-full shrink-0 flex-col gap-3 px-[clamp(1.25rem,4.5vw,4.5rem)] pb-6 pt-3 sm:flex-row sm:items-center sm:justify-between sm:pb-8"
          >
            <SocialLinks />

            <p className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
              {NAVBAR_CONFIG.location}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
