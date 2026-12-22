import { Fragment } from "react";
import { EditorialImage } from "@/components/beyond-code/EditorialImage";
import { Container } from "@/components/ui/Container";
import type { DisciplineSpreadData, OutdoorsSpreadData } from "@/types";

interface BeyondCodeHorizontalSpreadsProps {
  outdoors: OutdoorsSpreadData;
  discipline: DisciplineSpreadData;
}

/**
 * SPREAD 01 (THE OUTDOORS) & SPREAD 02 (THE DISCIPLINE).
 *
 * Hybrid Scroll Architecture:
 * - Desktop (`lg+`): Single pinned 100dvh magazine theater translating
 *   horizontally from Spread 01 into Spread 02 like turning an oversize print
 *   spread, with layered parallax photography and anchored editorial type.
 * - Tablet & Mobile (`< lg`): Natural vertical editorial spreads with generous
 *   negative space and zero horizontal pinning or overflow.
 */
export function BeyondCodeHorizontalSpreads({
  outdoors,
  discipline,
}: BeyondCodeHorizontalSpreadsProps) {
  const outdoorsHeadlineWords = outdoors.headline.split(" ");

  return (
    <div
      data-bc-horizontal-pin
      className="relative border-b border-border-subtle bg-bg-primary lg:h-[100dvh] lg:overflow-hidden"
    >
      {/* Desktop Page-Turn Folio Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:absolute lg:inset-x-0 lg:bottom-6 lg:z-30 lg:block"
      >
        <Container className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary/80">
          <span>VOL. 01 // SPREADS 01 — 02</span>
          <div className="flex items-center gap-3">
            <span>PAGE TURN</span>
            <div className="h-px w-28 overflow-hidden bg-border-subtle">
              <div
                data-bc-horizontal-progress
                style={{ transform: "scaleX(0)" }}
                className="h-full w-full origin-left bg-accent-crimson will-change-transform"
              />
            </div>
          </div>
        </Container>
      </div>

      {/* Horizontal Track (2 × 100vw on desktop; normal vertical stack on mobile/tablet) */}
      <div
        data-bc-horizontal-track
        className="flex flex-col divide-y divide-border-subtle lg:h-full lg:w-[200vw] lg:flex-row lg:divide-x lg:divide-y-0 will-change-transform"
      >
        {/* =================================================================
            SPREAD 01 — THE OUTDOORS ("FIND ME WHERE THE MAP ENDS.")
           ================================================================= */}
        <article
          id={outdoors.id}
          className="relative flex w-full shrink-0 items-center py-16 sm:py-20 lg:h-full lg:w-screen lg:pt-16 lg:pb-12"
        >
          <Container className="w-full">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Left / Primary Travel-Cover Layered Photo Composition */}
              <div className="relative lg:col-span-7">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                  <span className="text-accent-crimson">
                    {outdoors.spreadNumber}
                  </span>{" "}
                  {"//"} {outdoors.folioLabel}
                </p>

                <div className="relative pb-6 lg:pb-10">
                  <EditorialImage
                    asset={outdoors.primaryPhoto}
                    aspectClassName="aspect-[16/10]"
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    imgClassName="brightness-[0.86] contrast-[1.08]"
                  />

                  {/* Layered Secondary Camp Photograph tucked cleanly at bottom-left, clear of right text */}
                  <div
                    data-bc-h-parallax="-28"
                    className="mt-5 w-3/5 sm:w-1/2 lg:absolute lg:bottom-0 lg:left-6 lg:z-20 lg:mt-0 lg:w-[32%] lg:border-4 lg:border-bg-primary"
                  >
                    <EditorialImage
                      asset={outdoors.secondaryPhoto}
                      aspectClassName="aspect-[3/4]"
                      sizes="(min-width: 1024px) 18vw, 55vw"
                      showCaption={false}
                    />
                  </div>
                </div>
              </div>

              {/* Right Column — Headline slightly overhanging mountain edge + unobstructed entries */}
              <div className="relative z-10 lg:col-span-5">
                <h3 className="bc-headline-wipe w-fit font-display text-[clamp(2.5rem,4.9vw,4.6rem)] uppercase leading-[0.92] tracking-[0.02em] lg:-ml-14">
                  {outdoorsHeadlineWords.map((word, idx) => {
                    const isLastWord = idx === outdoorsHeadlineWords.length - 1;
                    return (
                      <Fragment key={`${word}-${idx}`}>
                        <span
                          className={
                            isLastWord
                              ? "bc-headline-wipe-accent"
                              : "bc-headline-wipe-primary"
                          }
                        >
                          {word}
                        </span>
                        {!isLastWord ? " " : null}
                      </Fragment>
                    );
                  })}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  {outdoors.subtitle}
                </p>

                <ol className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-border-subtle pt-5 sm:grid-cols-2">
                  {outdoors.entries.map((entry) => (
                    <li key={entry.id}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                        {entry.label} / {entry.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {entry.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Container>
        </article>

        {/* =================================================================
            SPREAD 02 — THE DISCIPLINE ("TRAIN. PLAY. REPEAT.")
           ================================================================= */}
        <article
          id={discipline.id}
          className="relative flex w-full shrink-0 items-center bg-bg-secondary/35 py-16 sm:py-20 lg:h-full lg:w-screen lg:pt-16 lg:pb-12"
        >
          <Container className="w-full">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Left Column — Massive Sports-Editorial Typography + 4 Entries */}
              <div className="order-2 lg:order-1 lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                  <span className="text-accent-crimson">
                    {discipline.spreadNumber}
                  </span>{" "}
                  {"//"} {discipline.folioLabel}
                </p>

                <h3 className="bc-headline-wipe mt-4 w-fit font-display text-[clamp(2.75rem,5.8vw,5.4rem)] uppercase leading-[0.9] tracking-[0.02em]">
                  <span className="bc-headline-wipe-primary">TRAIN.</span>{" "}
                  <span className="bc-headline-wipe-accent">PLAY.</span>{" "}
                  <span className="bc-headline-wipe-primary">REPEAT.</span>
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  {discipline.subtitle}
                </p>

                <ol className="mt-6 divide-y divide-border-subtle/80 border-t border-border-subtle">
                  {discipline.entries.map((entry) => (
                    <li
                      key={entry.id}
                      className="grid grid-cols-12 items-baseline gap-3 py-3"
                    >
                      <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                        {entry.label}
                      </span>
                      <span className="col-span-4 font-display text-base uppercase tracking-[0.03em] text-text-primary">
                        {entry.title}
                      </span>
                      <p className="col-span-6 text-xs leading-relaxed text-text-secondary">
                        {entry.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Right Column — Side-by-side Layered Running Portrait + Overlapping Badminton Inset */}
              <div className="relative order-1 lg:order-2 lg:col-span-6">
                <div className="relative pb-6 lg:pb-10">
                  <div className="w-[74%] sm:w-[68%]">
                    <EditorialImage
                      asset={discipline.primaryPhoto}
                      aspectClassName="aspect-[4/5]"
                      frameClassName="bg-black border border-border-subtle/60"
                      sizes="(min-width: 1024px) 32vw, 70vw"
                      imgClassName="object-contain scale-[1.3] group-hover:scale-[1.34] contrast-[1.06]"
                    />
                  </div>

                  <div
                    data-bc-h-parallax="24"
                    className="mt-5 ml-auto w-[62%] sm:w-[54%] lg:absolute lg:bottom-0 lg:right-0 lg:z-20 lg:mt-0 lg:w-[50%] lg:border-4 lg:border-bg-primary"
                  >
                    <EditorialImage
                      asset={discipline.secondaryPhoto}
                      aspectClassName="aspect-[4/3]"
                      sizes="(min-width: 1024px) 24vw, 54vw"
                      captionAlign="right"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </article>
      </div>
    </div>
  );
}
