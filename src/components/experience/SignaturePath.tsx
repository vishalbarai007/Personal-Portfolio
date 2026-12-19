"use client";

import { useId } from "react";
import { SignaturePen } from "@/components/experience/SignaturePen";
import {
  SIGNATURE_GUIDE_SEGMENTS,
  SIGNATURE_POTRACE_TRANSFORM,
  SIGNATURE_START_POINT,
  SIGNATURE_VERBATIM_INK_D,
  SIGNATURE_VIEWBOX,
} from "@/data/signatureGeometry";
import { cn } from "@/lib/utils";

interface SignaturePathProps {
  /** Renders the full signature immediately without progressive mask clipping */
  staticComplete?: boolean;
  /** Applies subtle optical weight increase for the Phase 5 centerpiece mark */
  bolder?: boolean;
  /** Renders the live drawing dot + tangent-following pen nib inside SVG space */
  showPen?: boolean;
  /** Accessible label for non-decorative instances */
  ariaLabel?: string;
  decorative?: boolean;
  className?: string;
}

/**
 * Inline SVG rendering the exact verbatim potrace silhouette from
 * `public/images/Vishal-signature.svg` (`fillRule="evenodd"`).
 *
 * When `staticComplete` is false, a scoped `<mask>` driven by the three exact
 * writing-order guide paths (`v`, `idot`, `ishal`) progressively reveals the
 * authentic handwritten strokes via `stroke-dasharray` / `stroke-dashoffset`.
 */
export function SignaturePath({
  staticComplete = false,
  bolder = false,
  showPen = false,
  ariaLabel = "Vishal Barai handwritten signature timeline",
  decorative = false,
  className,
}: SignaturePathProps) {
  const rawId = useId();
  const maskId = `sig-mask-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox={SIGNATURE_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : ariaLabel}
      aria-hidden={decorative ? "true" : undefined}
      className={cn("block h-full w-full overflow-visible select-none", className)}
    >
      {!staticComplete ? (
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1920"
            height="1080"
          >
            <rect x="0" y="0" width="1920" height="1080" fill="#000000" />
            {SIGNATURE_GUIDE_SEGMENTS.map((segment) => (
              <path
                key={segment.id}
                data-signature-guide-seg={segment.id}
                d={segment.d}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={segment.maskStrokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </mask>
        </defs>
      ) : null}

      {/* Exact verbatim potrace silhouette from public/images/Vishal-signature.svg.
          Mask MUST sit on an outer untransformed <g> so maskUnits="userSpaceOnUse"
          matches the 1920x1080 viewBox coordinate space of the guide paths. */}
      <g mask={staticComplete ? undefined : `url(#${maskId})`}>
        <g transform={SIGNATURE_POTRACE_TRANSFORM}>
          <path
            d={SIGNATURE_VERBATIM_INK_D}
            fill="#F4F2F0"
            fillRule="evenodd"
            stroke={bolder ? "#F4F2F0" : "none"}
            strokeWidth={bolder ? 22 : 0}
            strokeLinejoin="round"
          />
        </g>
      </g>

      {showPen ? (
        <SignaturePen
          initialX={SIGNATURE_START_POINT.x}
          initialY={SIGNATURE_START_POINT.y}
        />
      ) : null}
    </svg>
  );
}
