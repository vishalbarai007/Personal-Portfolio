import { ArrowUpRight } from "lucide-react";
import type { EducationRecord } from "@/types";
import { cn } from "@/lib/utils";

interface EducationMilestoneRowProps {
  record: EducationRecord;
}

/**
 * Swiss-editorial horizontal academic record row.
 * Gives the primary undergraduate degree heightened typographic stature while
 * keeping optional fields strictly omitted when not yet verified.
 */
export function EducationMilestoneRow({ record }: EducationMilestoneRowProps) {
  const {
    index,
    levelLabel,
    qualification,
    discipline,
    institution,
    location,
    period,
    details,
    url,
    isPrimary = false,
  } = record;

  return (
    <li
      data-education-row
      className={cn(
        "group relative grid grid-cols-1 gap-5 border-t border-border-subtle transition-colors duration-300 last:border-b md:grid-cols-12 md:items-baseline md:gap-8",
        isPrimary
          ? "py-10 sm:py-12 lg:py-14"
          : "py-8 sm:py-10 lg:py-11",
      )}
    >
      {/* Left Column — Oversized Architectural Index & Level */}
      <div className="flex items-baseline gap-4 md:col-span-2 md:flex-col md:gap-2">
        <span
          className={cn(
            "font-display leading-none tracking-[0.02em]",
            isPrimary
              ? "text-[clamp(2.5rem,4.4vw,3.75rem)] text-accent-crimson"
              : "text-[clamp(1.85rem,3.1vw,2.65rem)] text-text-secondary/80 transition-colors duration-300 group-hover:text-text-primary",
          )}
        >
          {index}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          {levelLabel}
        </span>
      </div>

      {/* Center Column — Qualification, Discipline & Institution */}
      <div className="md:col-span-6 lg:col-span-7">
        <h3
          className={cn(
            "font-display uppercase leading-[0.98] tracking-[0.02em] text-text-primary",
            isPrimary
              ? "text-[clamp(1.85rem,3.6vw,3.15rem)]"
              : "text-[clamp(1.45rem,2.5vw,2.2rem)]",
          )}
        >
          {qualification}
        </h3>

        {discipline ? (
          <p className="mt-2.5 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-accent-crimson sm:text-[13px]">
            <span
              aria-hidden="true"
              className="inline-block h-px w-4 bg-accent-crimson"
            />
            <span>{discipline}</span>
          </p>
        ) : null}

        {institution ? (
          <p
            className={cn(
              "mt-3 font-sans uppercase tracking-[0.06em] text-text-primary/90",
              isPrimary
                ? "text-base font-medium sm:text-lg"
                : "text-sm font-medium sm:text-base",
            )}
          >
            {institution}
          </p>
        ) : (
          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary/65">
            INSTITUTION &amp; PERIOD — READY FOR VERIFIED DETAILS
          </p>
        )}

        {details ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
            {details}
          </p>
        ) : null}
      </div>

      {/* Right Column — Period, Location & Optional Verified External Link */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-4 md:flex-col md:items-end md:justify-start md:text-right lg:col-span-3">
        {period ? (
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-primary">
            {period}
          </p>
        ) : null}

        {location ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary">
            {location}
          </p>
        ) : null}

        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${institution ?? qualification}`}
            className="mt-1 inline-flex min-h-[32px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent-crimson"
          >
            <span>INSTITUTION</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent-crimson" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </li>
  );
}
