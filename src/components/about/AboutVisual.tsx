import Image from "next/image";
import type { AboutVisualConfig } from "@/types";

interface AboutVisualProps {
  visual: AboutVisualConfig;
  hasPortraitImage: boolean;
}

/**
 * Right-column editorial visual composition.
 * Automatically displays a real monochrome portrait once `public/images/about-portrait.jpg`
 * is provided, or renders a restrained architectural typographic composition otherwise.
 */
export function AboutVisual({ visual, hasPortraitImage }: AboutVisualProps) {
  return (
    <figure data-about-visual className="flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-border-subtle bg-bg-secondary">
        {hasPortraitImage ? (
          <>
            <Image
              src={visual.portraitSrc}
              alt={visual.portraitAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              quality={85}
              className="object-cover object-center grayscale contrast-[1.12] brightness-[0.9]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/65 via-transparent to-bg-primary/20"
            />
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
            {/* Subtle architectural crosshairs */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-border-subtle/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-border-subtle/50"
            />

            {/* Top edition header inside frame */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                {visual.editionTag}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-accent-crimson"
              />
            </div>

            {/* Oversized quiet editorial numeral */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-0 flex items-center justify-center py-4 select-none"
            >
              <span className="font-display text-[clamp(7.5rem,18vw,13rem)] leading-none tracking-[0.02em] text-text-primary/[0.06]">
                01
              </span>
            </div>

            {/* Discipline coordinates with crisp crimson vertical marker */}
            <div className="relative z-10 border-t border-border-subtle pt-5">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 h-12 w-[2px] shrink-0 bg-accent-crimson"
                />
                <ul
                  role="list"
                  className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-text-primary/90 sm:text-xs"
                >
                  {visual.disciplineTags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Restrained crimson corner registration accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-14 bg-accent-crimson"
        />

        {/* Subtle tactile monochrome film grain */}
        <div
          aria-hidden="true"
          className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.04]"
        />
      </div>

      <figcaption className="mt-3.5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-text-secondary sm:text-[var(--text-label)]">
        <span>{visual.caption}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
      </figcaption>
    </figure>
  );
}
