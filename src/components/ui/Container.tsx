import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/**
 * Editorial max-width container aligned with the global horizontal gutter token.
 */
export function Container({
  as: Component = "div",
  children,
  className,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[var(--container-max-width)] px-[var(--gutter-inline)]",
        className,
      )}
    >
      {children}
    </Component>
  );
}
