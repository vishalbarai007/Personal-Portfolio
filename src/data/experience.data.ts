import type {
  CompetitionItem,
  ExperienceSectionContent,
  FreelanceProjectItem,
  InternshipItem,
  LeadershipRoleItem,
  SignatureMilestone,
} from "@/types";

/**
 * Centralized Experience data for Module 07 (The Signature Journey & Experience Archive).
 *
 * - Internships & Work (2): Doable Works and Safe Health.
 * - Leadership & Campus Roles (3): RGIT CESS, RGIT FE-Sahyog, and RGIT Student Council.
 * - Freelance Projects (5): Verified client builds and security engagements.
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
    "Industry roles, campus technical leadership, freelance builds, and competitive engineering milestones—each contributing to the signature.",
} as const;

export const INTERNSHIPS: readonly InternshipItem[] = [
  {
    id: "internship-doable-works",
    role: "FULL STACK ENGINEER",
    organization: "DOABLE WORKS",
    period: "July 2026 - October 2026",
    location: "Mumbai, India",
    summary:
      "Developed scalable Next.js web application modules, responsive landing pages, and admin dashboards while following SDLC best practices. Engineered asynchronous backend API workflows, data ingestion pipelines, and OAuth2/Basic Auth/JWT-secured microservice integrations with rate limiting, robust error handling, and automated integration tests. Architected a custom Claude skill for internal operations, cutting LLM token usage by 80% while speeding up workflow execution.",
    isPlaceholder: false,
  },
  {
    id: "internship-safe-health",
    role: "FRONTEND DEVELOPER",
    organization: "SAFE HEALTH",
    period: "January 2025 - March 2025",
    summary:
      "Built frontend product interfaces using AI-assisted frontend development workflows.",
    isPlaceholder: false,
  },
] as const;

export const LEADERSHIP_ROLES: readonly LeadershipRoleItem[] = [
  {
    id: "leadership-rgit-cess",
    organization: "RGIT CESS — COMPUTER ENGINEERING STUDENTS SOCIETY",
    totalDuration: "2 YEARS 3 MONTHS",
    location: "Mumbai, Maharashtra, India",
    isCurrent: true,
    roles: [
      {
        title: "Assistant Lead",
        period: "August 2026 - Present",
      },
      {
        title: "Web Secretary",
        period: "June 2025 - August 2026",
      },
      {
        title: "Head of Web Development",
        period: "October 2024 - June 2025",
      },
    ],
  },
  {
    id: "leadership-rgit-fe-sahyog",
    organization: "RGIT FE-SAHYOG",
    totalDuration: "1 YEAR 7 MONTHS",
    location: "Mumbai, Maharashtra, India",
    isCurrent: true,
    roles: [
      {
        title: "Advisory",
        period: "August 2026 - Present",
        note: "Member of Advisory for current core.",
      },
      {
        title: "Founding Vice President",
        period: "June 2025 - August 2026",
      },
    ],
  },
  {
    id: "leadership-rgit-student-council",
    organization: "RGIT STUDENT COUNCIL",
    totalDuration: "5 MONTHS",
    location: "Mumbai, Maharashtra, India",
    isCurrent: false,
    roles: [
      {
        title: "Technical Head",
        period: "February 2025 - June 2025",
      },
    ],
  },
] as const;

export const FREELANCE_PROJECTS: readonly FreelanceProjectItem[] = [
  {
    id: "freelance-sauce",
    projectName: "Sauce",
    serviceType: "SECURITY & REMEDIATION",
    shortDescription:
      "Audited and resolved critical security compromises for Indian consumer VC firm Sauce.vc—identifying and removing 300+ hidden backdoors, malicious MU plugins, and 30,000+ injected posts.",
    year: "2026",
    projectUrl: "https://sauce.vc/",
    isPlaceholder: false,
  },
  {
    id: "freelance-bonsai-vatika",
    projectName: "Bonsai Vatika",
    serviceType: "WEB DEVELOPMENT",
    shortDescription:
      "Developed the website under Doable Works for Bonsai Vatika, a private bonsai garden, suiseki studio, and art gallery in Karjat showcasing 1,000+ living collections and artworks.",
    year: "2026",
    projectUrl: "https://bonsaivatika.com/",
    isPlaceholder: false,
  },
  {
    id: "freelance-nuvola-spirits",
    projectName: "Nuvola Spirits",
    serviceType: "BRAND WEBSITE",
    shortDescription:
      "Built the digital brand experience for Nuvola Spirits, an Indian craft beverage house behind globally inspired premium spirits and liqueurs including Mikiamo and Seoulmate.",
    year: "2025",
    projectUrl: "https://www.nuvolaspirits.com/",
    isPlaceholder: false,
  },
  {
    id: "freelance-phoenix-infracon",
    projectName: "Phoenix Infracon Solutions",
    serviceType: "CORPORATE WEBSITE",
    shortDescription:
      "Developed the corporate website for Phoenix Infracon Solutions, a Navi Mumbai heavy-lifting and industrial equipment rental provider serving core infrastructure sectors.",
    year: "2024",
    projectUrl: "https://phoenixinfra.in/",
    isPlaceholder: false,
  },
  {
    id: "freelance-infero",
    projectName: "Infero",
    serviceType: "E-COMMERCE PLATFORM",
    shortDescription:
      "Developed a full-featured clothing e-commerce platform with product catalog browsing, responsive storefront design, and streamlined online shopping workflows.",
    year: "2023",
    projectUrl: null,
    isPlaceholder: false,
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

export const TOTAL_EXPERIENCE_ENTRIES =
  INTERNSHIPS.length +
  LEADERSHIP_ROLES.length +
  FREELANCE_PROJECTS.length +
  COMPETITIONS.length;

/**
 * Six curated milestone stops mapped by normalized progress (0..1) along the
 * total length of `Vishal-signature.svg`, alternating placements to avoid collisions.
 */
