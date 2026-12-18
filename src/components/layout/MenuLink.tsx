"use client";

import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NavigationItem } from "@/types";

interface MenuLinkProps {
  item: NavigationItem;
  isFirst: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}

/**
 * Full-width edge-to-edge editorial navigation row with a GPU-accelerated
 * left-to-right crimson wipe background that turns number, title, and arrow black on hover.
 */
export function MenuLink({ item, isFirst, onNavigate }: MenuLinkProps) {
  return (
    <li className="relative w-full">
      {isFirst ? (
        <span
          aria-hidden="true"
          data-menu-separator
          className="block h-px w-full bg-border-subtle"
        />
      ) : null}

      <a
        href={item.href}
        onClick={(event) => onNavigate(event, item.href)}
        className="menu-wipe-row flex min-h-[72px] w-full items-center justify-between gap-4 px-[clamp(1.25rem,4.5vw,4.5rem)] py-4 sm:min-h-[84px] sm:py-5 md:min-h-[96px] md:py-6 lg:min-h-[108px] lg:py-7"
      >
        {/* Full-viewport-width left-to-right crimson fill layer */}
        <span aria-hidden="true" className="menu-wipe-bg" />

        <span className="relative z-10 flex min-w-0 items-baseline gap-4 sm:gap-8 md:gap-12">
          <span
            data-menu-number
            className="menu-wipe-number w-8 shrink-0 font-mono text-[var(--text-label)] font-medium uppercase tracking-[var(--tracking-label)] sm:w-10 sm:text-[var(--text-body-sm)]"
          >
            {item.index}
          </span>

          <span className="overflow-hidden py-0.5">
            <span
              data-menu-title
              className="menu-wipe-title block font-display text-[clamp(2.25rem,5.5vh,4.25rem)] uppercase leading-[0.94] tracking-[var(--tracking-display)] sm:text-[clamp(2.75rem,6vh,5rem)] lg:text-[clamp(3.25rem,6.5vh,5.5rem)]"
            >
              {item.label}
            </span>
          </span>
        </span>

        <span
          data-menu-arrow-wrap
          className="relative z-10 flex shrink-0 items-center"
        >
          <ArrowUpRight
            aria-hidden="true"
            className="menu-wipe-arrow h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          />
        </span>
      </a>

      <span
        aria-hidden="true"
        data-menu-separator
        className="block h-px w-full bg-border-subtle"
      />
    </li>
  );
}
