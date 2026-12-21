"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { initExperienceAnimations } from "@/animations/experienceAnimations";
import { ExperienceArchive } from "@/components/experience/ExperienceArchive";
import { ExperienceArchiveBackdrop } from "@/components/experience/ExperienceArchiveBackdrop";
import { ExperienceMilestone } from "@/components/experience/ExperienceMilestone";
import { ExperienceTooltip } from "@/components/experience/ExperienceTooltip";
import { SignaturePath } from "@/components/experience/SignaturePath";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  EXPERIENCE_SECTION_CONTENT,
  SIGNATURE_MILESTONES,
  TOTAL_EXPERIENCE_ENTRIES,
} from "@/data/experience.data";

/**
 * Interactive client stage for Module 07 — The Signature Journey.
 *
 * - Desktop & Tablet (`md+`): Pinned full-viewport dark theater executing the
 *   5-phase scroll choreography (First Mark -> Signature Writing + Horizontal
 *   Pan + Milestone Tooltips -> Camera Zoom-In -> Archive Backdrop Reveal &
 *   Bold Centered Signature Zoom-Out).
 * - Mobile (`< md`): Natural unpinned vertical scroll drawing + compact
 *   milestone stack with zero horizontal overflow.
 * - Directly followed by the full 14-entry interactive `ExperienceArchive`.
 */
export function SignatureJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanup = initExperienceAnimations(containerRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative bg-bg-primary">
      {/* ===================================================================
          DESKTOP & TABLET CINEMATIC PINNED THEATER (>= 768px)
         =================================================================== */}
      <div className="hidden md:block">
        <div
          data-experience-pinned-viewport
          className="relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-bg-primary"
        >
          {/* Minimal Editorial Top Bar */}
          <div
            data-signature-hud-top
            className="pointer-events-none relative z-30 w-full pt-20 lg:pt-24"
          >
            <Container className="flex items-center justify-between gap-4">
              <SectionLabel index={EXPERIENCE_SECTION_CONTENT.chapterIndex}>
                {EXPERIENCE_SECTION_CONTENT.chapterLabel}
              </SectionLabel>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary/80">
                SCROLL TO TRACE THE MARK
              </span>
            </Container>
          </div>

          {/* Phase Five — Asymmetric Deterministic Archive Backdrop (z-10) */}
          <ExperienceArchiveBackdrop />

          {/* Main Signature Camera & Stage (z-20, visually dominant) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              data-signature-camera
              className="relative flex items-center justify-center will-change-transform"
            >
              <div
                data-signature-stage
                className="relative aspect-[16/9] w-[min(84vw,132vh)] max-w-[1360px]"
              >
                {/* Verbatim SVG Ink Layer + Live Mask + Pen Nib */}
                <div
                  data-signature-drawing-layer
                  className="absolute inset-0 motion-reduce:[&_g[data-signature-pen-pos]]:hidden"
                >
                  <SignaturePath
                    showPen
                    ariaLabel="Handwritten signature of Vishal Barai progressively drawn on scroll with experience milestones"
                  />
                </div>

                {/* Phase Five Centerpiece Layer — slightly bolder pure white signature */}
                <div
                  data-signature-centerpiece
                  className="pointer-events-none absolute inset-0 opacity-0"
                >
                  <SignaturePath staticComplete bolder decorative />
                </div>

                {/* Milestone Dots & Compact Editorial Tooltips (Option A) */}
                <div
                  data-signature-milestones-layer
                  className="absolute inset-0"
                >
                  {SIGNATURE_MILESTONES.map((milestone) => (
                    <ExperienceMilestone
                      key={milestone.id}
                      milestone={milestone}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Phase Five Finale Manifesto Caption (sits cleanly in bottom reserved band below cards) */}
          <div
            data-finale-caption
            className="pointer-events-none absolute inset-x-0 bottom-5 z-30 text-center opacity-0 lg:bottom-6"
          >
            <p className="font-display text-lg uppercase tracking-[0.08em] text-text-primary lg:text-xl">
              {EXPERIENCE_SECTION_CONTENT.manifestoLine}
            </p>
            <p className="mt-1 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              <span>CONTINUE TO FULL ARCHIVE ({TOTAL_EXPERIENCE_ENTRIES} ENTRIES)</span>
              <ArrowDown className="h-3 w-3 text-accent-crimson" aria-hidden="true" />
            </p>
          </div>

          {/* Phase One–Three Minimal Bottom Progress Bar */}
          <div
            data-signature-hud-bottom
            className="pointer-events-none absolute inset-x-0 bottom-7 z-30"
          >
            <Container>
              <div className="flex items-center justify-between gap-6">
                <p
                  data-signature-hud-manifesto
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary"
                >
                  {EXPERIENCE_SECTION_CONTENT.manifestoLine}
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary/75">
                    STROKE
                  </span>
                  <div className="relative h-px w-28 overflow-hidden bg-border-subtle lg:w-40">
                    <div
                      data-signature-progress-bar
                      style={{ transform: "scaleX(0)" }}
                      className="h-full w-full origin-left bg-accent-crimson will-change-transform"
                    />
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>

      {/* ===================================================================
          MOBILE NATURAL VERTICAL EXPERIENCE (< 768px, NO HORIZONTAL PINNING)
         =================================================================== */}
      <div className="block bg-bg-primary py-16 md:hidden">
        <Container>
          <SectionLabel index={EXPERIENCE_SECTION_CONTENT.chapterIndex}>
            {EXPERIENCE_SECTION_CONTENT.chapterLabel}
          </SectionLabel>
          <p className="mt-4 font-display text-3xl uppercase leading-[1.02] tracking-[0.03em] text-text-primary">
            {EXPERIENCE_SECTION_CONTENT.manifestoLine}
          </p>
          <p className="mt-3 text-sm text-text-secondary">
            Scroll down as the signature draws across key milestones of my
            engineering journey.
          </p>
        </Container>

        {/* Natural vertical scroll-drawn signature canvas */}
        <div
          data-mobile-signature-stage
          className="mt-8 border-y border-border-subtle bg-bg-primary px-4 py-8"
        >
          <div className="mx-auto aspect-[16/9] w-full max-w-md motion-reduce:[&_g[data-signature-pen-pos]]:hidden">
            <SignaturePath
              showPen
              ariaLabel="Handwritten signature of Vishal Barai progressively drawn while scrolling"
            />
          </div>
        </div>

        {/* Clean compact vertical milestone progression */}
        <Container className="mt-8">
          <ol
            className="divide-y divide-border-subtle/60"
            aria-label="Experience milestones along the signature"
          >
            {SIGNATURE_MILESTONES.map((milestone) => (
              <li
                key={milestone.id}
                data-mobile-milestone-card
                className="py-4 first:pt-0 last:pb-0"
              >
                <ExperienceTooltip
                  milestone={milestone}
                  className="w-full sm:w-full"
                />
              </li>
            ))}
          </ol>
        </Container>
      </div>

      {/* ===================================================================
          COMPLETE ACCESSIBLE 14-ENTRY EXPERIENCE ARCHIVE
         =================================================================== */}
      <ExperienceArchive />
    </div>
  );
}
