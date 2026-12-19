import { ArrowUpRight } from "lucide-react";
import type { ProjectWithAssetStatus } from "@/types";

interface ProjectInformationProps {
  project: ProjectWithAssetStatus;
  displayIndex: string;
  hideHeaderMeta?: boolean;
}

/**
 * Editorial project metadata block: index, category, title, description,
 * inline technology labels, and individually clickable external links when available.
 */
export function ProjectInformation({
  project,
  displayIndex,
  hideHeaderMeta = false,
}: ProjectInformationProps) {
  const hasLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <div className="flex flex-col">
      {!hideHeaderMeta ? (
        <div
          data-project-info-item
          className="flex items-center justify-between gap-4"
        >
          <p className="inline-flex flex-wrap items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.18em] text-text-secondary">
            <span className="editorial-transition text-text-primary group-hover:text-accent-crimson">
              {displayIndex}
            </span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span className="editorial-transition group-hover:text-text-primary">
              {project.category}
            </span>
            {project.year ? (
              <>
                <span aria-hidden="true" className="text-border-strong">
                  /
                </span>
                <span>{project.year}</span>
              </>
            ) : null}
          </p>

          <ArrowUpRight
            aria-hidden="true"
            className="editorial-motion h-5 w-5 shrink-0 text-text-secondary group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-crimson"
          />
        </div>
      ) : null}

      <h3
        data-project-info-item
        className={
          hideHeaderMeta
            ? "font-display text-[clamp(2.25rem,4.8vw,4.25rem)] uppercase leading-[0.95] tracking-[0.02em] text-text-primary"
            : "mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] uppercase leading-[0.96] tracking-[0.02em] text-text-primary sm:mt-6"
        }
      >
        {project.title}
      </h3>

      <p
        data-project-info-item
        className="mt-4 max-w-xl text-[length:var(--text-body-md)] leading-[1.7] text-text-secondary sm:mt-5 sm:text-[1.0625rem]"
      >
        {project.description}
      </p>

      {/* Inline text-based technology stack */}
      <p
        data-project-info-item
        className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary sm:mt-7 sm:text-xs"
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

      {/* Individually clickable external links (only rendered when verified URLs exist) */}
      {hasLinks ? (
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
  );
}
