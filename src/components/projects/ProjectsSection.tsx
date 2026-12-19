import { existsSync } from "node:fs";
import path from "node:path";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectArchiveCTA } from "@/components/projects/ProjectArchiveCTA";
import { ProjectsHeader } from "@/components/projects/ProjectsHeader";
import { ProjectsStage } from "@/components/projects/ProjectsStage";
import { Container } from "@/components/ui/Container";
import {
  getArchiveProjects,
  getFeaturedProjects,
  PROJECTS_SECTION_CONTENT,
} from "@/data/projects.data";
import type { ProjectItem, ProjectWithAssetStatus } from "@/types";

function resolveProjectImageAvailability(src: string): boolean {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return true;
  }

  const normalizedRelative = src.replace(/^\/+/, "");
  const absolutePath = path.join(process.cwd(), "public", normalizedRelative);
  return existsSync(absolutePath);
}

function attachAssetStatus(
  projects: readonly ProjectItem[],
): ProjectWithAssetStatus[] {
  return projects.map((project) => ({
    ...project,
    hasImageAsset: resolveProjectImageAvailability(project.image),
  }));
}

/**
 * CHAPTER 03 — Selected Works Exhibition + Fullscreen Project Archive (#projects).
 * Featured projects (5) and Archive projects are strictly partitioned from
 * `src/data/projects.data.ts` with zero duplication.
 */
export function ProjectsSection() {
  const featuredProjects = attachAssetStatus(getFeaturedProjects());
  const archiveProjects = attachAssetStatus(getArchiveProjects());

  return (
    <ProjectsStage>
      <Container className="py-24 sm:py-28 lg:py-32">
        <ProjectsHeader
          sectionIndex={PROJECTS_SECTION_CONTENT.sectionIndex}
          sectionLabel={PROJECTS_SECTION_CONTENT.sectionLabel}
          headlineLine1={PROJECTS_SECTION_CONTENT.headlineLine1}
          headlineLine2={PROJECTS_SECTION_CONTENT.headlineLine2}
          introDescription={PROJECTS_SECTION_CONTENT.introDescription}
        />

        {/* Selected Works — 5 Featured Exhibition Projects */}
        <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-20 lg:mt-20 lg:space-y-24">
          {featuredProjects.map((project, index) => (
            <FeaturedProject
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Dynamic Project Archive Invitation & Fullscreen Carousel Modal */}
        <ProjectArchiveCTA
          archiveProjects={archiveProjects}
          kicker={PROJECTS_SECTION_CONTENT.archiveCtaKicker}
          subcopy={PROJECTS_SECTION_CONTENT.archiveCtaSubcopy}
          ctaLabel={PROJECTS_SECTION_CONTENT.archiveCtaLabel}
          modalKicker={PROJECTS_SECTION_CONTENT.archiveModalKicker}
          modalHeading={PROJECTS_SECTION_CONTENT.archiveModalHeading}
          modalDescription={PROJECTS_SECTION_CONTENT.archiveModalDescription}
        />
      </Container>
    </ProjectsStage>
  );
}
