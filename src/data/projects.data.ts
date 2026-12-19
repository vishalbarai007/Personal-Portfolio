import type { ProjectItem, ProjectsSectionContent } from "@/types";

/**
 * Centralized Projects Exhibition & Archive data.
 *
 * Rules:
 * - Exactly 5 projects are marked `featured: true` for the main Selected Works exhibition.
 * - All remaining projects (`featured: false`) automatically populate the Project Archive modal.
 * - Add real screenshots under `public/images/projects/` and verified GitHub / Live URLs here;
 *   missing URLs are omitted cleanly and missing screenshots fall back to an editorial plate.
 */

export const PROJECTS_SECTION_CONTENT: ProjectsSectionContent = {
  sectionIndex: "03",
  sectionLabel: "SELECTED WORKS",
  headlineLine1: "IDEAS MADE",
  headlineLine2: "TANGIBLE.",
  introDescription:
    "A collection of products, experiments, and digital experiences built through curiosity, problem-solving, and execution.",
  archiveCtaKicker: "BEYOND THE SELECTED",
  archiveCtaSubcopy: "More experiments. More ideas. More things built.",
  archiveCtaLabel: "EXPLORE ALL WORKS",
  archiveModalKicker: "PROJECT ARCHIVE / COMPLETE COLLECTION",
  archiveModalHeading: "THE REST OF THE WORK.",
  archiveModalDescription:
    "Experiments, explorations, and projects beyond the selected collection.",
} as const;

export const PROJECTS_DATA: readonly ProjectItem[] = [
  // --- FEATURED PROJECTS (EXACTLY 5) ---
  {
    id: "adventurer",
    title: "ADVENTURER",
    category: "TRAVEL & TREKKING PLATFORM",
    description:
      "A travel and trekking web platform focused on discovering trails, exploring outdoor destinations, and organizing trip details inside a clean, visual-first experience.",
    shortDescription:
      "Travel and trekking platform for discovering routes and planning outdoor trips.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/adventurer.jpg",
    imageAlt: "Adventurer travel and trekking platform preview",
    aspectClassName: "aspect-[16/9]",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "die-ate-planner",
    title: "DIE-ATE PLANNER",
    category: "GENERATIVE AI / HEALTH",
    description:
      "A generative AI diet planning application built to turn personal dietary preferences and everyday goals into structured, actionable meal plans.",
    shortDescription:
      "Generative AI diet planning application for structured meal guidance.",
    technologies: ["Python", "Generative AI", "LLM APIs", "React"],
    image: "/images/projects/die-ate-planner.jpg",
    imageAlt: "Die-ATE Planner generative AI diet application preview",
    aspectClassName: "aspect-[16/10]",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "3d-terrain-visualizer",
    title: "3D TERRAIN VISUALIZER",
    category: "CREATIVE / 3D VISUALIZATION",
    description:
      "An interactive terrain conversion and 3D visualization tool transforming elevation inputs into explorable, responsive topographic surfaces in the browser.",
    shortDescription:
      "Interactive terrain conversion and 3D topography visualization in the browser.",
    technologies: ["Three.js", "JavaScript", "WebGL", "HTML", "CSS"],
    image: "/images/projects/3d-terrain-visualizer.jpg",
    imageAlt: "3D Terrain Visualizer interactive topography preview",
    aspectClassName: "aspect-[16/10]",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "farmer-buyer-platform",
    title: "FARMER–BUYER PLATFORM",
    category: "FULL-STACK MARKETPLACE",
    description:
      "An agricultural marketplace web application designed to connect farmers directly with buyers through clear produce listings and straightforward order workflows.",
    shortDescription:
      "Agricultural marketplace connecting farmers directly with buyers.",
    technologies: ["React", "FastAPI", "Python", "Database"],
    image: "/images/projects/farmer-buyer-platform.jpg",
    imageAlt: "Farmer-Buyer agricultural marketplace preview",
    aspectClassName: "aspect-[16/10]",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "food-nutrition-analyzer",
    title: "FOOD NUTRITION ANALYZER",
    category: "AI / COMPUTER VISION",
    description:
      "An intelligent food analysis tool combining image processing and nutritional lookup workflows to identify meals and surface practical dietary breakdowns.",
    shortDescription:
      "Food analysis tool surfacing nutritional breakdowns from meal inputs.",
    technologies: ["Python", "Computer Vision", "Image Processing", "AI"],
    image: "/images/projects/food-nutrition-analyzer.jpg",
    imageAlt: "Food Nutrition Analyzer application preview",
    aspectClassName: "aspect-[16/10]",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    isPlaceholder: true,
  },

  // --- ARCHIVE PROJECTS (DERIVED DYNAMICALLY FROM featured: false) ---
  {
    id: "blood-bank-management-system",
    title: "BLOOD BANK MANAGEMENT SYSTEM",
    category: "HEALTHCARE / WEB SYSTEM",
    description:
      "A structured management platform for tracking donor records, blood stock availability, and request workflows cleanly.",
    shortDescription:
      "Donor records, blood inventory, and request coordination web system.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    image: "/images/projects/blood-bank-management-system.jpg",
    imageAlt: "Blood Bank Management System preview",
    aspectClassName: "aspect-[16/9]",
    githubUrl: null,
    liveUrl: null,
    featured: false,
    isPlaceholder: true,
  },
  {
    id: "cupid-2-0",
    title: "CUPID2.0",
    category: "HACKATHON / INTERACTIVE WEB",
    description:
      "A Valentine's Day hackathon web project focused on rapid prototyping, playful user interaction, and responsive UI execution.",
    shortDescription:
      "Valentine's Day hackathon experiment exploring playful web interactions.",
    technologies: ["React", "JavaScript", "CSS"],
    image: "/images/projects/cupid-2-0.jpg",
    imageAlt: "Cupid2.0 hackathon web project preview",
    aspectClassName: "aspect-[16/9]",
    githubUrl: null,
    liveUrl: null,
    featured: false,
    isPlaceholder: true,
  },
] as const;

export function getFeaturedProjects(): readonly ProjectItem[] {
  return PROJECTS_DATA.filter((project) => project.featured);
}

export function getArchiveProjects(): readonly ProjectItem[] {
  return PROJECTS_DATA.filter((project) => !project.featured);
}
