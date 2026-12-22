import { Fragment } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { PerspectivePersonItem } from "@/types";

interface PerspectiveInsertProps {
  heading: string;
  subcopy: string;
  people: readonly PerspectivePersonItem[];
}

/**
 * Editorial Magazine Insert — "PEOPLE WHO SHAPE MY PERSPECTIVE."
 * Styled as a restrained typographic sidebar/insert rather than a conventional
 * profile-card grid. Uses architectural monogram portrait placeholders until
 * approved portraits are configured in `beyondCodeData.ts`.
 */
export function PerspectiveInsert({
  heading,
  subcopy,
  people,
}: PerspectiveInsertProps) {
  const headingWords = heading.split(" ");

  return (
    <aside
      aria-labelledby="beyond-code-perspective-heading"
      data-bc-vertical-spread
      className="relative border-b border-border-subtle bg-bg-secondary/65 py-16 sm:py-22 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Insert Header */}
          <div data-bc-reveal-item className="lg:col-span-4">
            <p className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-crimson">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-4 bg-accent-crimson"
              />
              <span>EDITORIAL INSERT // PERSPECTIVES</span>
            </p>

            <h3
              id="beyond-code-perspective-heading"
              className="bc-headline-wipe mt-4 w-fit font-display text-[clamp(2rem,3.6vw,3.15rem)] uppercase leading-[0.95] tracking-[0.02em]"
            >
              {headingWords.map((word, idx) => {
                const isAccent = /^perspective\b/i.test(word);
                return (
                  <Fragment key={`${word}-${idx}`}>
                    <span
                      className={
                        isAccent
                          ? "bc-headline-wipe-accent"
                          : "bc-headline-wipe-primary"
                      }
                    >
                      {word}
                    </span>
                    {idx < headingWords.length - 1 ? " " : null}
                  </Fragment>
                );
              })}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              {subcopy}
            </p>
          </div>

          {/* Right Column — Three Horizontal Editorial Profile Rows */}
          <ol className="divide-y divide-border-subtle border-t border-border-subtle lg:col-span-8 lg:border-t-0">
            {people.map((person) => (
              <li
                key={person.id}
                data-bc-reveal-item
                className="grid grid-cols-12 items-start gap-5 py-7 first:pt-7 lg:first:pt-0"
              >
                {/* Replaceable Portrait Slot (auto-switches to <Image> when portraitSrc is provided) */}
                <div className="col-span-4 sm:col-span-3">
                  {person.portraitSrc ? (
                    <div className="relative aspect-[4/5] w-full overflow-hidden border border-border-subtle bg-bg-primary">
                      <Image
                        src={person.portraitSrc}
                        alt={person.portraitAlt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 16vw, 32vw"
                        className="object-cover object-top grayscale contrast-[1.08]"
                      />
                    </div>
                  ) : (
                    <div
                      role="img"
                      aria-label={person.portraitAlt}
                      className="relative flex aspect-[4/5] w-full flex-col justify-between border border-border-subtle bg-bg-primary p-3"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-crimson">
                        {person.index}
                      </span>
                      <span className="self-center font-display text-3xl tracking-[0.06em] text-text-primary/80 sm:text-4xl">
                        {person.monogram}
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-text-secondary/70">
                        PORTRAIT
                      </span>
                    </div>
                  )}
                </div>

                {/* Name + Replaceable Reflection */}
                <div className="col-span-8 sm:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-2xl uppercase leading-none tracking-[0.03em] text-text-primary sm:text-[1.75rem]">
                      {person.name}
                    </h4>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-crimson">
                      {person.fieldLabel}
                    </span>
                  </div>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary">
                    {person.description}
                  </p>

                  {person.externalUrl ? (
                    <a
                      href={person.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`External profile for ${person.name}`}
                      className="mt-3 inline-flex min-h-[28px] items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent-crimson"
                    >
                      <span>REFERENCE</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-accent-crimson"
                      />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </aside>
  );
}
