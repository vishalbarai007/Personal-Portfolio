import { EditorialImage } from "@/components/beyond-code/EditorialImage";
import { MusicCorner } from "@/components/beyond-code/MusicCorner";
import { Container } from "@/components/ui/Container";
import type { CultureSpreadData, MusicCornerData } from "@/types";

interface CultureSpreadProps {
  data: CultureSpreadData;
  music: MusicCornerData;
}

/**
 * SPREAD 05 — THE CULTURE ("GOOD PEOPLE. GOOD STORIES. GOOD MUSIC.").
 * Relaxed, atmospheric natural-scroll composition pairing film-inspired
 * imagery with editorial notes and the integrated ON REPEAT music corner.
 */
export function CultureSpread({ data, music }: CultureSpreadProps) {
  return (
    <article
      id={data.id}
      data-bc-vertical-spread
      className="relative border-b border-border-subtle bg-bg-primary py-20 sm:py-28 lg:py-36"
    >
      <Container>
        {/* Top Spread Folio */}
        <div
          data-bc-reveal-item
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary"
        >
          <span>
            <span className="text-accent-crimson">{data.spreadNumber}</span>{" "}
            {"//"} {data.folioLabel}
          </span>
          <span className="text-text-secondary/75">
            COMPANY &middot; FILM &middot; SOUNDTRACK
          </span>
        </div>

        {/* Atmospheric Headline & Warm-Balanced Film Composition */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <h3
              data-bc-reveal-item
              className="bc-headline-wipe w-fit font-display text-[clamp(2.6rem,5.8vw,5.4rem)] uppercase leading-[0.92] tracking-[0.02em]"
            >
              <span className="bc-headline-wipe-primary">GOOD</span>{" "}
              <span className="bc-headline-wipe-primary">PEOPLE.</span>{" "}
              <span className="bc-headline-wipe-primary">GOOD</span>{" "}
              <span className="bc-headline-wipe-primary">STORIES.</span>{" "}
              <span className="bc-headline-wipe-accent">GOOD</span>{" "}
              <span className="bc-headline-wipe-accent">MUSIC.</span>
            </h3>
          </div>

          <p
            data-bc-reveal-item
            className="text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:col-span-5"
          >
            {data.subtitle}
          </p>
        </div>

        {/* Wide Atmospheric Film Still */}
        <div className="mt-10 lg:mt-12">
          <EditorialImage
            asset={data.primaryPhoto}
            aspectClassName="aspect-[16/9] lg:aspect-[21/9]"
            sizes="100vw"
            clipReveal
            parallaxSpeed={-14}
          />
        </div>

        {/* Five Relaxed Editorial Culture Entries */}
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
          {data.entries.map((entry) => (
            <li
              key={entry.id}
              data-bc-reveal-item
              className="border-t border-border-subtle/80 pt-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                {entry.label}
              </p>
              <h4 className="mt-2 font-display text-lg uppercase leading-tight tracking-[0.03em] text-text-primary">
                {entry.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Integrated Music Feature — ON REPEAT */}
        <MusicCorner music={music} />
      </Container>
    </article>
  );
}
