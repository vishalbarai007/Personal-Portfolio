import { EditorialImage } from "@/components/beyond-code/EditorialImage";
import { Container } from "@/components/ui/Container";
import type { ThinkingMindSpreadData } from "@/types";

interface ThinkingMindSpreadProps {
  data: ThinkingMindSpreadData;
}

/**
 * SPREAD 03 — THE THINKING MIND ("A CURIOUS MIND NEVER STAYS STILL.").
 * Natural vertical scroll with chessboard-inspired asymmetric rhythm,
 * clipped photography reveals, and the configurable 3x3x3 Rubik's Cube feature.
 */
export function ThinkingMindSpread({ data }: ThinkingMindSpreadProps) {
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
            STRATEGY &middot; PHILOSOPHY &middot; PATTERNS
          </span>
        </div>

        {/* Main Asymmetric Chessboard-Inspired Composition */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column — Chess & Books Portrait + Chessboard Coordinate Detail */}
          <div className="lg:col-span-5">
            <EditorialImage
              asset={data.primaryPhoto}
              aspectClassName="aspect-[3/4]"
              sizes="(min-width: 1024px) 38vw, 100vw"
              clipReveal
              parallaxSpeed={-18}
            />

            {/* Minimal monochrome chessboard motif (pure editorial detail, zero clutter) */}
            <div
              aria-hidden="true"
              className="mt-8 hidden grid-cols-8 border border-border-subtle/70 lg:grid"
            >
              {Array.from({ length: 16 }).map((_, idx) => {
                const row = Math.floor(idx / 8);
                const col = idx % 8;
                const isLight = (row + col) % 2 === 0;
                return (
                  <span
                    key={idx}
                    className={
                      isLight
                        ? "h-3.5 bg-text-primary/10"
                        : "h-3.5 bg-bg-primary"
                    }
                  />
                );
              })}
            </div>
          </div>

          {/* Right Column — Oversized Typography + Entries + Rubik's Cube Feature */}
          <div className="lg:col-span-7 lg:pl-4">
            <h3
              data-bc-reveal-item
              className="font-display text-[clamp(2.6rem,5.6vw,5.25rem)] uppercase leading-[0.92] tracking-[0.02em] text-text-primary"
            >
              A CURIOUS MIND{" "}
              <span className="text-accent-crimson">NEVER STAYS STILL.</span>
            </h3>

            <p
              data-bc-reveal-item
              className="mt-5 max-w-xl text-[length:var(--text-body-md)] leading-[1.7] text-text-secondary"
            >
              {data.subtitle}
            </p>

            {/* Configurable Rubik's Cube Visual Feature */}
            <div
              data-bc-reveal-item
              className="mt-10 grid grid-cols-1 gap-6 border-y border-border-subtle py-8 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-5">
                <EditorialImage
                  asset={data.cubePhoto}
                  aspectClassName="aspect-square"
                  sizes="(min-width: 1024px) 22vw, 75vw"
                  clipReveal
                  showCaption={false}
                />
              </div>

              <div className="sm:col-span-7 sm:pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-crimson">
                  TACTILE BENCHMARK
                </p>
                <p className="mt-2 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-none tracking-[0.04em] text-text-primary">
                  {data.rubiksFeature.dimensions}
                </p>
                <p className="mt-2 font-mono text-sm uppercase tracking-[0.18em] text-text-primary/90">
                  {data.rubiksFeature.metric}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary/75">
                  {data.rubiksFeature.caption}
                </p>
              </div>
            </div>

            {/* Four Editorial Notes */}
            <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {data.entries.map((entry) => (
                <li
                  key={entry.id}
                  data-bc-reveal-item
                  className="border-t border-border-subtle/80 pt-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                    {entry.label} {"//"} {entry.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </article>
  );
}
