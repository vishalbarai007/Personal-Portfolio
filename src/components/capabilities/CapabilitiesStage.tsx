"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initCapabilitiesAnimations } from "@/animations/capabilitiesAnimations";

interface CapabilitiesStageProps {
  children: ReactNode;
}

/**
 * Thin client wrapper for Chapter 02 (Capabilities).
 * Uses an opaque full-width surface layered above About (z-20) so it smoothly
 * covers About on desktop scroll while remaining natural vertical flow on mobile.
 */
export function CapabilitiesStage({ children }: CapabilitiesStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initCapabilitiesAnimations(sectionRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative z-20 w-full border-t border-b border-border-subtle bg-bg-primary text-text-primary lg:min-h-[100svh] lg:shadow-[0_-24px_64px_rgba(0,0,0,0.72)]"
    >
      {children}
    </section>
  );
}
