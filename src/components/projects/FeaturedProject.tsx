import { ArrowUpRight } from "lucide-react";
import { ProjectInformation } from "@/components/projects/ProjectInformation";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import type { ProjectWithAssetStatus } from "@/types";

interface FeaturedProjectProps {
  project: ProjectWithAssetStatus;
  index: number;
}

/**
 * Editorial exhibition presentation for the 5 featured projects:
 * - Project 01: Full-width Cover Story composition
 * - Projects 02–05: Alternating asymmetric layouts (image-left / image-right)
 */
export function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const displayIndex = String(index + 1).padStart(2, "0");
  const isCoverStory = index === 0;
  const isImageRight = index % 2 === 0 && !isCoverStory; // 03 and 05 -> info left, image right

  if (isCoverStory) {
    return (
      <article
        data-project-item
        className="project-exhibition-item group border-t border-border-subtle pt-8 sm:pt-10"
      >
        {/* Cover story header bar above visual */}
        <div
          data-project-info-item
          className="mb-5 flex flex-wrap items-center justify-between gap-4 sm:mb-6"
        >
          <p className="inline-flex flex-wrap items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary">
            <span className="text-accent-crimson">{displayIndex}</span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span className="text-text-primary">{project.category}</span>
            {project.year ? (
              <>
                <span aria-hidden="true" className="text-border-strong">
                  /
                </span>
                <span>{project.year}</span>
              </>
            ) : null}
          </p>

          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
            <span>FEATURED WORK</span>
            <ArrowUpRight
              aria-hidden="true"
              className="editorial-motion h-4 w-4 text-accent-crimson group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </div>

        {/* Full-width 16:9 Cover Visual */}
        <ProjectVisual
          project={project}
          displayIndex={displayIndex}
          sizes="(max-width: 768px) 100vw, 92vw"
          aspectClassName={project.aspectClassName ?? "aspect-[16/9]"}
        />

        {/* Cover story editorial information split below visual */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <h3
              data-project-info-item
              className="font-display text-[clamp(2.5rem,5.4vw,4.75rem)] uppercase leading-[0.94] tracking-[0.02em] text-text-primary"
            >
              {project.title}
            </h3>
          </div>

          <div className="lg:col-span-7">
            <p
              data-project-info-item
              className="max-w-2xl text-[length:var(--text-body-lg)] leading-[1.7] text-text-secondary"
            >
              {project.description}
            </p>

            <p
              data-project-info-item
              className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary sm:text-xs"
            >
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="text-text-primary/90">{tech}</span>
                  {idx < project.technologies.length - 1 ? (
                    <span aria-hidden="true" className="text-accent-crimson">
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </p>

            {project.githubUrl || project.liveUrl ? (
              <div
                data-project-info-item
                className="mt-7 flex flex-wrap items-center gap-6 border-t border-border-subtle pt-5"
              >
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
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
        </div>
      </article>
    );
  }

  return (
    <article
      data-project-item
      className="project-exhibition-item group border-t border-border-subtle pt-12 sm:pt-16 lg:pt-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
        <div
          className={
            isImageRight
              ? "lg:order-2 lg:col-span-7"
              : "lg:order-1 lg:col-span-7"
          }
        >
          <ProjectVisual
            project={project}
            displayIndex={displayIndex}
            sizes="(max-width: 1024px) 100vw, 56vw"
            aspectClassName={project.aspectClassName ?? "aspect-[16/10]"}
          />
        </div>

        <div
          className={
            isImageRight
              ? "lg:order-1 lg:col-span-5"
              : "lg:order-2 lg:col-span-5"
          }
        >
          <ProjectInformation project={project} displayIndex={displayIndex} />
        </div>
      </div>
    </article>
  );
}
