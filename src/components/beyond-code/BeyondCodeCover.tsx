import { EditorialImage } from "@/components/beyond-code/EditorialImage";
import { Container } from "@/components/ui/Container";
import type { BeyondCodeCoverContent } from "@/types";

interface BeyondCodeCoverProps {
  cover: BeyondCodeCoverContent;
}

const ISSUE_INDEX = [
  { num: "01", label: "THE OUTDOORS" },
  { num: "02", label: "THE DISCIPLINE" },
  { num: "03", label: "THE THINKING MIND" },
  { num: "04", label: "THE MAKER" },
  { num: "05", label: "THE CULTURE" },
] as const;

/**
 * Magazine Cover — VOL. 01 — THE HUMAN EDITION.
 * Features an oversized two-line headline overlapping dramatic monochrome
 * cover photography, layered parallax inset, and editorial issue index.
 */
export function BeyondCodeCover({ cover }: BeyondCodeCoverProps) {
  return (
    <header
      data-bc-cover
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary pb-16 pt-[var(--section-padding-block)] sm:pb-24 lg:pb-28"
    >
      <Container>
        {/* Top Magazine Masthead Bar */}
        <div
          data-bc-cover-meta
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary"
        >
          <span className="inline-flex items-center gap-2.5">
            <span className="text-accent-crimson">{cover.sectionIndex}</span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span>{cover.sectionLabel}</span>
          </span>

          <span className="text-text-primary">{cover.volumeLabel}</span>

          <span className="hidden text-text-secondary/80 md:inline">
            {cover.issueMeta}
          </span>
        </div>

        {/* Cover Editorial Composition — Layered Photo + Overlapping Display Type */}
        <div className="relative mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Primary Wide Cover Photograph */}
          <div className="relative lg:col-span-9 lg:col-start-4">
            <EditorialImage
              asset={cover.coverPhoto}
              aspectClassName="aspect-[16/10] sm:aspect-[16/9]"
              sizes="(min-width: 1024px) 72vw, 100vw"
              parallaxSpeed={-24}
              imgClassName="brightness-[0.82] contrast-[1.08]"
            />

            {/* Subtle dark scrim along left edge so overlapping white/crimson headline stays ultra-legible */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-bg-primary/90 via-bg-primary/45 to-transparent lg:block"
            />
          </div>

          {/* Oversized Magazine Cover Headline overlapping the hero frame */}
          <div className="relative z-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-8 lg:grid lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-crimson">
                {cover.volumeLabel}
              </p>
              <h2
                id="beyond-code-heading"
                className="font-display text-[clamp(3rem,8.2vw,7.5rem)] uppercase leading-[0.9] tracking-[0.02em]"
              >
                <span className="block overflow-hidden pb-[0.04em] text-text-primary">
                  <span data-bc-cover-line className="block">
                    {cover.headlineLine1}
                  </span>
                </span>
                <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
                  <span data-bc-cover-line className="block">
                    {cover.headlineLine2}
                  </span>
                </span>
              </h2>
            </div>
          </div>

          {/* Supporting Editorial Copy + Secondary Layered Cutout */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 lg:col-span-12 lg:mt-4 lg:items-end">
            <div
              data-bc-cover-copy
              className="border-l-2 border-accent-crimson pl-5 sm:col-span-7 lg:col-span-5"
            >
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-text-primary/95">
                {cover.supportingCopy}
              </p>
              {/* <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                FIVE EDITORIAL SPREADS // PERSPECTIVES // SOUNDTRACK
              </p> */}
            </div>

            {/* Compact Issue Index Strip */}
            <ol
              aria-label="Magazine spreads in this edition"
              className="flex flex-wrap gap-x-6 gap-y-2.5 sm:col-span-5 sm:justify-end lg:col-span-7"
            >
              {ISSUE_INDEX.map((item) => (
                <li
                  key={item.num}
                  className="inline-flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary"
                >
                  <span className="text-accent-crimson">{item.num}</span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </header>
  );
}
