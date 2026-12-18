interface HeroPhilosophyProps {
  philosophy: string;
}

/**
 * Bottom-right engineering philosophy statement.
 * Plain, crisp, right-aligned editorial text with no card or decorative box.
 */
export function HeroPhilosophy({ philosophy }: HeroPhilosophyProps) {
  return (
    <p
      data-hero-philosophy
      className="max-w-[13.5rem] text-right font-mono text-xs font-medium uppercase leading-[1.45] tracking-[0.14em] text-text-primary sm:max-w-[24rem] sm:text-sm lg:max-w-[30rem] lg:text-[15px]"
    >
      &ldquo;{philosophy}&rdquo;
    </p>
  );
}
