interface AboutPhilosophyProps {
  prefix: string;
  accent: string;
}

/**
 * Closing oversized editorial statement at the base of the About chapter.
 */
export function AboutPhilosophy({ prefix, accent }: AboutPhilosophyProps) {
  return (
    <div
      data-about-philosophy
      className="mt-16 pt-12 sm:mt-20 sm:pt-14 lg:mt-24 lg:pt-16"
    >
      <span
        aria-hidden="true"
        data-about-philosophy-rule
        className="block h-px w-full bg-border-subtle"
      />

      <blockquote
        data-about-philosophy-text
        className="mt-10 max-w-5xl font-display text-[clamp(2.125rem,5.4vw,4.75rem)] uppercase leading-[0.98] tracking-[0.02em] text-text-primary sm:mt-12"
      >
        <span>{prefix}</span>
        <span className="text-accent-crimson">{accent}</span>
      </blockquote>
    </div>
  );
}
