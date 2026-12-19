"use client";

import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import type { ProjectWithAssetStatus } from "@/types";

interface ArchiveProjectSlideProps {
  project: ProjectWithAssetStatus;
  slideNumber: string;
}

/**
 * Minimal editorial archive slide focused on quick project discovery.
 */
export function ArchiveProjectSlide({
  project,
  slideNumber,
}: ArchiveProjectSlideProps) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article className="grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
      {/* Large central preview visual */}
      <div className="project-exhibition-item lg:col-span-7">
        <ProjectVisual
          project={project}
          displayIndex={slideNumber}
          sizes="(max-width: 1024px) 92vw, 54vw"
          aspectClassName="aspect-[16/9]"
          compactPlate
        />
      </div>

      {/* Minimal editorial metadata */}
      <div className="flex flex-col lg:col-span-5">
        <p className="inline-flex flex-wrap items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
          <span className="text-accent-crimson">{slideNumber}</span>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <span>{project.category}</span>
          {project.year ? (
            <>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span>{project.year}</span>
            </>
          ) : null}
        </p>

        <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.75rem)] uppercase leading-[0.95] tracking-[0.02em] text-text-primary sm:mt-5">
          {project.title}
        </h2>

        <p className="mt-4 max-w-md text-[length:var(--text-body-md)] leading-[1.65] text-text-secondary sm:text-[1.0625rem]">
          {project.shortDescription}
        </p>

        {hasLinks ? (
          <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-border-subtle pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="group/link editorial-transition inline-flex min-h-[44px] items-center gap-2 border-b border-accent-crimson py-2 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-primary hover:text-accent-crimson"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="group/link editorial-transition inline-flex min-h-[44px] items-center gap-2 border-b border-border-strong py-2 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary hover:border-text-primary hover:text-text-primary"
              >
                <span>GITHUB</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="editorial-motion h-3.5 w-3.5 text-text-secondary group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent-crimson"
                />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
