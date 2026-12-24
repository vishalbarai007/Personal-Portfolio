import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  showPlaceholderBadge?: boolean;
}

/**
 * Renders configured social links from src/data/navigation.ts.
 * Omitted platforms (e.g., Instagram without a verified URL) are excluded,
 * and pending placeholders are rendered cleanly without fabricating URLs.
 */
export function SocialLinks({
  className,
  showPlaceholderBadge = false,
}: SocialLinksProps) {
  const visibleLinks = SOCIAL_LINKS.filter(
    (item) => !(item.hideWhenUnconfigured && !item.href),
  );

  return (
    <ul
      role="list"
      aria-label="Social links"
      className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono text-[var(--text-label)] uppercase tracking-[var(--tracking-label)]",
        className,
      )}
    >
      {visibleLinks.map((item) => (
        <li key={item.id}>
          {item.href ? (
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer me" : undefined}
              className="group editorial-transition inline-flex min-h-[36px] items-center gap-1.5 text-text-secondary hover:text-text-primary"
            >
              <span className="relative">
                {item.label}
                <span
                  aria-hidden="true"
                  className="editorial-motion absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent-crimson group-hover:scale-x-100"
                />
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="editorial-motion h-3.5 w-3.5 text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-crimson"
              />
            </a>
          ) : (
            <span
              className="inline-flex min-h-[36px] items-center gap-1.5 text-text-secondary/75"
              title={item.placeholderNote}
            >
              <span>{item.label}</span>
              {showPlaceholderBadge ? (
                <span className="text-[10px] tracking-[0.12em] text-text-secondary/50">
                  [SOON]
                </span>
              ) : null}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