export const SIGNATURE_MILESTONES: readonly SignatureMilestone[] = [
  {
    id: "ms-doable",
    index: "01",
    categoryLabel: "INTERNSHIP",
    title: "FULL STACK ENGINEER",
    subtitle: "DOABLE WORKS",
    meta: "THE FIRST MARK",
    progress: 0.0,
    placement: "right",
    isInitial: true,
  },
  {
    id: "ms-internship-02",
    index: "02",
    categoryLabel: "INTERNSHIP",
    title: "FRONTEND DEVELOPER",
    subtitle: "SAFE HEALTH",
    meta: "02 INTERNSHIPS",
    progress: 0.145,
    placement: "right",
  },
  {
    id: "ms-freelance",
    index: "03",
    categoryLabel: "CAMPUS LEADERSHIP",
    title: "RGIT CESS, FE-SAHYOG & COUNCIL",
    subtitle: "LEADERSHIP & TECHNICAL HEAD",
    meta: "03 ORGANIZATIONS",
    countBadge: "03",
    progress: 0.32,
    placement: "top",
  },
  {
    id: "ms-hackathon-wins",
    index: "04",
    categoryLabel: "FREELANCE BUILDS",
    title: "CLIENT ENGINEERING",
    subtitle: "INDEPENDENT DELIVERY",
    meta: "WEB, E-COMMERCE & SECURITY",
    countBadge: String(FREELANCE_PROJECTS.length).padStart(2, "0"),
    progress: 0.48,
    placement: "right",
  },
  {
    id: "ms-competitions",
    index: "05",
    categoryLabel: "HACKATHONS",
    title: "HACKATHON WINS & SPRINTS",
    subtitle: "COMPETITIVE ENGINEERING",
    meta: "RAPID PROTOTYPING",
    countBadge: "08",
    progress: 0.65,
    placement: "bottom",
  },
  {
    id: "ms-complete",
    index: "06",
    categoryLabel: "THE ARCHIVE",
    title: `${TOTAL_EXPERIENCE_ENTRIES} MARKED MILESTONES`,
    subtitle: "FULL EXPERIENCE RECORD",
    meta: "EXPLORE ARCHIVE",
    countBadge: String(TOTAL_EXPERIENCE_ENTRIES).padStart(2, "0"),
    progress: 0.97,
    placement: "bottom",
  },
] as const;

export const EXPERIENCE_DATA = {
  internships: INTERNSHIPS,
  leadershipRoles: LEADERSHIP_ROLES,
  freelanceProjects: FREELANCE_PROJECTS,
  competitions: COMPETITIONS,
  milestones: SIGNATURE_MILESTONES,
} as const;
