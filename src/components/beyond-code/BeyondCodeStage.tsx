"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initBeyondCodeAnimations } from "@/animations/beyondCodeAnimations";

interface BeyondCodeStageProps {
  children: ReactNode;
}

/**
 * Thin client island mounting the hybrid GSAP ScrollTrigger choreography for
 * Module 09 (Beyond Code — VOL. 01 The Human Edition) without preventing
 * Server Component rendering of magazine spreads.
 */
export function BeyondCodeStage({ children }: BeyondCodeStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initBeyondCodeAnimations(sectionRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beyond-code"
      aria-labelledby="beyond-code-heading"
      className="relative z-20 border-b border-border-subtle bg-bg-primary"
    >
      {children}
    </section>
  );
}
