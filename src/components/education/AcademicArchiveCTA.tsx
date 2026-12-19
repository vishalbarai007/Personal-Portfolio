"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AcademicArchiveModal } from "@/components/education/AcademicArchiveModal";
import type { AcademicArchiveData } from "@/types";

interface AcademicArchiveCTAProps {
  archive: AcademicArchiveData;
  kicker: string;
  subcopy: string;
  ctaLabel: string;
  modalKicker: string;
  modalHeading: string;
  modalSubcopy: string;
}

/**
 * Editorial CTA launching the fullscreen Academic Archive modal and restoring
 * keyboard focus cleanly to the button upon dismissal.
 */
export function AcademicArchiveCTA({
  archive,
  kicker,
  subcopy,
  ctaLabel,
  modalKicker,
  modalHeading,
  modalSubcopy,
}: AcademicArchiveCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseComplete = useCallback(() => {
    setIsModalOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <div
        data-education-archive-cta
        className="mt-14 pt-6 sm:mt-16 lg:mt-20"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-5 bg-accent-crimson"
              />
              <span>{kicker}</span>
            </p>
            <p className="mt-3.5 max-w-md text-[length:var(--text-body-md)] leading-[1.65] text-text-secondary">
              {subcopy}
            </p>
          </div>

          <div className="lg:col-span-7 lg:flex lg:justify-end">
            <button
              ref={triggerRef}
              type="button"
              onClick={handleOpen}
              aria-haspopup="dialog"
              aria-controls="academic-archive-modal"
              className="archive-cta-trigger group editorial-transition relative inline-flex min-h-[56px] cursor-pointer items-baseline gap-4 border-b border-border-strong pb-3 text-left text-text-primary hover:text-accent-crimson"
            >
              <span className="font-display text-[clamp(1.75rem,3.8vw,3.15rem)] uppercase leading-none tracking-[0.02em]">
                {ctaLabel}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="editorial-motion h-6 w-6 shrink-0 self-center text-accent-crimson group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-7 sm:w-7"
              />

              {/* Animated left-to-right crimson underline */}
              <span
                aria-hidden="true"
                className="archive-cta-underline absolute inset-x-0 -bottom-px h-[2px] bg-accent-crimson"
              />
            </button>
          </div>
        </div>
      </div>

      <AcademicArchiveModal
        isOpen={isModalOpen}
        archive={archive}
        kicker={modalKicker}
        heading={modalHeading}
        subcopy={modalSubcopy}
        onCloseComplete={handleCloseComplete}
      />
    </>
  );
}
