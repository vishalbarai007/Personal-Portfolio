interface ProjectsHeaderProps {
  sectionIndex: string;
  sectionLabel: string;
  headlineLine1: string;
  headlineLine2: string;
  introDescription: string;
}

/**
 * Editorial introduction header for Chapter 03 (Selected Works).
 */
export function ProjectsHeader({
  sectionIndex,
  sectionLabel,
  headlineLine1,
  headlineLine2,
  introDescription,
}: ProjectsHeaderProps) {
  return (
    <header>
      <div className="flex items-center gap-4 sm:gap-6">
        <p
          data-projects-label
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
          data-projects-divider
          className="block h-px flex-1 bg-border-subtle"
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="font-display text-[clamp(2.85rem,7.8vw,7.25rem)] uppercase leading-[0.92] tracking-[0.02em] lg:col-span-8">
          <span className="block overflow-hidden pb-[0.04em] text-text-primary">
            <span data-projects-headline-line className="block">
              {headlineLine1}
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
            <span data-projects-headline-line className="block">
              {headlineLine2}
            </span>
          </span>
        </h2>

        <p
          data-projects-intro
          className="max-w-md border-l border-border-subtle pl-5 text-[length:var(--text-body-md)] leading-[1.7] text-text-secondary sm:text-[1.0625rem] lg:col-span-4 lg:pl-6"
        >
          {introDescription}
        </p>
      </div>
    </header>
  );
}
