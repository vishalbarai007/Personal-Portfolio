import { FOOTER_CONTENT } from "@/data/navigation";

/**
 * Oversized editorial closing headline with masked word spans prepared
 * for GSAP ScrollTrigger line/word reveal choreography.
 */
export function FooterHeadline() {
  const primaryWords = FOOTER_CONTENT.headlinePrimary.split(" ");
  const accentWords = FOOTER_CONTENT.headlineAccent.split(" ");

  return (
    <h2
      aria-label={`${FOOTER_CONTENT.headlinePrimary} ${FOOTER_CONTENT.headlineAccent}`}
      className="font-display text-[clamp(3.25rem,11.2vw,10.5rem)] uppercase leading-[0.92] tracking-[0.015em]"
    >
      <span className="block text-text-primary">
        {primaryWords.map((word, index) => (
          <span
            key={`primary-${word}-${index}`}
            className="mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0"
          >
            <span data-footer-word className="inline-block pb-[0.04em]">
              {word}
            </span>
          </span>
        ))}
      </span>

      <span className="mt-1 block text-accent-crimson sm:mt-2">
        {accentWords.map((word, index) => (
          <span
            key={`accent-${word}-${index}`}
            className="mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0"
          >
            <span data-footer-word className="inline-block pb-[0.04em]">
              {word}
            </span>
          </span>
        ))}
      </span>
    </h2>
  );
}
