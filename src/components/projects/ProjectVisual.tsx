import Image from "next/image";
import type { ProjectWithAssetStatus } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  project: ProjectWithAssetStatus;
  displayIndex: string;
  sizes: string;
  aspectClassName?: string;
  compactPlate?: boolean;
}

/**
 * Sharp-edged editorial project visual frame.
 * Renders the verified project screenshot when present on disk, or a restrained
 * monochrome exhibition plate reserving the exact aspect ratio (zero CLS, zero 404s).
 */
export function ProjectVisual({
  project,
  displayIndex,
  sizes,
  aspectClassName,
  compactPlate = false,
}: ProjectVisualProps) {
  const ratioClass = aspectClassName ?? project.aspectClassName ?? "aspect-[16/10]";

  return (
    <div
      data-project-visual
      className={cn(
        "relative w-full overflow-hidden border border-border-subtle bg-bg-secondary",
        ratioClass,
      )}
    >
      {project.hasImageAsset ? (
        <>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading="lazy"
            sizes={sizes}
            quality={85}
            className="project-visual-media object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/45 via-transparent to-bg-primary/15"
          />
        </>
      ) : (
        <div className="project-visual-media relative flex h-full w-full flex-col justify-between p-5 sm:p-8">
          {/* Architectural crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-border-subtle/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-border-subtle/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-border-subtle/40"
          />

          {/* Top exhibition plate metadata */}
          <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary sm:text-[11px]">
            <span>PLATE {displayIndex}</span>
            <span className="truncate text-text-secondary/80">
              {project.category}
            </span>
          </div>

          {/* Center quiet display numeral & project mark */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 flex flex-col items-center justify-center py-2 text-center select-none"
          >
            <span
              className={cn(
                "font-display leading-none tracking-[0.02em] text-text-primary/[0.08]",
                compactPlate
                  ? "text-[clamp(4rem,10vw,7.5rem)]"
                  : "text-[clamp(5.5rem,14vw,11rem)]",
              )}
            >
              {displayIndex}
            </span>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-text-secondary/65 sm:text-[11px]">
              VISUAL PREVIEW PENDING
            </span>
          </div>

          {/* Bottom plate bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary/60">
            <span className="truncate">{project.title}</span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 shrink-0 bg-accent-crimson"
            />
          </div>
        </div>
      )}

      {/* Subtle film grain */}
      <div
        aria-hidden="true"
        className="hero-film-grain pointer-events-none absolute inset-0 opacity-[0.032]"
      />

      {/* Crimson hover accent line sweeping left-to-right */}
      <span
        aria-hidden="true"
        className="project-visual-accent pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-accent-crimson"
      />
    </div>
  );
}
