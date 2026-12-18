import type { HeroStat } from "@/types";
import { HeroStatItem } from "@/components/hero/HeroStatItem";

interface HeroStatsProps {
  stats: readonly HeroStat[];
}

/**
 * Center-left vertical stack of three professional statistics.
 */
export function HeroStats({ stats }: HeroStatsProps) {
  return (
    <ul
      role="list"
      data-hero-stats-wrap
      className="flex flex-col gap-5 will-change-transform sm:gap-7 lg:gap-9"
    >
      {stats.map((stat) => (
        <li key={stat.id}>
          <HeroStatItem stat={stat} />
        </li>
      ))}
    </ul>
  );
}
