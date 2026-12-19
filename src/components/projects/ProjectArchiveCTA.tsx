"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectArchiveModal } from "@/components/projects/ProjectArchiveModal";
import type { ProjectWithAssetStatus } from "@/types";

interface ProjectArchiveCTAProps {
  archiveProjects: readonly ProjectWithAssetStatus[];
  kicker: string;
  subcopy: string;
  ctaLabel: string;
  modalKicker: string;
  modalHeading: string;
  modalDescription: string;
}

/**
 * Editorial archive invitation band + modal trigger.
 * Automatically omitted when no non-featured archive projects exist.
 */
export function ProjectArchiveCTA({
  archiveProjects,
  kicker,
  subcopy,
  ctaLabel,
  modalKicker,
  modalHeading,
  modalDescription,
}: ProjectArchiveCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseComplete = useCallback(() => {
    setIsModalOpen(false);
    triggerRef.current?.focus();
  }, []);

  if (archiveProjects.length === 0) {
    return null;
  }

  const archiveCountFormatted = String(archiveProjects.length).padStart(2, "0");

  return (
    <>
      <div
        data-projects-archive-cta
        className="mt-16 border-t border-border-subtle pt-12 sm:mt-20 sm:pt-16 lg:mt-24 lg:pt-20"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-3 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-5 bg-accent-crimson"
              />
              <span>{kicker}</span>
            </p>
            <p className="mt-4 max-w-md text-[length:var(--text-body-lg)] leading-[1.6] text-text-secondary">
              {subcopy}
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <button
              ref={triggerRef}
              type="button"
              onClick={handleOpen}
              aria-haspopup="dialog"
              aria-controls="project-archive-modal"
              className="archive-cta-trigger group editorial-transition relative inline-flex min-h-[56px] cursor-pointer items-baseline gap-4 border-b border-border-strong pb-3 text-left text-text-primary hover:text-accent-crimson"
            >
              <span className="font-display text-[clamp(2rem,4.6vw,3.75rem)] uppercase leading-none tracking-[0.02em]">
                {ctaLabel}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary group-hover:text-text-primary">
                [{archiveCountFormatted}]
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="editorial-motion h-7 w-7 shrink-0 self-center text-accent-crimson group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-8 sm:w-8"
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

      <ProjectArchiveModal
        isOpen={isModalOpen}
        projects={archiveProjects}
        kicker={modalKicker}
        heading={modalHeading}
        description={modalDescription}
        onCloseComplete={handleCloseComplete}
      />
    </>
  );
}
