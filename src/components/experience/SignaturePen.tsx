import type { FC } from "react";

interface SignaturePenProps {
  /** Initial SVG coordinates before GSAP updates position along the path */
  initialX: number;
  initialY: number;
}

/**
 * Active drawing dot + elegant fountain-pen nib rendered directly inside the
 * 1920x1080 signature SVG coordinate system so position and tangent rotation
 * stay pixel-locked to `getPointAtLength()` across resizing, panning, and zoom.
 */
export const SignaturePen: FC<SignaturePenProps> = ({ initialX, initialY }) => {
  return (
    <g
      data-signature-pen-pos
      transform={`translate(${initialX}, ${initialY})`}
      aria-hidden="true"
    >
      {/* Primary pure white drawing dot (no red border or halo) */}
      <circle
        data-signature-dot
        cx="0"
        cy="0"
        r="8.5"
        fill="#F4F2F0"
      />

      {/* Tangent-rotated pen nib assembly positioned just beside the drawing dot */}
      <g data-signature-pen-nib transform="rotate(0)">
        {/* Subtle ink-thread connector from dot center to nib tip */}
        <line
          x1="8"
          y1="-4"
          x2="20"
          y2="-12"
          stroke="#F4F2F0"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Minimalist architectural fountain-pen nib tilted cleanly above the stroke */}
        <g transform="translate(20, -12) rotate(-36)">
          {/* Nib body */}
          <path
            d="M 0 0 L 22 -14 L 78 -11 L 84 0 L 78 11 L 22 14 Z"
            fill="#101014"
            stroke="#F4F2F0"
            strokeWidth="2.4"
            strokeLinejoin="miter"
          />
          {/* Center ink slit */}
          <line
            x1="3"
            y1="0"
            x2="38"
            y2="0"
            stroke="#F4F2F0"
            strokeWidth="1.6"
            strokeOpacity="0.85"
          />
          {/* Breather hole */}
          <circle
            cx="42"
            cy="0"
            r="3.4"
            fill="#B91F32"
          />
          {/* Crimson architectural collar band */}
          <rect
            x="76"
            y="-12"
            width="10"
            height="24"
            fill="#B91F32"
          />
          {/* Tail barrel hint */}
          <path
            d="M 86 -10 L 122 -7 L 122 7 L 86 10 Z"
            fill="#101014"
            stroke="#3F3F46"
            strokeWidth="2"
          />
        </g>
      </g>
    </g>
  );
};
