"use client";

import { useState } from "react";

interface TechnologyMarqueeProps {
  items: readonly string[];
}

function MarqueeStrip({
  items,
  isDuplicate = false,
}: {
  items: readonly string[];
  isDuplicate?: boolean;
}) {
  return (
    <div
      aria-hidden={isDuplicate ? "true" : undefined}
      className={
        isDuplicate
          ? "capabilities-marquee-duplicate flex shrink-0 items-center whitespace-nowrap"
          : "flex shrink-0 items-center whitespace-nowrap motion-reduce:flex-wrap motion-reduce:whitespace-normal"
      }
    >
      {items.map((item) => (
        <span
          key={`${isDuplicate ? "dup-" : ""}${item}`}
          className="inline-flex shrink-0 items-center font-mono text-xs uppercase tracking-[0.22em] text-text-secondary sm:text-sm"
        >
          <span className="px-4 sm:px-6">{item}</span>
          <span aria-hidden="true" className="text-accent-crimson">
            /
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Restrained continuous editorial technology ticker with hover pause,
 * keyboard-accessible Pause/Play control (WCAG 2.2.2), and static reduced-motion fallback.
 */
export function TechnologyMarquee({ items }: TechnologyMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="mt-16 sm:mt-20 lg:mt-24">
      <div
        data-paused={isPaused ? "true" : "false"}
        className="capabilities-marquee relative flex items-center border-y border-border-subtle bg-bg-secondary/45 py-4 sm:py-5"
      >
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="capabilities-marquee-track">
            <MarqueeStrip items={items} />
            <MarqueeStrip items={items} isDuplicate />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="editorial-transition ml-3 mr-3 shrink-0 cursor-pointer border-l border-border-subtle py-1 pl-3 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary sm:mr-5 sm:pl-4 sm:text-[11px]"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
