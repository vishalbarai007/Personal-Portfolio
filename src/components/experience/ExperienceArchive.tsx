"use client";

import { useState } from "react";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { SignaturePath } from "@/components/experience/SignaturePath";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  COMPETITIONS,
  EXPERIENCE_SECTION_CONTENT,
  FREELANCE_PROJECTS,
  INTERNSHIPS,
  LEADERSHIP_ROLES,
  TOTAL_EXPERIENCE_ENTRIES,
} from "@/data/experience.data";
import { cn } from "@/lib/utils";

type ArchiveFilter =
  | "all"
  | "internships"
  | "leadership"
  | "freelance"
  | "competitions";

const FILTER_OPTIONS: readonly {
  readonly id: ArchiveFilter;
  readonly label: string;
  readonly count: string;
}[] = [
  {
    id: "all",
    label: "ALL",
    count: String(TOTAL_EXPERIENCE_ENTRIES).padStart(2, "0"),
  },
  {
    id: "internships",
    label: "WORK & INTERNSHIPS",
    count: String(INTERNSHIPS.length).padStart(2, "0"),
  },
  {
    id: "leadership",
    label: "LEADERSHIP & CAMPUS",
    count: String(LEADERSHIP_ROLES.length).padStart(2, "0"),
  },
  {
    id: "freelance",
    label: "FREELANCE",
    count: String(FREELANCE_PROJECTS.length).padStart(2, "0"),
  },
  {
    id: "competitions",
    label: "HACKATHONS & COMPETITIONS",
    count: String(COMPETITIONS.length).padStart(2, "0"),
  },
] as const;

/**
 * Deterministic vertical rhythm offsets for asymmetric editorial visual flow
 * on desktop while staying cleanly stacked on mobile and tablet.
 */
const FREELANCE_OFFSETS = [
  "lg:mt-0",
  "lg:mt-6",
  "lg:mt-2",
  "lg:mt-0",
  "lg:mt-6",
] as const;

const COMPETITION_OFFSETS = [
  "lg:mt-0",
  "lg:mt-6",
  "lg:mt-2",
  "lg:mt-8",
  "lg:mt-3",
  "lg:mt-0",
  "lg:mt-7",
  "lg:mt-2",
] as const;

/**
 * Complete, accessible, asymmetric editorial Experience Archive containing all
 * 14 entries across Internships (2), Freelance Projects (4), and Hackathons &
 * Competitions (8), anchored by the centered signature mark on mobile/reduced motion.
 */
export function ExperienceArchive() {
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>("all");

  const showInternships =
    activeFilter === "all" || activeFilter === "internships";
  const showLeadership =
    activeFilter === "all" || activeFilter === "leadership";
  const showFreelance = activeFilter === "all" || activeFilter === "freelance";
  const showCompetitions =
    activeFilter === "all" || activeFilter === "competitions";

  return (
    <div
      data-experience-archive
      className="relative z-20 border-t border-border-subtle bg-bg-primary py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Header + Manifesto + Filter Controls */}
        <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index={EXPERIENCE_SECTION_CONTENT.chapterIndex}>
              EXPERIENCE ARCHIVE {"//"} {TOTAL_EXPERIENCE_ENTRIES} ENTRIES
            </SectionLabel>
            <SectionHeading as="h3" size="lg" className="mt-4">
              {EXPERIENCE_SECTION_CONTENT.archiveHeading}
            </SectionHeading>
            <p className="mt-4 max-w-2xl text-[length:var(--text-body-md)] text-text-secondary">
              {EXPERIENCE_SECTION_CONTENT.archiveSubcopy}
            </p>
          </div>

          {/* Mobile / Tablet compact signature emblem */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <div className="w-44 opacity-90 sm:w-52 lg:w-56">
              <SignaturePath staticComplete bolder decorative />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-crimson">
              {EXPERIENCE_SECTION_CONTENT.manifestoLine}
            </p>
          </div>
        </div>

        {/* Filter bar — native buttons with aria-pressed for keyboard & screen-reader clarity */}
        <div
          role="group"
          aria-label="Filter experience archive by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                  isActive
                    ? "border-accent-crimson bg-accent-crimson text-text-primary"
                    : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary",
                )}
              >
                <span>{option.label}</span>
                <span
                  className={cn(
                    "text-[10px]",
                    isActive ? "text-text-primary/85" : "text-text-secondary/75",
                  )}
                >
                  [{option.count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Category A — Work & Internships */}
        {showInternships ? (
          <div className="mt-14" data-archive-group="internships">
            <div className="mb-6 flex items-baseline justify-between border-b border-border-subtle/70 pb-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-text-primary">
                A. WORK &amp; INTERNSHIPS
              </h4>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-crimson">
                {String(INTERNSHIPS.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {INTERNSHIPS.map((item, idx) => (
                <div
                  key={item.id}
                  className={cn(
                    idx === 0
                      ? "md:col-span-7"
                      : "md:col-span-5 md:mt-6",
                  )}
                >
                  <ExperienceCard
                    kind="internship"
                    item={item}
                    indexLabel={String(idx + 1).padStart(2, "0")}
                    className="h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Category B — Campus Leadership & Organizations */}
        {showLeadership ? (
          <div className="mt-16" data-archive-group="leadership">
            <div className="mb-6 flex items-baseline justify-between border-b border-border-subtle/70 pb-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-text-primary">
                B. LEADERSHIP &amp; CAMPUS ORGANIZATIONS
              </h4>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-crimson">
                {String(LEADERSHIP_ROLES.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              {LEADERSHIP_ROLES.map((item, idx) => (
                <div key={item.id} className={idx === 1 ? "md:mt-4" : ""}>
                  <ExperienceCard
                    kind="leadership"
                    item={item}
                    indexLabel={`L${String(idx + 1).padStart(2, "0")}`}
                    className="h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Category C — Freelance Projects (4 entries, asymmetric staggered grid) */}
        {showFreelance ? (
          <div className="mt-16" data-archive-group="freelance">
            <div className="mb-6 flex items-baseline justify-between border-b border-border-subtle/70 pb-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-text-primary">
                C. FREELANCE PROJECTS
              </h4>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                {String(FREELANCE_PROJECTS.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FREELANCE_PROJECTS.map((item, idx) => (
                <div key={item.id} className={FREELANCE_OFFSETS[idx] ?? ""}>
                  <ExperienceCard
                    kind="freelance"
                    item={item}
                    indexLabel={`F${String(idx + 1).padStart(2, "0")}`}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Category D — Hackathons & Competitions (8 entries, asymmetric cadence) */}
        {showCompetitions ? (
          <div className="mt-16" data-archive-group="competitions">
            <div className="mb-6 flex items-baseline justify-between border-b border-border-subtle/70 pb-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-text-primary">
                D. HACKATHONS &amp; COMPETITIONS
              </h4>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                {String(COMPETITIONS.length).padStart(2, "0")} ENTRIES
              </span>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COMPETITIONS.map((item, idx) => (
                <div key={item.id} className={COMPETITION_OFFSETS[idx]}>
                  <ExperienceCard
                    kind="competition"
                    item={item}
                    indexLabel={`H${String(idx + 1).padStart(2, "0")}`}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
