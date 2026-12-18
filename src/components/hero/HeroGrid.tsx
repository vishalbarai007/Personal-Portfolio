/**
 * Subtle pure-CSS editorial vertical grid positioned behind hero content.
 * Adapts column density cleanly across mobile, tablet, and desktop viewports.
 */
export function HeroGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] mx-auto grid h-full w-full grid-cols-3 px-[clamp(1.25rem,4.5vw,4.5rem)] sm:grid-cols-4 lg:grid-cols-6"
    >
      <span
        data-hero-grid-line
        className="h-full border-l border-text-primary/[0.045]"
      />
      <span
        data-hero-grid-line
        className="h-full border-l border-text-primary/[0.045]"
      />
      <span
        data-hero-grid-line
        className="h-full border-x border-text-primary/[0.045] sm:border-r-0"
      />
      <span
        data-hero-grid-line
        className="hidden h-full border-x border-text-primary/[0.045] sm:block lg:border-r-0"
      />
      <span
        data-hero-grid-line
        className="hidden h-full border-l border-text-primary/[0.045] lg:block"
      />
      <span
        data-hero-grid-line
        className="hidden h-full border-x border-text-primary/[0.045] lg:block"
      />
    </div>
  );
}
