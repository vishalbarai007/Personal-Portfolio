import { ExperienceTooltip } from "@/components/experience/ExperienceTooltip";
import {
  SIGNATURE_FALLBACK_WAYPOINTS,
  SIGNATURE_HEIGHT,
  SIGNATURE_WIDTH,
} from "@/data/signatureGeometry";
import type { SignatureMilestone } from "@/types";
import { cn } from "@/lib/utils";

interface ExperienceMilestoneProps {
  milestone: SignatureMilestone;
  /** Render fully visible immediately (used for reduced-motion or static views) */
  forceVisible?: boolean;
}

/**
 * Anchors a milestone dot + hairline connector + compact editorial tooltip to
 * its exact normalized coordinate on the 1920x1080 signature canvas.
 *
 * Initial coordinates come from `SIGNATURE_FALLBACK_WAYPOINTS` for instant
 * SSR alignment and are refined dynamically via `getPointAtLength()` on mount.
 */
export function ExperienceMilestone({
  milestone,
  forceVisible = false,
}: ExperienceMilestoneProps) {
  const fallback = SIGNATURE_FALLBACK_WAYPOINTS[milestone.id] ?? {
    x: 118,
    y: 128,
  };
  const leftPercent = (fallback.x / SIGNATURE_WIDTH) * 100;
  const topPercent = (fallback.y / SIGNATURE_HEIGHT) * 100;

  return (
    <div
      data-milestone-node={milestone.id}
      data-milestone-progress={milestone.progress}
      data-milestone-initial={milestone.isInitial ? "true" : "false"}
      style={{
        left: `${leftPercent.toFixed(3)}%`,
        top: `${topPercent.toFixed(3)}%`,
      }}
      className={cn(
        "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2",
        milestone.isInitial ? "z-20" : "z-10",
      )}
    >
      {/* Pure white milestone dot locked directly onto the SVG path */}
      <span
        data-milestone-dot
        aria-hidden="true"
        style={forceVisible ? { opacity: 1 } : undefined}
        className="relative block h-2.5 w-2.5 rounded-full bg-text-primary"
      />

      {/* Connector + Compact Editorial Tooltip oriented to avoid obscuring strokes */}
      <div
        data-milestone-tooltip
        style={forceVisible ? { opacity: 1 } : undefined}
        className={cn(
          "absolute flex items-center gap-2.5",
          milestone.placement === "right" &&
            "left-full top-1/2 -translate-y-1/2 flex-row pl-2",
          milestone.placement === "top" &&
            "bottom-full left-1/2 -translate-x-1/2 flex-col-reverse pb-2",
          milestone.placement === "bottom" &&
            "top-full left-1/2 -translate-x-1/2 flex-col pt-2",
        )}
      >
        {/* Subtle architectural hairline connector */}
        <span
          aria-hidden="true"
          className={cn(
            "block shrink-0 bg-border-strong",
            milestone.placement === "right" && "h-px w-5 sm:w-6",
            (milestone.placement === "top" ||
              milestone.placement === "bottom") &&
              "h-5 w-px sm:h-6",
          )}
        />

        <ExperienceTooltip milestone={milestone} />
      </div>
    </div>
  );
}
