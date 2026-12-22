import Image from "next/image";
import type { EditorialPhotoAsset } from "@/types";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  asset: EditorialPhotoAsset;
  aspectClassName: string;
  sizes: string;
  showCaption?: boolean;
  captionAlign?: "left" | "right";
  clipReveal?: boolean;
  parallaxSpeed?: number;
  className?: string;
  frameClassName?: string;
  imgClassName?: string;
}

/**
 * Sharp, borderless independent-magazine photograph frame with lazy loading,
 * minimal frame-number folio stamp, and optional GSAP clip-reveal / parallax hooks.
 */
export function EditorialImage({
  asset,
  aspectClassName,
  sizes,
  showCaption = true,
  captionAlign = "left",
  clipReveal = false,
  parallaxSpeed,
  className,
  frameClassName,
  imgClassName,
}: EditorialImageProps) {
  return (
    <figure className={cn("group relative m-0", className)}>
      <div
        data-bc-clip-reveal={clipReveal ? "true" : undefined}
        data-bc-parallax={
          parallaxSpeed !== undefined ? String(parallaxSpeed) : undefined
        }
        className={cn(
          "relative w-full overflow-hidden bg-bg-secondary",
          aspectClassName,
          frameClassName,
        )}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          loading="lazy"
          sizes={sizes}
          className={cn(
            "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]",
            imgClassName,
          )}
        />

        {/* Minimalist monochrome frame stamp */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 bg-bg-primary/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-text-primary/85"
        >
          {asset.frameNumber}
        </span>
      </div>

      {showCaption ? (
        <figcaption
          className={cn(
            "mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary/80",
            captionAlign === "right" ? "text-right" : "text-left",
          )}
        >
          {asset.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
