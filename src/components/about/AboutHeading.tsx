interface AboutHeadingProps {
  sectionIndex: string;
  sectionLabel: string;
  headlineLine1: string;
  headlineLine2Prefix: string;
  headlineLine2Accent: string;
}

/**
 * Top chapter kicker with full-width hairline divider and oversized Anton headline.
 */
export function AboutHeading({
  sectionIndex,
  sectionLabel,
  headlineLine1,
  headlineLine2Prefix,
  headlineLine2Accent,
}: AboutHeadingProps) {
  return (
    <header>
      <div className="flex items-center gap-4 sm:gap-6">
        <p
          data-about-label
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
          data-about-divider
          className="block h-px flex-1 bg-border-subtle"
        />
      </div>

      <h2 className="mt-10 font-display text-[clamp(2.65rem,7.2vw,6.75rem)] uppercase leading-[0.94] tracking-[0.02em] text-text-primary sm:mt-12 lg:mt-14">
        <span className="block overflow-hidden pb-[0.05em]">
          <span data-about-headline-line className="block">
            {headlineLine1}
          </span>
        </span>
        <span className="mt-1 block overflow-hidden pb-[0.05em] sm:mt-2">
          <span data-about-headline-line className="block">
            {headlineLine2Prefix}
            <span className="text-accent-crimson">{headlineLine2Accent}</span>
          </span>
        </span>
      </h2>
    </header>
  );
}
