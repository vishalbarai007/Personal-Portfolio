interface CapabilitiesHeaderProps {
  sectionIndex: string;
  sectionLabel: string;
  sectionSubtitle: string;
  headlineLine1: string;
  headlineLine2Prefix: string;
  headlineLine2Accent: string;
  headlineLine2Suffix: string;
  introDescription: string;
}

/**
 * Editorial introduction header for Chapter 02 (Capabilities / The Toolkit).
 */
export function CapabilitiesHeader({
  sectionIndex,
  sectionLabel,
  sectionSubtitle,
  headlineLine1,
  headlineLine2Prefix,
  headlineLine2Accent,
  headlineLine2Suffix,
  introDescription,
}: CapabilitiesHeaderProps) {
  return (
    <header>
      <div className="flex items-center gap-4 sm:gap-6">
        <p
          data-cap-label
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
          data-cap-divider
          className="block h-px flex-1 bg-border-subtle"
        />

        <p
          data-cap-subtitle
          className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary/80 md:block"
        >
          {sectionSubtitle}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="font-display text-[clamp(2.65rem,7.2vw,6.75rem)] uppercase leading-[0.94] tracking-[0.02em] text-text-primary lg:col-span-8">
          <span className="block overflow-hidden pb-[0.05em]">
            <span data-cap-headline-line className="block">
              {headlineLine1}
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.05em] sm:mt-2">
            <span data-cap-headline-line className="block">
              {headlineLine2Prefix}
              <span className="text-accent-crimson">{headlineLine2Accent}</span>
              {headlineLine2Suffix}
            </span>
          </span>
        </h2>

        <p
          data-cap-intro
          className="max-w-md border-l border-border-subtle pl-5 text-[length:var(--text-body-md)] leading-[1.7] text-text-secondary sm:text-[1.0625rem] lg:col-span-4 lg:pl-6"
        >
          {introDescription}
        </p>
      </div>
    </header>
  );
}
