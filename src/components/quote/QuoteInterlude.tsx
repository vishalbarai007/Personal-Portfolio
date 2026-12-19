"use client";

import { useEffect, useRef } from "react";
import { initQuoteAnimations } from "@/animations/quoteAnimations";
import { Container } from "@/components/ui/Container";
import { QUOTE_DATA } from "@/data/quoteData";

/**
 * Quote Interlude — Standalone minimal editorial pause positioned between
 * Contact and Footer. Centered true-italic typography contrasts deliberately
 * with the portfolio's predominantly left-aligned editorial rhythm.
 */
export function QuoteInterlude() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initQuoteAnimations(sectionRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quote-interlude"
      aria-label="Closing thought"
      className="relative z-40 border-t border-b border-border-subtle bg-bg-secondary py-28 sm:py-36 lg:py-44"
    >
      <Container>
        <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {QUOTE_DATA.label ? (
            <p
              data-quote-label
              className="font-mono text-[10px] uppercase tracking-[0.24em] text-text-secondary sm:text-[11px]"
            >
              {QUOTE_DATA.label}
            </p>
          ) : null}

          <span
            aria-hidden="true"
            className="my-7 block h-px w-10 bg-border-strong"
          />

          <blockquote
            data-quote-text
            className="font-sans text-[clamp(1.5rem,3.3vw,2.65rem)] font-light italic leading-[1.38] tracking-[-0.01em] text-text-primary"
          >
            <span className="block sm:whitespace-nowrap">
              {QUOTE_DATA.line1}
            </span>
            <span className="mt-1 block sm:whitespace-nowrap">
              {QUOTE_DATA.line2}
            </span>
          </blockquote>

          <figcaption
            data-quote-author
            className="mt-9 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent-crimson sm:text-xs"
          >
            <cite className="not-italic">{QUOTE_DATA.author}</cite>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
