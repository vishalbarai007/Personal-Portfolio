"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initAboutAnimations } from "@/animations/aboutAnimations";

interface AboutStageProps {
  children: ReactNode;
}

/**
 * Thin client wrapper for Chapter 01 (About).
 * Uses an opaque full-width surface layered above the sticky desktop Hero (z-10)
 * so the About chapter cleanly conceals the Hero on scroll without pinning delays.
 */
export function AboutStage({ children }: AboutStageProps) {
  const aboutRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initAboutAnimations(aboutRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative z-10 w-full border-t border-b border-border-subtle bg-bg-primary text-text-primary lg:min-h-[100svh] lg:shadow-[0_-24px_64px_rgba(0,0,0,0.65)]"
    >
      {children}
    </section>
  );
}
