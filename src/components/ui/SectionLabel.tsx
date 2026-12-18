import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  index?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Technical monospace section kicker (e.g., "01 // ABOUT ME").
 */
export function SectionLabel({
  index,
  children,
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[var(--text-label)] uppercase tracking-[var(--tracking-label)] text-text-secondary",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-[2px] w-6 bg-accent-crimson"
      />
      {index ? (
        <span className="text-text-primary">{index}</span>
      ) : null}
      {index ? (
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
