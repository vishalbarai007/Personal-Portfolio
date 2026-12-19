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
 * Final Editorial Footer — Oversized Personal Signature ("VISHAL BARAI").
 *
 * Compact top editorial metadata, `THE NEXT CHAPTER.`, minimal social links,
 * and copyright sit above a massive translucent vertical-gradient wordmark
 * anchored flush to the bottom boundary of the document.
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
      className="relative z-40 overflow-hidden bg-primary pb-0 text-text-primary"
    >

      {/* Main Visual Feature — Oversized Bottom-Anchored Personal Signature */}
      <div className="w-full overflow-hidden px-3 pb-0 sm:px-5 lg:px-6 ">
        <p
          data-footer-signature
          aria-hidden="true"
          className="footer-signature-wordmark m-0 block w-full select-none text-center font-display text-[23.5vw] uppercase leading-[0.94] tracking-[-0.015em] sm:whitespace-nowrap sm:text-[17.4vw] sm:leading-[0.79] lg:text-[clamp(8.5rem,17.4vw,19rem)] lg:leading-[0.78]"
        >
          {FOOTER_DATA.signatureName}
        </p>
      </div>
    </footer>
  );
}
