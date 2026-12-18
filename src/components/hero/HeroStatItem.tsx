import type { HeroStat } from "@/types";

interface HeroStatItemProps {
  stat: HeroStat;
}

/**
 * Single editorial hero statistic with masked display numeral, monospace label,
 * and synchronized bottom-to-top hover transitions (text -> crimson, side bar -> white).
 */
export function HeroStatItem({ stat }: HeroStatItemProps) {
  return (
    <div className="hero-stat-item inline-flex w-fit items-start gap-3.5 py-0.5 pr-4 sm:gap-4">
      <span
        aria-hidden="true"
        data-hero-stat-accent
        className="relative mt-1.5 h-8 w-[2.5px] shrink-0 overflow-hidden bg-accent-crimson sm:mt-2 sm:h-10"
      >
        <span className="hero-stat-bar-fill" />
      </span>

      <div className="flex flex-col">
        <div className="overflow-hidden">
          <p
            data-hero-stat-value
            className="hero-stat-value font-display text-[clamp(2.5rem,6.2vw,5.25rem)] uppercase leading-[0.92] tracking-[0.02em]"
          >
            {stat.value}
          </p>
        </div>

        <p
          data-hero-stat-label
          className="hero-stat-label mt-1.5 font-mono text-[clamp(0.7rem,0.95vw,0.8125rem)] uppercase tracking-[0.2em] sm:mt-2"
        >
          {stat.label}
        </p>
      </div>
    </div>
  );
}
