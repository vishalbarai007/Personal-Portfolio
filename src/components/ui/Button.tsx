import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const BASE_CLASSES =
  "editorial-transition inline-flex min-h-[44px] items-center justify-center gap-2.5 border font-mono text-[var(--text-label)] uppercase tracking-[var(--tracking-label)] disabled:pointer-events-none disabled:opacity-45";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border-accent-crimson bg-accent-crimson text-text-primary hover:border-accent-crimson-hover hover:bg-accent-crimson-hover",
  outline:
    "border-border-subtle bg-transparent text-text-primary hover:border-accent-crimson hover:bg-bg-secondary",
  ghost:
    "border-transparent bg-transparent text-text-primary hover:border-border-subtle hover:bg-bg-secondary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5",
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

/**
 * Editorial button / link primitive.
 * Sharp architectural edges with high-contrast crimson and monochrome states.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "outline",
    size = "md",
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof SharedButtonProps>;
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ActionButtonProps, keyof SharedButtonProps>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
