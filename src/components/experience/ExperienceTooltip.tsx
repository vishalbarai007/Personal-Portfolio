import type { SignatureMilestone } from "@/types";
import { cn } from "@/lib/utils";

interface ExperienceTooltipProps {
  milestone: SignatureMilestone;
  className?: string;
}

/**
 * Compact editorial tooltip attached directly to a milestone dot along the
 * signature path (Option A). Deliberately restrained: opaque dark surface,
 * hairline border, crimson accent rule, zero glassmorphism or decorative blur.
 */
export function ExperienceTooltip({
  milestone,
  className,
}: ExperienceTooltipProps) {
  const { index, categoryLabel, title, subtitle, meta, countBadge } =
    milestone;

  return (
    <div
      className={cn(
        "relative w-[11.25rem] text-left sm:w-[12.25rem]",
        className,
      )}
    >
      {/* Category header + optional entry count */}
      <div className="flex items-baseline gap-2">
        <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-accent-crimson">
          {index} / {categoryLabel}
        </p>
        {countBadge ? (
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-secondary">
            [{countBadge}]
          </span>
        ) : null}
      </div>

      {/* Primary experience title */}
      <p className="mt-1 font-display text-[14px] leading-[1.06] tracking-[0.04em] text-text-primary uppercase sm:text-[15px]">
        {title}
      </p>

      {/* Organization / group subtitle */}
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-text-secondary">
        {subtitle}
      </p>

      {meta ? (
        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-text-secondary/70">
          {meta}
        </p>
      ) : null}
    </div>
  );
}
