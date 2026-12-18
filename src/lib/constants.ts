import type { ChapterMeta, DesignTokenSwatch } from "@/types";

export const SITE_IDENTITY = {
  brandName: "STARK SYSTEMS",
  location: "MUMBAI, INDIA",
  philosophy: "IT'S NOT OVER UNTIL YOU GIVE UP.",
  // Placeholder metadata until personal copy is finalized in later modules
  ownerPlaceholder: "[OWNER NAME — PLACEHOLDER]",
  taglinePlaceholder:
    "Editorial software engineering portfolio & systems architecture showcase.",
} as const;

export const BREAKPOINTS = {
  mobile: 320,
  tablet: 768,
  laptop: 1024,
  desktop: 1440,
} as const;

export const MEDIA_QUERIES = {
  tabletUp: `(min-width: ${BREAKPOINTS.tablet}px)`,
  laptopUp: `(min-width: ${BREAKPOINTS.laptop}px)`,
  desktopUp: `(min-width: ${BREAKPOINTS.desktop}px)`,
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

export const DESIGN_TOKEN_SWATCHES: readonly DesignTokenSwatch[] = [
  {
    name: "Primary Background",
    cssVar: "--color-bg-primary",
    tailwindToken: "bg-bg-primary",
    hex: "#050507",
    usage: "Base page canvas and dark editorial negative space.",
  },
  {
    name: "Secondary Background",
    cssVar: "--color-bg-secondary",
    tailwindToken: "bg-bg-secondary",
    hex: "#101014",
    usage: "Elevated bands, editorial panels, and alternating surfaces.",
  },
  {
    name: "Primary Text",
    cssVar: "--color-text-primary",
    tailwindToken: "text-text-primary",
    hex: "#F4F2F0",
    usage: "Headings, display statements, and high-contrast body copy.",
  },
  {
    name: "Secondary Text",
    cssVar: "--color-text-secondary",
    tailwindToken: "text-text-secondary",
    hex: "#A1A1AA",
    usage: "Supporting copy, metadata captions, and muted descriptions.",
  },
  {
    name: "Accent Crimson",
    cssVar: "--color-accent-crimson",
    tailwindToken: "bg-accent-crimson",
    hex: "#B91F32",
    usage: "Selective emphasis, CTAs, focus rings, and interactive states.",
  },
  {
    name: "Border",
    cssVar: "--color-border",
    tailwindToken: "border-border-subtle",
    hex: "#29292D",
    usage: "Hairline architectural dividers and structured grid rules.",
  },
] as const;

export const CHAPTER_REGISTRY: readonly ChapterMeta[] = [
  {
    id: "home",
    index: "01",
    title: "Home / Introduction",
    summary:
      "Full-screen monochrome photography, editorial stats, and intentional negative space.",
    status: "complete",
    targetModule: "Module 03",
  },
  {
    id: "about",
    index: "02",
    title: "About Me",
    summary:
      "Personal narrative, engineering mindset, background, and technical motivation.",
    status: "complete",
    targetModule: "Module 04",
  },
  {
    id: "capabilities",
    index: "03",
    title: "Capabilities",
    summary:
      "Development, Problem Solving, System Architecture, and Communication.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "projects",
    index: "04",
    title: "Featured Projects",
    summary:
      "Selected systems with editorial visuals, architecture notes, stack, and links.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "experience",
    index: "05",
    title: "Experience",
    summary:
      "Engineering roles, internships, leadership, entrepreneurship, and milestones.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "education",
    index: "06",
    title: "Education",
    summary:
      "Academic foundation, technical certifications, and continuous study.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "beyond-code",
    index: "07",
    title: "Beyond Code",
    summary:
      "Creative pursuits, entrepreneurial thinking, and interests outside engineering.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "resume",
    index: "08",
    title: "Resume",
    summary: "Direct preview and downloadable verified engineering resume.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "contact",
    index: "09",
    title: "Contact",
    summary: "Direct communication channels, social links, and inquiry form.",
    status: "planned",
    targetModule: "Upcoming Module",
  },
  {
    id: "footer",
    index: "FINAL",
    title: "Closing Footer",
    summary:
      "~80svh desktop closing composition with oversized typography and collaboration CTA.",
    status: "complete",
    targetModule: "Module 02",
  },
] as const;
