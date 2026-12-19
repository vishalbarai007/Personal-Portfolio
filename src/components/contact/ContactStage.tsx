"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initContactAnimations } from "@/animations/contactAnimations";

interface ContactStageProps {
  children: ReactNode;
}

/**
 * Final main-content chapter (`#contact`) entering as an overlapping chapter
 * above `#resume` (`z-40`) on desktop while flowing naturally on tablet/mobile.
 */
export function ContactStage({ children }: ContactStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initContactAnimations(sectionRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-40 border-t border-border-subtle bg-bg-primary text-text-primary lg:-mt-10 lg:shadow-[0_-32px_90px_rgba(0,0,0,0.9)]"
    >
      <div
        data-contact-panel
        className="flex min-h-[82svh] flex-col justify-between pt-20 pb-8 sm:pt-24 sm:pb-10 lg:min-h-[92svh] lg:pt-28 lg:pb-12"
      >
        {children}
      </div>
    </section>
  );
}
