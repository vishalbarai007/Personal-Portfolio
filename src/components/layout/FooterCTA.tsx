"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { isReducedMotionPreferred } from "@/animations/menuAnimations";
import { FOOTER_CONTENT, SOCIAL_LINKS } from "@/data/navigation";

/**
 * Supporting editorial copy and primary collaboration CTA for the Footer chapter.
 * Automatically switches from #contact to a verified mailto: link once configured.
 */
export function FooterCTA() {
  const configuredEmail = SOCIAL_LINKS.find(
    (item) => item.id === "email" && Boolean(item.href),
  )?.href;

  const ctaHref = configuredEmail ?? FOOTER_CONTENT.ctaFallbackHref;
  const isAnchorLink = ctaHref.startsWith("#");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isAnchorLink) {
      return;
    }

    const targetId = ctaHref.slice(1);
    const targetElement = document.getElementById(targetId);
    if (!targetElement) {
      return;
    }

    event.preventDefault();
    targetElement.scrollIntoView({
      behavior: isReducedMotionPreferred() ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", ctaHref);
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-end">
      <p
        data-footer-copy
        className="max-w-lg text-[length:var(--text-body-lg)] leading-[1.6] text-text-secondary md:col-span-6 lg:col-span-5"
      >
        {FOOTER_CONTENT.supportingCopy}
      </p>

      <div
        data-footer-cta
        className="md:col-span-6 md:flex md:justify-end lg:col-span-7"
      >
        <a
          href={ctaHref}
          onClick={handleClick}
          className="crimson-wipe-cta group inline-flex min-h-[56px] w-full items-center justify-between gap-6 border border-border-strong bg-transparent px-6 py-4 font-mono text-[var(--text-label)] font-medium uppercase tracking-[0.2em] text-text-primary hover:border-accent-crimson sm:w-auto sm:min-w-[290px] sm:px-8"
        >
          <span aria-hidden="true" className="crimson-wipe-cta-bg" />
          <span className="relative z-10">{FOOTER_CONTENT.ctaLabel}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="crimson-wipe-cta-arrow editorial-motion relative z-10 h-4 w-4 text-accent-crimson group-hover:text-text-primary"
          />
        </a>
      </div>
    </div>
  );
}
