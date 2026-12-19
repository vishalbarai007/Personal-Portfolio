"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { initResumeAnimations } from "@/animations/resumeAnimations";

interface ResumeStageProps {
  children: ReactNode;
}

/**
 * Stacked-panel client wrapper for Chapter 07 (Resume — #resume).
 * Enters cleanly over the closing of Beyond Code on desktop via a higher
 * opaque layer and subtle scrubbed sheet lift, without pinning.
 */
export function ResumeStage({ children }: ResumeStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const cleanup = initResumeAnimations(sectionRef.current);
    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resume"
      aria-labelledby="resume-heading"
      className="relative z-30 border-t border-b border-border-subtle bg-bg-secondary lg:-mt-10 lg:shadow-[0_-32px_84px_rgba(0,0,0,0.85)]"
    >
      <div
        data-resume-panel
        className="flex items-center py-20 sm:py-24 lg:min-h-[88svh] lg:py-24"
      >
        {children}
      </div>
    </section>
  );
}
