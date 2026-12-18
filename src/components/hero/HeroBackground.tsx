import Image from "next/image";
import type { HeroBackgroundConfig } from "@/types";
import { cn } from "@/lib/utils";

interface HeroBackgroundProps {
  background: HeroBackgroundConfig;
  hasBackgroundImage: boolean;
}

/**
 * Full-bleed monochrome hero photography layer with dark contrast overlay,
 * soft vignette, and lightweight film grain. Falls back cleanly to a moody
 * studio monochrome backdrop until `public/images/hero-background.jpg` is provided.
 */
export function HeroBackground({
  background,
  hasBackgroundImage,
}: HeroBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Scroll-linked parallax wrapper (isolated from entrance scale tween) */}
      <div
        data-hero-bg-parallax
        className="absolute -inset-y-[10%] inset-x-0 will-change-transform"
      >
        {/* Entrance scale wrapper (1.08 -> 1) */}
        <div
          data-hero-bg-scale
          className="relative h-full w-full will-change-transform"
        >
          {hasBackgroundImage ? (
            <Image
              src={background.src}
              alt={background.alt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              quality={85}
              className={cn(
                "object-cover grayscale contrast-[1.15] brightness-[0.82]",
                background.objectPositionClassName,
              )}
            />
          ) : (
            <div className="hero-fallback-canvas h-full w-full" />
          )}
        </div>
      </div>

      {/* Directional contrast scrim + vignette */}
      <div
        data-hero-overlay
        className="hero-atmosphere-overlay absolute inset-0"
      />

      {/* Ultra-subtle film grain */}
      <div className="hero-film-grain absolute inset-0 opacity-[0.032]" />
    </div>
  );
}
