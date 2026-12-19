"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/animations/gsapConfig";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";

/**
 * In-memory module guard so internal client-side navigation never replays the
 * preloader, while full browser loads/refreshes present the opening sequence
 * cleanly with zero storage dependencies.
 */
let hasCompletedInitialLoad = false;

const MIN_PRESENTATION_MS = 2700;
const SAFETY_READINESS_TIMEOUT_MS = 5500;

/**
 * Full-screen cinematic editorial preloader (`100svh × 100vw`).
 *
 * - Drives progress bar (`scaleX`) and numeric counter directly on DOM refs
 *   via GSAP so 60fps updates trigger zero React re-renders.
 * - Coordinates a ~3-second minimum presentation window with real document &
 *   font readiness (with a hard safety cap so slow optional resources never
 *   block entry).
 * - Respects `prefers-reduced-motion` and calls `ScrollTrigger.refresh()`
 *   after dismissal so all chapter pins remain exact.
 */
export function Preloader() {
  const [isMounted, setIsMounted] = useState(true);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (hasCompletedInitialLoad) {
      const raf = window.requestAnimationFrame(() => {
        setIsMounted(false);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    registerGsapPlugins();

    const overlay = overlayRef.current;
    const barFill = barFillRef.current;
    const percentEl = percentRef.current;
    const statusEl = statusRef.current;

    if (!overlay || !barFill || !percentEl) {
      hasCompletedInitialLoad = true;
      const raf = window.requestAnimationFrame(() => {
        setIsMounted(false);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const reducedMotion = isReducedMotionPreferred();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const progressState = { value: 0 };
    let isDisposed = false;
    let isCompleting = false;
    let minDurationElapsed = false;
    let essentialsReady = false;
    let activeTween: gsap.core.Tween | null = null;
    let fadeTween: gsap.core.Tween | null = null;
    let finishPauseTimer: number | null = null;
    let loadListener: (() => void) | null = null;

    const renderProgress = (val: number) => {
      const clamped = Math.max(0, Math.min(100, val));
      const rounded = Math.round(clamped);
      barFill.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
      percentEl.textContent = `${rounded}%`;
    };

    const dismissOverlay = () => {
      if (isDisposed) return;
      hasCompletedInitialLoad = true;
      document.body.style.overflow = prevOverflow;
      overlay.style.pointerEvents = "none";

      if (reducedMotion) {
        setIsMounted(false);
        ScrollTrigger.refresh();
        return;
      }

      fadeTween = gsap.to(overlay, {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut",
        onComplete: () => {
          if (!isDisposed) {
            setIsMounted(false);
            ScrollTrigger.refresh();
          }
        },
      });
    };

    const maybeFinish = () => {
      if (isDisposed || isCompleting || !minDurationElapsed || !essentialsReady) {
        return;
      }
      isCompleting = true;
      activeTween?.kill();

      if (reducedMotion) {
        renderProgress(100);
        if (statusEl) statusEl.textContent = "READY";
        dismissOverlay();
        return;
      }

      activeTween = gsap.to(progressState, {
        value: 100,
        duration: 0.36,
        ease: "power2.out",
        onUpdate: () => renderProgress(progressState.value),
        onComplete: () => {
          if (statusEl) statusEl.textContent = "READY";
          finishPauseTimer = window.setTimeout(dismissOverlay, 110);
        },
      });
    };

    // Reduced-motion path: brief static hold -> instant clean reveal
    if (reducedMotion) {
      renderProgress(100);
      if (statusEl) statusEl.textContent = "READY";
      const quickTimer = window.setTimeout(() => {
        minDurationElapsed = true;
        essentialsReady = true;
        maybeFinish();
      }, 220);

      return () => {
        isDisposed = true;
        window.clearTimeout(quickTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    // Staged honest progression:
    // Stage 1 (0 -> 44%) during initial bootstrap, Stage 2 (44 -> 88%) while
    // awaiting minimum presentation time + essential readiness (fonts + load).
    renderProgress(0);

    activeTween = gsap.to(progressState, {
      value: 44,
      duration: 1.05,
      ease: "power2.out",
      onUpdate: () => renderProgress(progressState.value),
      onComplete: () => {
        if (isDisposed || isCompleting) return;
        activeTween = gsap.to(progressState, {
          value: 88,
          duration: 1.75,
          ease: "power1.inOut",
          onUpdate: () => renderProgress(progressState.value),
        });
      },
    });

    const minTimer = window.setTimeout(() => {
      minDurationElapsed = true;
      maybeFinish();
    }, MIN_PRESENTATION_MS);

    // Essential readiness: document load + web fonts, capped by safety timeout
    const markEssentialsReady = () => {
      essentialsReady = true;
      maybeFinish();
    };

    const waitForLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadListener = () => resolve();
            window.addEventListener("load", loadListener, { once: true });
          });

    const waitForFonts =
      document.fonts?.ready ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    void Promise.all([waitForLoad, waitForFonts]).then(markEssentialsReady);

    const safetyTimer = window.setTimeout(
      markEssentialsReady,
      SAFETY_READINESS_TIMEOUT_MS,
    );

    return () => {
      isDisposed = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
      if (finishPauseTimer !== null) {
        window.clearTimeout(finishPauseTimer);
      }
      if (loadListener) {
        window.removeEventListener("load", loadListener);
      }
      activeTween?.kill();
      fadeTween?.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      data-preloader
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex h-[100svh] w-screen flex-col justify-between bg-bg-primary px-[clamp(1.25rem,4.5vw,4.5rem)] py-8 text-text-primary select-none sm:py-10"
    >
      {/* Top Minimal Editorial Labels */}
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
        <span className="inline-flex items-center gap-2.5">
          <span className="text-text-primary">PORTFOLIO</span>
          <span aria-hidden="true" className="text-accent-crimson">
            /
          </span>
          <span>LOADING</span>
        </span>

        <span ref={statusRef} className="text-text-secondary">
          INITIALIZING...
        </span>
      </div>

      {/* Bottom Progress Bar + Live Percentage + Please Wait */}
      <div className="w-full">
        {/* Thin 2px Crimson Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full overflow-hidden bg-border-subtle"
        >
          <div
            ref={barFillRef}
            data-preloader-bar
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-accent-crimson will-change-transform"
          />
        </div>

        {/* Bottom Counter & Editorial Note */}
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <span
            ref={percentRef}
            data-preloader-percent
            className="font-mono text-2xl font-medium tracking-[0.04em] text-text-primary tabular-nums sm:text-3xl"
          >
            0%
          </span>

          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary">
            PLEASE WAIT
          </span>
        </div>
      </div>
    </div>
  );
}
