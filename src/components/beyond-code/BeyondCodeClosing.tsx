import { Fragment } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { BeyondCodeClosingData } from "@/types";
import { cn } from "@/lib/utils";

interface BeyondCodeClosingProps {
  closing: BeyondCodeClosingData;
}

/**
 * Deterministic art-directed offsets & aspect ratios for the 6-frame closing
 * magazine collage across desktop/tablet while stacking cleanly on mobile.
 */
const COLLAGE_SLOTS = [
  {
    wrapper: "col-span-6 sm:col-span-4 lg:col-span-3 lg:mt-8",
    aspect: "aspect-[4/3]",
    parallax: -18,
  },
  {
    wrapper: "col-span-6 sm:col-span-4 lg:col-span-2 lg:mt-0",
    aspect: "aspect-[3/4]",
    parallax: 20,
  },
  {
    wrapper: "col-span-6 sm:col-span-4 lg:col-span-2 lg:mt-14",
    aspect: "aspect-[3/4]",
    parallax: -14,
  },
  {
    wrapper: "col-span-6 sm:col-span-4 lg:col-span-3 lg:mt-4",
    aspect: "aspect-[16/10]",
    parallax: 16,
  },
  {
    wrapper: "col-span-6 sm:col-span-4 lg:col-span-2 lg:mt-10",
    aspect: "aspect-square",
    parallax: -22,
  },
] as const;

/**
 * Magazine Back Cover — "CURIOSITY DOESN'T END AT THE SCREEN."
 * Layered collage drawn from all five spreads framing the bold closing statement.
 */
export function BeyondCodeClosing({ closing }: BeyondCodeClosingProps) {
  const displayPhotos = closing.collagePhotos.slice(0, COLLAGE_SLOTS.length);
  const line1Words = closing.headlineLine1.split(" ");
  const line2Words = closing.headlineLine2.split(" ");

  return (
    <footer
      data-bc-closing
      className="relative overflow-hidden bg-bg-primary py-24 sm:py-32 lg:py-36"
    >
      <Container>
        {/* Layered 5-Spread Photo Collage Strip */}
        <div className="grid grid-cols-12 items-start gap-3 sm:gap-4 lg:gap-5">
          {displayPhotos.map((photo, idx) => {
            const slot = COLLAGE_SLOTS[idx];
            if (!slot) return null;
            return (
              <div
                key={photo.id}
                data-bc-collage-tile
                data-bc-parallax={String(slot.parallax)}
                className={cn("relative overflow-hidden bg-bg-secondary", slot.wrapper)}
              >
                <div className={cn("relative w-full", slot.aspect)}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 24vw, 48vw"
                    className="object-cover opacity-75 grayscale-[25%] contrast-[1.08]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Editorial Headline */}
        <div className="mt-16 text-center sm:mt-20 lg:mt-24">
          <p
            data-bc-closing-kicker
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-crimson"
          >
            {closing.kicker}
          </p>

          <h3 className="bc-headline-wipe mx-auto mt-5 w-fit max-w-5xl font-display text-[clamp(2.75rem,7.8vw,7.25rem)] uppercase leading-[0.9] tracking-[0.02em]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-bc-closing-line className="block">
                {line1Words.map((word, idx) => (
                  <Fragment key={`${word}-${idx}`}>
                    <span className="bc-headline-wipe-primary">{word}</span>
                    {idx < line1Words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-[0.04em] sm:mt-1.5">
              <span data-bc-closing-line className="block">
                {line2Words.map((word, idx) => (
                  <Fragment key={`${word}-${idx}`}>
                    <span className="bc-headline-wipe-accent">{word}</span>
                    {idx < line2Words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </span>
          </h3>

          {closing.colophon ? (
            <p className="mx-auto mt-8 max-w-2xl border-t border-border-subtle pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary/75">
              {closing.colophon}
            </p>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
