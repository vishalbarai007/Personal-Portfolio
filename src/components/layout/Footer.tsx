"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { initFooterAnimations } from "@/animations/footerAnimations";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";
import { FooterCTA } from "@/components/layout/FooterCTA";
import { FooterHeadline } from "@/components/layout/FooterHeadline";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { FOOTER_CONTENT } from "@/data/navigation";

/**
 * Editorial closing chapter (~80svh minimum on desktop, naturally flexible on mobile).
 * Driven by oversized Anton typography, subtle crimson emphasis, and GSAP ScrollTrigger reveals.
 */
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initFooterAnimations(footerRef.current);
    return cleanup;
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
      className="relative flex flex-col justify-between border-t border-border-subtle bg-bg-primary text-text-primary lg:min-h-[80svh]"
    >
      {/* Top Meta Area */}
      <div className="mx-auto flex w-full max-w-[var(--container-max-width)] items-center justify-between gap-4 px-[clamp(1.25rem,4.5vw,4.5rem)] pt-10 sm:pt-14">
        <p
          data-footer-meta
          className="inline-flex items-center gap-3 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
        >
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-5 bg-accent-crimson"
          />
          <span>{FOOTER_CONTENT.topLeftLabel}</span>
        </p>

        <p
          data-footer-meta
          className="font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
        >
          {FOOTER_CONTENT.topRightLabel}
        </p>
      </div>

      {/* Main Typographic Stage & Primary CTA */}
      <div className="mx-auto my-auto w-full max-w-[var(--container-max-width)] px-[clamp(1.25rem,4.5vw,4.5rem)] py-16 sm:py-20 lg:py-24">
        <FooterHeadline />
        <FooterCTA />
      </div>

      {/* Bottom Bar — Social Links, Back to Top, Copyright */}
      <div className="mx-auto w-full max-w-[var(--container-max-width)] px-[clamp(1.25rem,4.5vw,4.5rem)] pb-8 sm:pb-10">
        <span
          aria-hidden="true"
          data-footer-rule
          className="block h-px w-full bg-border-subtle"
        />

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div data-footer-bottom>
            <SocialLinks showPlaceholderBadge />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 md:justify-end">
            <button
              type="button"
              data-footer-bottom
              onClick={handleBackToTop}
              className="group editorial-transition inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary"
            >
              <span>{FOOTER_CONTENT.backToTopLabel}</span>
              <ArrowUp
                aria-hidden="true"
                className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:-translate-y-1"
              />
            </button>

            <p
              data-footer-bottom
              className="font-mono text-[var(--text-label)] uppercase tracking-[0.16em] text-text-secondary/80"
            >
              &copy; 2026 {FOOTER_CONTENT.copyrightPlaceholder}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
