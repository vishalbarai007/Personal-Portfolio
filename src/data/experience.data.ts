import type {
  CompetitionItem,
  ExperienceSectionContent,
  FreelanceProjectItem,
  InternshipItem,
  SignatureMilestone,
} from "@/types";

/**
 * Centralized Experience data for Module 07 (The Signature Journey & Experience Archive).
 *
 * - Internships (2): Doable (verified) + 1 editable placeholder.
 * - Freelance Projects (4): Editable placeholders.
 * - Hackathons & Competitions (8): Editable placeholders with restrained result tiers.
 * - Signature Milestones (6): Normalized `progress` values (0.0 -> 1.0) control exact
 *   placement along `Vishal-signature.svg` independently of the SVG path code.
 */

export const EXPERIENCE_SECTION_CONTENT: ExperienceSectionContent = {
  chapterIndex: "04",
  chapterLabel: "EXPERIENCE // THE SIGNATURE JOURNEY",
  manifestoLine: "EVERY EXPERIENCE LEAVES A MARK.",
  archiveHeading: "THE COMPLETE MARK.",
  archiveSubcopy:
    "Internships, freelance builds, and competitive engineering milestones—each contributing to the signature.",
} as const;

export const INTERNSHIPS: readonly InternshipItem[] = [
  {
    id: "internship-doable-works",
    role: "FULL STACK DEVELOPER",
    organization: "DOABLE WORKS",
    period: "MARCH 2026 - AUG 2026",
    summary:
      "End-to-end full-stack product engineering across user interfaces, backend workflows, and production delivery.",
    isPlaceholder: false,
  },
  {
    id: "internship-safe-health",
    role: "Frontend Developer",
    organization: "[ORGANIZATION — PLACEHOLDER]",
    period: "[DATE RANGE]",
    summary:
      "Editable internship entry ready for your verified role details, timeline, and engineering contributions.",
    isPlaceholder: true,
  },
] as const;

export const FREELANCE_PROJECTS: readonly FreelanceProjectItem[] = [
  {
    id: "freelance-01",
    projectName: "[FREELANCE PROJECT 01]",
    serviceType: "WEB APPLICATION",
    shortDescription:
      "Editable placeholder for a verified client web build and deliverables.",
    year: "[YEAR]",
    projectUrl: null,
    isPlaceholder: true,
  },
  {
    id: "freelance-02",
    projectName: "[FREELANCE PROJECT 02]",
    serviceType: "FRONTEND ARCHITECTURE",
    shortDescription:
      "Editable placeholder for a client interface design and engineering engagement.",
    year: "[YEAR]",
    projectUrl: null,
    isPlaceholder: true,
  },
  {
    id: "freelance-03",
    projectName: "[FREELANCE PROJECT 03]",
    serviceType: "FULL-STACK DELIVERY",
    shortDescription:
      "Editable placeholder for an end-to-end freelance platform or API build.",
    year: "[YEAR]",
    projectUrl: null,
    isPlaceholder: true,
  },
  {
    id: "freelance-04",
    projectName: "[FREELANCE PROJECT 04]",
    serviceType: "INTERACTIVE WEBSITE",
    shortDescription:
      "Editable placeholder for a custom client website or digital product.",
    year: "[YEAR]",
    projectUrl: null,
    isPlaceholder: true,
  },
] as const;

export const COMPETITIONS: readonly CompetitionItem[] = [
  {
    id: "competition-01",
    name: "[HACKATHON / COMPETITION 01]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "WINNER",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-02",
    name: "[HACKATHON / COMPETITION 02]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "WINNER",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-03",
    name: "[HACKATHON / COMPETITION 03]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "FINALIST",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-04",
    name: "[HACKATHON / COMPETITION 04]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "RUNNER-UP",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-05",
    name: "[HACKATHON / COMPETITION 05]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "PARTICIPATED",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-06",
    name: "[HACKATHON / COMPETITION 06]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "PARTICIPATED",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-07",
    name: "[HACKATHON / COMPETITION 07]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "PARTICIPATED",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
  {
    id: "competition-08",
    name: "[HACKATHON / COMPETITION 08]",
    organizer: "[ORGANIZER — PLACEHOLDER]",
    year: "[YEAR]",
    result: "PARTICIPATED",
    certificateUrl: null,
    eventUrl: null,
    isPlaceholder: true,
  },
] as const;

/**
 * Six curated milestone stops mapped by normalized progress (0..1) along the
 * total length of `Vishal-signature.svg`, alternating placements to avoid collisions.
 */
export const SIGNATURE_MILESTONES: readonly SignatureMilestone[] = [
  {
    id: "ms-doable",
    index: "01",
    categoryLabel: "INTERNSHIP",
    title: "FULL STACK DEVELOPER",
    subtitle: "DOABLE",
    meta: "THE FIRST MARK",
    progress: 0.0,
    placement: "right",
    isInitial: true,
  },
  {
    id: "ms-internship-02",
    index: "02",
    categoryLabel: "INTERNSHIP",
    title: "[INTERNSHIP ROLE]",
    subtitle: "[ORGANIZATION — PLACEHOLDER]",
    meta: "02 INTERNSHIPS",
    progress: 0.145,
    placement: "right",
  },
  {
    id: "ms-freelance",
    index: "03",
    categoryLabel: "FREELANCE BUILDS",
    title: "CLIENT ENGINEERING",
    subtitle: "INDEPENDENT DELIVERY",
    meta: "WEB & FULL-STACK",
    countBadge: "04",
    progress: 0.32,
    placement: "top",
  },
  {
    id: "ms-hackathon-wins",
    index: "04",
    categoryLabel: "COMPETITIONS",
    title: "HACKATHON WINS & PODIUMS",
    subtitle: "COMPETITIVE BUILDING",
    meta: "RAPID PROTOTYPING",
    countBadge: "04",
    progress: 0.48,
    placement: "right",
  },
  {
    id: "ms-competitions",
    index: "05",
    categoryLabel: "HACKATHONS",
    title: "SPRINTS & CHALLENGES",
    subtitle: "TEAM ENGINEERING",
    meta: "COLLABORATIVE EVENTS",
    countBadge: "04",
    progress: 0.65,
    placement: "bottom",
  },
  {
    id: "ms-complete",
    index: "06",
    categoryLabel: "THE ARCHIVE",
    title: "14 MARKED MILESTONES",
    subtitle: "FULL EXPERIENCE RECORD",
    meta: "EXPLORE ARCHIVE",
    countBadge: "14",
    progress: 0.97,
    placement: "bottom",
  },
] as const;

export const EXPERIENCE_DATA = {
  internships: INTERNSHIPS,
  freelanceProjects: FREELANCE_PROJECTS,
  competitions: COMPETITIONS,
  milestones: SIGNATURE_MILESTONES,
} as const;
