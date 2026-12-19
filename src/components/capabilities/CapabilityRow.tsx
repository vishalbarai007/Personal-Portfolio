"use client";

import { ArrowUpRight } from "lucide-react";
import type { CapabilityItem } from "@/types";
import { cn } from "@/lib/utils";

interface CapabilityRowProps {
  item: CapabilityItem;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

/**
 * Single interactive editorial capability index row.
 * Uses a native accessible disclosure button with restrained crimson hover states
 * and smooth CSS grid row expansion on click/tap without jarring layout jumps.
 */
export function CapabilityRow({
  item,
  isExpanded,
  onToggle,
}: CapabilityRowProps) {
  const panelId = `capability-panel-${item.id}`;

  return (
    <li
      data-cap-row
      data-expanded={isExpanded ? "true" : "false"}
      className={cn(
        "capability-row group relative border-b border-border-subtle transition-colors duration-300 ease-[var(--ease-editorial)]",
        isExpanded
          ? "bg-bg-secondary/75"
          : "bg-transparent hover:bg-bg-secondary/50",
      )}
    >
      {/* Left vertical crimson indicator rising bottom-to-top on hover/expand */}
      <span aria-hidden="true" className="capability-row-bar" />

      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className="w-full cursor-pointer px-4 py-7 text-left sm:px-6 sm:py-9 lg:px-8 lg:py-11"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Index + Title */}
          <div className="flex items-baseline gap-4 sm:gap-6 lg:col-span-5">
            <span
              className={cn(
                "editorial-transition w-10 shrink-0 font-mono text-sm font-medium uppercase tracking-[0.18em] sm:text-base",
                isExpanded
                  ? "text-accent-crimson"
                  : "text-text-secondary group-hover:text-accent-crimson",
              )}
            >
              {item.index}
            </span>

            <h3 className="editorial-motion font-display text-[clamp(1.75rem,3.6vw,3.125rem)] uppercase leading-[0.98] tracking-[0.02em] text-text-primary lg:group-hover:translate-x-1.5">
              {item.title}
            </h3>
          </div>

          {/* Description + Inline Technologies */}
          <div className="pl-14 sm:pl-16 lg:col-span-6 lg:pl-0">
            <p className="text-[length:var(--text-body-md)] leading-[1.65] text-text-secondary sm:text-[1.0625rem]">
              {item.description}
            </p>

            <p
              className={cn(
                "editorial-transition mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.15em] sm:text-xs",
                isExpanded
                  ? "text-text-primary"
                  : "text-text-secondary/85 group-hover:text-text-primary",
              )}
            >
              {item.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < item.technologies.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "editorial-transition",
                        isExpanded
                          ? "text-accent-crimson"
                          : "text-border-strong group-hover:text-accent-crimson",
                      )}
                    >
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </p>
          </div>

          {/* Minimal Directional Indicator */}
          <div className="flex items-center justify-between pl-14 sm:pl-16 lg:col-span-1 lg:justify-end lg:pl-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary/75 lg:hidden">
              {isExpanded ? "LESS" : "DETAILS"}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "editorial-motion h-5 w-5 shrink-0 sm:h-6 sm:w-6",
                isExpanded
                  ? "rotate-90 text-accent-crimson"
                  : "text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-crimson",
              )}
            />
          </div>
        </div>
      </button>

      {/* Smooth Disclosure Detail Panel */}
      <div
        id={panelId}
        data-expanded={isExpanded ? "true" : "false"}
        aria-hidden={!isExpanded}
        className="capability-disclosure"
      >
        <div className="capability-disclosure-inner">
          <div className="grid grid-cols-1 gap-4 border-t border-border-subtle/70 px-4 pb-8 pt-6 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-10">
            <div className="pl-14 sm:pl-16 lg:col-span-5 lg:pl-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-crimson">
                FOCUS AREA
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-text-primary sm:text-[13px]">
                {item.focusArea}
              </p>
            </div>

            <div className="pl-14 sm:pl-16 lg:col-span-6 lg:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                HOW IT COMES TOGETHER
              </p>
              <p className="mt-2 max-w-2xl text-[length:var(--text-body-sm)] leading-[1.7] text-text-primary/90 sm:text-[length:var(--text-body-md)]">
                {item.detailNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
