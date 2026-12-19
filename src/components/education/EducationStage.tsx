"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initEducationAnimations } from "@/animations/educationAnimations";

interface EducationStageProps {
  children: ReactNode;
}

/**
 * Thin client wrapper attaching natural scroll-triggered GSAP animations
 * to Chapter 05 (Education) while keeping markup and content server-rendered.
 */
export function EducationStage({ children }: EducationStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initEducationAnimations(sectionRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-labelledby="education-heading"
      className="relative z-20 border-b border-border-subtle bg-bg-primary py-[var(--section-padding-block)]"
    >
      {children}
    </section>
  );
}
