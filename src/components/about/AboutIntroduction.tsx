interface AboutIntroductionProps {
  introLabel: string;
  paragraphs: readonly string[];
}

/**
 * Left-column personal introduction with clean editorial measure and muted label.
 */
export function AboutIntroduction({
  introLabel,
  paragraphs,
}: AboutIntroductionProps) {
  return (
    <div className="flex flex-col">
      <p
        data-about-intro-item
        className="inline-flex items-center gap-3 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
      >
        <span
          aria-hidden="true"
          className="inline-block h-[2px] w-5 bg-accent-crimson"
        />
        <span>{introLabel}</span>
      </p>

      <div className="mt-7 max-w-[38rem] space-y-6 sm:mt-8">
        {paragraphs.map((paragraph, index) => (
          <p
            key={`about-paragraph-${index}`}
            data-about-intro-item
            className={
              index === 0
                ? "text-[length:var(--text-body-lg)] leading-[1.7] text-text-primary"
                : "text-[length:var(--text-body-md)] leading-[1.75] text-text-secondary sm:text-[1.0625rem]"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
