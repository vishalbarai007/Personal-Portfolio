import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingElement = "h1" | "h2" | "h3" | "h4";
type HeadingSize = "hero" | "xl" | "lg" | "md";

interface SectionHeadingProps {
  as?: HeadingElement;
  size?: HeadingSize;
  children: ReactNode;
  className?: string;
  id?: string;
  tabIndex?: number;
}

const SIZE_CLASSES: Record<HeadingSize, string> = {
  hero: "text-[length:var(--text-display-hero)] leading-[var(--leading-display)]",
  xl: "text-[length:var(--text-display-xl)] leading-[var(--leading-display)]",
  lg: "text-[length:var(--text-display-lg)] leading-[var(--leading-heading)]",
  md: "text-[length:var(--text-display-md)] leading-[var(--leading-heading)]",
};

/**
 * Expressive uppercase Anton display heading for chapter titles and hero statements.
 */
export function SectionHeading({
  as: Tag = "h2",
  size = "lg",
  children,
  className,
  id,
  tabIndex,
}: SectionHeadingProps) {
  return (
    <Tag
      id={id}
      tabIndex={tabIndex}
      className={cn(
        "font-display uppercase tracking-[var(--tracking-display)] text-text-primary",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
