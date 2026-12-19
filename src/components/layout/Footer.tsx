"use client";

import { useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { initFooterAnimations } from "@/animations/footerAnimations";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";
import { Container } from "@/components/ui/Container";
import { FOOTER_DATA } from "@/data/footerData";

function isValidHref(href: string | null, isExternal: boolean): href is string {
  if (!href) {
    return false;
  }
  if (!isExternal) {
    return href.startsWith("mailto:") && href.length > 7;
  }
  try {
    const parsed = new URL(href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Redesigned Minimal Editorial Footer ("THE NEXT CHAPTER.").
 * Serves as the quiet closing signature at the bottom of the portfolio
 * without repeating the Contact section's invitation or email CTA.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initFooterAnimations(footerRef.current);
    return () => {
      cleanup();
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: isReducedMotionPreferred() ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", "#home");
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative z-40 bg-bg-secondary text-text-primary"
    >
      <Container className="pb-10 pt-14 sm:pb-12 sm:pt-16 lg:pb-14 lg:pt-20">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
          <p
            data-footer-meta
            className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
          >
            {FOOTER_DATA.topLeftLabel}
          </p>

          <p
            data-footer-meta
            className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
          >
            {FOOTER_DATA.location}
          </p>
        </div>

        {/* Main Editorial Closing Headline (Dominant, left-aligned, compact vertical footprint) */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h2 className="font-display text-[clamp(3.25rem,8.4vw,7.25rem)] uppercase leading-[0.9] tracking-[0.02em]">
            <span className="block overflow-hidden pb-[0.04em] text-text-primary">
              <span data-footer-headline-line className="block">
                {FOOTER_DATA.headlineLine1}
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
              <span data-footer-headline-line className="block">
                {FOOTER_DATA.headlineLine2}
              </span>
            </span>
          </h2>
        </div>

        {/* Navigation Utility Row + Minimal Social Entries */}
        <div
          data-footer-row
          className="border-t border-border-subtle py-6 sm:py-7"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
              {FOOTER_DATA.exploreLabel}
            </p>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group editorial-transition inline-flex min-h-[40px] w-fit cursor-pointer items-center gap-2 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-primary hover:text-accent-crimson"
            >
              <span>{FOOTER_DATA.backToTopLabel}</span>
              <ArrowUp
                aria-hidden="true"
                className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:-translate-y-1"
              />
            </button>
          </div>

          {/* Strictly GitHub, LinkedIn, Email — non-clickable SOON placeholders until configured */}
          <ul
            aria-label="Social and direct links"
            className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-border-subtle/70 pt-6"
          >
            {FOOTER_DATA.socials.map((item) => {
              const configured = isValidHref(item.href, item.isExternal);

              return (
                <li key={item.id}>
                  {configured ? (
                    <a
                      href={item.href}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={
                        item.isExternal ? "noopener noreferrer" : undefined
                      }
                      className="group editorial-transition inline-flex min-h-[36px] items-center gap-1.5 border-b border-transparent pb-0.5 font-mono text-xs uppercase tracking-[0.18em] text-text-primary hover:border-accent-crimson hover:text-accent-crimson"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[36px] items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-text-primary/85">
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-border-strong"
                      >
                        —
                      </span>
                      <span className="text-[10px] tracking-[0.2em] text-text-secondary/75">
                        {item.placeholderLabel}
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Copyright Row */}
        <div
          data-footer-row
          className="flex flex-col gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
            &copy; {FOOTER_DATA.copyrightYear} {FOOTER_DATA.ownerName}
          </p>

          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/85">
            {FOOTER_DATA.closingSignature}
          </p>
        </div>
      </Container>
    </footer>
  );
}
