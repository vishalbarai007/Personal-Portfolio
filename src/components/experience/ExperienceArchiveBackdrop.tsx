import { ExperienceCard } from "@/components/experience/ExperienceCard";
import {
  COMPETITIONS,
  FREELANCE_PROJECTS,
  INTERNSHIPS,
} from "@/data/experience.data";

/**
 * Deterministic, asymmetric art-directed editorial backdrop revealed behind
 * the enlarged centered signature during Phase Five of the pinned desktop stage.
 *
 * Uses a 12-column, 3-row perimeter architecture that leaves the central
 * sanctuary completely unobstructed for the bold white signature mark.
 * Marked `aria-hidden="true"` because the full interactive 14-entry archive
 * renders semantically directly below without duplicating screen-reader nodes.
 */
export function ExperienceArchiveBackdrop() {
  const [doable, internship02] = INTERNSHIPS;
  const [freelance01, freelance02, freelance03] = FREELANCE_PROJECTS;
  const [comp01, comp02, comp03] = COMPETITIONS;

  if (
    !doable ||
    !internship02 ||
    !freelance01 ||
    !freelance02 ||
    !freelance03 ||
    !comp01 ||
    !comp02 ||
    !comp03
  ) {
    return null;
  }

  return (
    <div
      data-archive-backdrop
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-bg-primary opacity-0"
    >
      {/* Asymmetric perimeter grid framing the central signature with clean navbar & caption clearance */}
      <div className="mx-auto grid h-full w-full max-w-[92rem] grid-cols-12 grid-rows-[auto_1fr_auto] gap-4 px-8 pt-24 pb-24 lg:gap-6 lg:px-14 lg:pt-28 lg:pb-28">
        {/* ROW 1 — Top staggered horizon */}
        <div
          data-backdrop-card
          className="col-span-4 self-start pt-0 opacity-75"
        >
          <ExperienceCard
            kind="internship"
            item={doable}
            indexLabel="01"
            compact
          />
        </div>

        <div
          data-backdrop-card
          className="col-span-4 col-start-5 self-start pt-3 opacity-65"
        >
          <ExperienceCard
            kind="competition"
            item={comp01}
            indexLabel="H01"
            compact
          />
        </div>

        <div
          data-backdrop-card
          className="col-span-4 col-start-9 self-start pt-1 opacity-70"
        >
          <ExperienceCard
            kind="freelance"
            item={freelance01}
            indexLabel="F01"
            compact
          />
        </div>

        {/* ROW 2 — Flanking columns with wide open center sanctuary (cols 4..9) */}
        <div
          data-backdrop-card
          className="col-span-3 self-center -mt-2 opacity-65"
        >
          <ExperienceCard
            kind="freelance"
            item={freelance02}
            indexLabel="F02"
            compact
          />
        </div>

        <div className="col-span-6" />

        <div
          data-backdrop-card
          className="col-span-3 col-start-10 self-center mt-4 opacity-65"
        >
          <ExperienceCard
            kind="competition"
            item={comp02}
            indexLabel="H02"
            compact
          />
        </div>

        {/* ROW 3 — Bottom asymmetric anchor band above the finale caption */}
        <div
          data-backdrop-card
          className="col-span-4 self-end pb-2 opacity-65"
        >
          <ExperienceCard
            kind="competition"
            item={comp03}
            indexLabel="H03"
            compact
          />
        </div>

        <div
          data-backdrop-card
          className="col-span-4 col-start-5 self-end pb-0 opacity-70"
        >
          <ExperienceCard
            kind="internship"
            item={internship02}
            indexLabel="02"
            compact
          />
        </div>

        <div
          data-backdrop-card
          className="col-span-4 col-start-9 self-end pb-3 opacity-65"
        >
          <ExperienceCard
            kind="freelance"
            item={freelance03}
            indexLabel="F03"
            compact
          />
        </div>
      </div>

      {/* Subtle dark radial vignette keeping the central signature dominant */}
      <div className="experience-archive-vignette absolute inset-0" />
    </div>
  );
}
