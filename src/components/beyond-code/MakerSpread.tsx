import { EditorialImage } from "@/components/beyond-code/EditorialImage";
import { Container } from "@/components/ui/Container";
import type { MakerSpreadData } from "@/types";

interface MakerSpreadProps {
  data: MakerSpreadData;
}

/**
 * SPREAD 04 — THE MAKER ("SOME IDEAS NEED MORE THAN A KEYBOARD.").
 * Natural-scroll workshop collage with layered overlapping timber and
 * sketchbook textures at opposing parallax depths.
 */
export function MakerSpread({ data }: MakerSpreadProps) {
  return (
    <article
      id={data.id}
      data-bc-vertical-spread
      className="relative border-b border-border-subtle bg-bg-secondary/40 py-20 sm:py-28 lg:py-36"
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
            TIMBER &middot; GRAPHITE &middot; OBJECTS
          </span>
        </div>

        {/* Oversized Headline Above Collage */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h3
            data-bc-reveal-item
            className="bc-headline-wipe w-fit font-display text-[clamp(2.65rem,6vw,5.65rem)] uppercase leading-[0.91] tracking-[0.02em] lg:col-span-8"
          >
            <span className="bc-headline-wipe-primary">SOME</span>{" "}
            <span className="bc-headline-wipe-primary">IDEAS</span>{" "}
            <span className="bc-headline-wipe-primary">NEED</span>{" "}
            <span className="bc-headline-wipe-primary">MORE</span>{" "}
            <span className="bc-headline-wipe-primary">THAN</span>{" "}
            <span className="bc-headline-wipe-accent">A</span>{" "}
            <span className="bc-headline-wipe-accent">KEYBOARD.</span>
          </h3>
          <p
            data-bc-reveal-item
            className="border-l border-border-subtle pl-5 text-sm leading-relaxed text-text-secondary sm:text-[15px] lg:col-span-4"
          >
            {data.subtitle}
          </p>
        </div>

        {/* Layered Collage Composition — Wide Workshop + Overlapping Sketchbook */}
        <div className="relative mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-9">
            <EditorialImage
              asset={data.primaryPhoto}
              aspectClassName="aspect-[16/9]"
              sizes="(min-width: 1024px) 72vw, 100vw"
              clipReveal
              parallaxSpeed={-16}
            />
          </div>

          <div className="w-3/4 sm:w-1/2 lg:col-span-4 lg:col-start-9 lg:-mt-44 lg:w-full lg:border-[6px] lg:border-bg-primary">
            <EditorialImage
              asset={data.secondaryPhoto}
              aspectClassName="aspect-[3/4]"
              sizes="(min-width: 1024px) 30vw, 75vw"
              clipReveal
              parallaxSpeed={24}
              captionAlign="right"
            />
          </div>
        </div>

        {/* Four Craftsmanship Notes */}
        <ol className="mt-14 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {data.entries.map((entry) => (
            <li key={entry.id} data-bc-reveal-item>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                {entry.label}
              </p>
              <h4 className="mt-2 font-display text-xl uppercase leading-tight tracking-[0.03em] text-text-primary">
                {entry.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </article>
  );
}
