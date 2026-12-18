interface HeroLocationProps {
  location: string;
}

/**
 * Bottom-left editorial location indicator.
 */
export function HeroLocation({ location }: HeroLocationProps) {
  return (
    <p
      data-hero-location
      className="inline-flex shrink-0 items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-primary/90 sm:gap-3 sm:text-sm lg:text-[15px]"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 shrink-0 bg-accent-crimson"
      />
      <span>{location}</span>
    </p>
  );
}
