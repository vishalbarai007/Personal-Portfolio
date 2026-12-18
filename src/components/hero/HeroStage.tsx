"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initHeroAnimations } from "@/animations/heroAnimations";

interface HeroStageProps {
  children: ReactNode;
}

/**
 * Thin client wrapper attaching GSAP entrance and scroll-scrub choreography
 * to Chapter 00 while keeping hero markup Server Component rendered.
 */
export function HeroStage({ children }: HeroStageProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initHeroAnimations(heroRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative z-0 flex h-[100svh] min-h-[640px] w-full flex-col overflow-hidden border-b border-border-subtle bg-bg-primary sm:min-h-[700px] lg:sticky lg:top-0"
    >
      {children}
    </section>
  );
}
