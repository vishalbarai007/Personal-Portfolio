"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

interface CarouselControlsProps {
  activeIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Editorial carousel navigation footer with dynamic 01 / NN counter,
 * thin crimson progress rule, and boundary-disabled Prev/Next controls.
 */
export function CarouselControls({
  activeIndex,
  total,
  onPrev,
  onNext,
}: CarouselControlsProps) {
  const isFirst = activeIndex <= 0;
  const isLast = activeIndex >= total - 1;
  const currentFormatted = String(activeIndex + 1).padStart(2, "0");
  const totalFormatted = String(total).padStart(2, "0");
  const progress = total > 0 ? (activeIndex + 1) / total : 0;

  return (
    <div
      data-archive-controls
      className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5 sm:gap-6 sm:pt-6"
    >
      {/* Dynamic Counter + Progress Hairline */}
      <div className="flex items-center gap-4 sm:gap-6">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="font-mono text-xs uppercase tracking-[0.2em] text-text-primary sm:text-sm"
        >
          <span>{currentFormatted}</span>
          <span aria-hidden="true" className="mx-2 text-accent-crimson">
            /
          </span>
          <span className="text-text-secondary">{totalFormatted}</span>
        </p>

        <div
          aria-hidden="true"
          className="hidden h-px w-28 overflow-hidden bg-border-subtle sm:block md:w-44"
        >
          <span
            className="editorial-motion block h-full w-full origin-left bg-accent-crimson"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      {/* Navigation Hint + Prev / Next Buttons */}
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary/70 md:inline">
          USE ARROWS OR SWIPE
        </span>

        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Previous project"
          className="editorial-transition inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-border-strong bg-transparent text-text-primary hover:border-accent-crimson hover:bg-bg-secondary disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-border-strong disabled:hover:bg-transparent sm:min-h-[48px] sm:min-w-[48px]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          aria-label="Next project"
          className="editorial-transition inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-border-strong bg-transparent text-text-primary hover:border-accent-crimson hover:bg-bg-secondary disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-border-strong disabled:hover:bg-transparent sm:min-h-[48px] sm:min-w-[48px]"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </div>
  );
}
