import { ArrowUpRight } from "lucide-react";
import type {
  CompetitionItem,
  CompetitionResult,
  FreelanceProjectItem,
  InternshipItem,
  LeadershipRoleItem,
} from "@/types";
import { cn } from "@/lib/utils";

type ExperienceCardProps =
  | {
      kind: "internship";
      item: InternshipItem;
      indexLabel: string;
      compact?: boolean;
      className?: string;
    }
  | {
      kind: "leadership";
      item: LeadershipRoleItem;
      indexLabel: string;
      compact?: boolean;
      className?: string;
    }
  | {
      kind: "freelance";
      item: FreelanceProjectItem;
      indexLabel: string;
      compact?: boolean;
      className?: string;
    }
  | {
      kind: "competition";
      item: CompetitionItem;
      indexLabel: string;
      compact?: boolean;
      className?: string;
    };

function getResultBadgeClasses(result: CompetitionResult): string {
  switch (result) {
    case "WINNER":
      return "border-accent-crimson bg-accent-crimson/15 text-text-primary";
    case "RUNNER-UP":
    case "FINALIST":
      return "border-text-primary/40 bg-bg-primary text-text-primary";
    case "PARTICIPATED":
      return "border-border-subtle bg-bg-primary text-text-secondary";
  }
}

/**
 * Editorial Experience record card with distinct typographic and structural
 * treatments across Internships, Freelance Projects, and Competitions.
 */
export function ExperienceCard(props: ExperienceCardProps) {
  const { compact = false, className } = props;

  if (props.kind === "internship") {
    const { item, indexLabel } = props;
    return (
      <article
        className={cn(
          "experience-card-surface relative flex flex-col justify-between border border-border-subtle bg-bg-secondary",
          compact ? "p-4" : "p-6 sm:p-7",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-accent-crimson"
        />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-crimson">
              {indexLabel} {"//"} INTERNSHIP
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
              {item.period}
            </span>
          </div>

          <h5
            className={cn(
              "mt-3 font-display uppercase tracking-[0.03em] text-text-primary",
              compact
                ? "text-lg leading-[1.06]"
                : "text-2xl leading-[1.02] sm:text-[1.75rem]",
            )}
          >
            {item.role}
          </h5>

          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-text-primary/90">
            <span>{item.organization}</span>
            {item.location ? (
              <>
                <span aria-hidden="true" className="text-text-secondary/50">
                  &middot;
                </span>
                <span className="text-[11px] text-text-secondary">
                  {item.location}
                </span>
              </>
            ) : null}
          </div>

          {!compact ? (
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              {item.summary}
            </p>
          ) : null}
        </div>

        {!compact && item.isPlaceholder ? (
          <p className="mt-5 border-t border-border-subtle/70 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary/70">
            EDITABLE ENTRY — READY FOR VERIFIED DETAILS
          </p>
        ) : null}
      </article>
    );
  }

  if (props.kind === "leadership") {
    const { item, indexLabel } = props;
    return (
      <article
        className={cn(
          "experience-card-surface relative flex flex-col justify-between border border-border-subtle bg-bg-secondary/95",
          compact ? "p-4" : "p-6",
          className,
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-crimson">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-accent-crimson"
              />
              {indexLabel} {"//"} LEADERSHIP
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
              {item.totalDuration}
            </span>
          </div>

          <h5
            className={cn(
              "mt-3 font-display uppercase tracking-[0.03em] text-text-primary",
              compact
                ? "text-base leading-[1.08]"
                : "text-xl leading-[1.05] sm:text-2xl",
            )}
          >
            {item.organization}
          </h5>

          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
            {item.location}
          </p>

          {!compact ? (
            <ol className="mt-5 space-y-3 border-t border-border-subtle/70 pt-4">
              {item.roles.map((role) => (
                <li
                  key={`${item.id}-${role.title}`}
                  className="border-l border-border-strong pl-3"
                >
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-text-primary">
                    {role.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                    {role.period}
                  </p>
                  {role.note ? (
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {role.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </article>
    );
  }

  if (props.kind === "freelance") {
    const { item, indexLabel } = props;
    return (
      <article
        className={cn(
          "experience-card-surface relative flex flex-col justify-between border border-border-subtle bg-bg-secondary/95",
          compact ? "p-4" : "p-5 sm:p-6",
          className,
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-accent-crimson"
              />
              {indexLabel} {"//"} {item.serviceType}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary/80">
              {item.year}
            </span>
          </div>

          <h5
            className={cn(
              "mt-3 font-display uppercase tracking-[0.03em] text-text-primary",
              compact ? "text-base leading-[1.08]" : "text-xl leading-[1.06]",
            )}
          >
            {item.projectName}
          </h5>

          {!compact ? (
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              {item.shortDescription}
            </p>
          ) : null}
        </div>

        {!compact ? (
          <div className="mt-4 flex items-center justify-between border-t border-border-subtle/70 pt-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary/75">
              FREELANCE
            </span>
            {item.projectUrl ? (
              <a
                href={item.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.projectName}`}
                className="inline-flex min-h-7 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent-crimson"
              >
                VIEW PROJECT
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary/60">
                LINK PENDING
              </span>
            )}
          </div>
        ) : null}
      </article>
    );
  }

  // Competition / Hackathon treatment
  const { item, indexLabel } = props;
  const isWinner = item.result === "WINNER";

  return (
    <article
      className={cn(
        "experience-card-surface relative flex flex-col justify-between border bg-bg-secondary/90",
        isWinner ? "border-accent-crimson/45" : "border-border-subtle",
        compact ? "p-3.5" : "p-5",
        className,
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
            {indexLabel}
            {item.year ? ` // ${item.year}` : ""}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em]",
              getResultBadgeClasses(item.result),
            )}
          >
            {isWinner ? (
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent-crimson"
              />
            ) : null}
            {item.resultLabel ?? item.result}
          </span>
        </div>

        <h5
          className={cn(
            "mt-2.5 font-display uppercase tracking-[0.03em] text-text-primary",
            compact ? "text-sm leading-[1.12]" : "text-lg leading-[1.08]",
          )}
        >
          {item.name}
        </h5>

        {item.organizer ? (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-text-secondary">
            {item.organizer}
          </p>
        ) : null}

        {!compact && item.description ? (
          <p className="mt-3 text-xs leading-relaxed text-text-secondary/90">
            {item.description}
          </p>
        ) : null}
      </div>

      {!compact && (item.certificateUrl || item.eventUrl) ? (
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border-subtle/70 pt-3">
          {item.certificateUrl ? (
            <a
              href={item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${item.name}`}
              className="inline-flex min-h-7 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent-crimson"
            >
              CERTIFICATE
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
          {item.eventUrl ? (
            <a
              href={item.eventUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View event page for ${item.name}`}
              className="inline-flex min-h-7 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary transition-colors hover:text-text-primary"
            >
              EVENT
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
