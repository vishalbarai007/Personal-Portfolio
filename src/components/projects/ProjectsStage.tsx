"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initProjectsAnimations } from "@/animations/projectsAnimations";

interface ProjectsStageProps {
  children: ReactNode;
}

/**
 * Thin client wrapper for Chapter 03 (Selected Projects).
 * Uses natural document scrolling (no fixed 100vh or pinning) layered cleanly at z-20.
 */
export function ProjectsStage({ children }: ProjectsStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initProjectsAnimations(sectionRef.current);
    return cleanup;
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-20 w-full border-b border-border-subtle bg-bg-primary text-text-primary"
    >
      {children}
    </section>
  );
}
