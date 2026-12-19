interface CapabilitiesClosingStatementProps {
  line1: string;
  line2: string;
  line3Prefix: string;
  line3Accent: string;
}

/**
 * Oversized three-line closing typographic manifesto at the end of Chapter 02.
 */
export function CapabilitiesClosingStatement({
  line1,
  line2,
  line3Prefix,
  line3Accent,
}: CapabilitiesClosingStatementProps) {
  return (
    <div data-cap-closing className="mt-16 sm:mt-20 lg:mt-24">
      <p className="font-display text-[clamp(2.35rem,6.4vw,5.75rem)] uppercase leading-[0.94] tracking-[0.02em] text-text-primary">
        <span className="block overflow-hidden pb-[0.04em]">
          <span data-cap-closing-line className="block">
            {line1}
          </span>
        </span>
        <span className="mt-1 block overflow-hidden pb-[0.04em] sm:mt-1.5">
          <span data-cap-closing-line className="block text-text-secondary">
            {line2}
          </span>
        </span>
        <span className="mt-1 block overflow-hidden pb-[0.04em] sm:mt-1.5">
          <span data-cap-closing-line className="block">
            {line3Prefix}
            <span className="text-accent-crimson">{line3Accent}</span>
          </span>
        </span>
      </p>
    </div>
  );
}
