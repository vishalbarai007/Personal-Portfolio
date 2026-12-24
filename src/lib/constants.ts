import type { ChapterMeta, DesignTokenSwatch } from "@/types";

export const SITE_IDENTITY = {
  title: "Vishal - Barai",
  brandName: "Vishal Barai",
  location: "MUMBAI, INDIA",
  philosophy: "IT'S NOT OVER UNTIL YOU GIVE UP.",
  ownerName: "Vishal Barai",
  tagline:
    "Vishal Barai is a Full Stack Developer and Computer Science Engineering student in Mumbai building AI-powered, user-centric web applications with Next.js, React, TypeScript, and Spring Boot.",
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
    status: "complete",
    targetModule: "Module 05",
  },
  {
    id: "projects",
    index: "04",
    title: "Featured Projects",
    summary:
      "Selected systems with editorial visuals, architecture notes, stack, and links.",
    status: "complete",
    targetModule: "Module 06",
  },
  {
    id: "experience",
    index: "05",
    title: "Experience",
    summary:
      "The Signature Journey — scroll-driven handwritten timeline and 14-entry archive across internships, freelance builds, and competitions.",
    status: "complete",
    targetModule: "Module 07",
  },
  {
    id: "education",
    index: "06",
    title: "Education",
    summary:
      "The Foundation — three Swiss-editorial academic records plus fullscreen Academic Archive modal.",
    status: "complete",
    targetModule: "Module 08",
  },
  {
    id: "beyond-code",
    index: "07",
    title: "Beyond Code",
    summary:
      "VOL. 01 — The Human Edition: interactive 5-spread personal magazine, perspective insert, music corner, and closing collage.",
    status: "complete",
    targetModule: "Module 09",
  },
  {
    id: "resume",
    index: "08",
    title: "Resume",
    summary:
      "The Details. On Paper — stacked-panel editorial resume preview, metadata, and PDF download/view actions.",
    status: "complete",
    targetModule: "Module 10",
  },
  {
    id: "contact",
    index: "09",
    title: "Contact",
    summary:
      "The Final Chapter — oversized closing headline, direct email CTA, GitHub & LinkedIn, and signature closing bar.",
    status: "complete",
    targetModule: "Module 11",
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
