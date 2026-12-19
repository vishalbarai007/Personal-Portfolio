interface EducationHeaderProps {
  sectionIndex: string;
  sectionLabel: string;
  rightLabel: string;
  headlineLine1: string;
  headlineLine2: string;
  introSentence: string;
}

/**
 * Swiss-editorial opening composition for Chapter 05 (Education — The Foundation).
 */
export function EducationHeader({
  sectionIndex,
  sectionLabel,
  rightLabel,
  headlineLine1,
  headlineLine2,
  introSentence,
}: EducationHeaderProps) {
  return (
    <header>
      {/* Top Swiss metadata rule: Left `05 / THE FOUNDATION` — hairline — Right `EDUCATION` */}
      <div className="flex items-center gap-4 sm:gap-6">
        <p
          data-education-meta-left
          className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
        >
          <span className="text-accent-crimson">{sectionIndex}</span>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <span>{sectionLabel}</span>
        </p>

        <span
          aria-hidden="true"
          data-education-meta-divider
          className="block h-px flex-1 bg-border-subtle"
        />

        <p
          data-education-meta-right
          className="shrink-0 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
        >
          {rightLabel}
        </p>
      </div>

      {/* Oversized Two-Line Headline + Asymmetric Supporting Statement */}
      <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2
          id="education-heading"
          className="font-display text-[clamp(3.15rem,8.4vw,7.75rem)] uppercase leading-[0.91] tracking-[0.02em] lg:col-span-8"
        >
          <span className="block overflow-hidden pb-[0.04em] text-text-primary">
            <span data-education-headline-line className="block">
              {headlineLine1}
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
            <span data-education-headline-line className="block">
              {headlineLine2}
            </span>
          </span>
        </h2>

        <p
          data-education-intro
          className="max-w-md border-l border-border-subtle pl-5 text-[length:var(--text-body-md)] leading-[1.7] text-text-secondary sm:text-[1.0625rem] lg:col-span-4 lg:pl-6"
        >
          {introSentence}
        </p>
      </div>
    </header>
  );
}
