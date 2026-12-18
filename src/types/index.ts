/**
 * Shared domain and layout types for STARK SYSTEMS.
 * Data structures remain decoupled from UI components so each chapter
 * can evolve independently across upcoming modules.
 */

export type ChapterId =
  | "home"
  | "about"
  | "capabilities"
  | "projects"
  | "experience"
  | "education"
  | "beyond-code"
  | "resume"
  | "contact"
  | "footer";

export interface ChapterMeta {
  readonly id: ChapterId;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly status: "planned" | "in-progress" | "complete";
  readonly targetModule: string;
}

export interface NavigationItem {
  readonly id: ChapterId;
  readonly index: string;
  readonly label: string;
  readonly href: `#${ChapterId}`;
}

export interface SocialLinkItem {
  readonly id: "github" | "linkedin" | "instagram" | "email";
  readonly label: string;
  /** Set to a verified URL or mailto: address once configured. Null marks an unconfigured placeholder. */
  readonly href: string | null;
  readonly external: boolean;
  /** When true, omit completely from rendered UI until a real href is configured. */
  readonly hideWhenUnconfigured?: boolean;
  readonly placeholderNote: string;
}

export interface HeroStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  /** Marks placeholder values until verified personal metrics are supplied. */
  readonly isPlaceholder?: boolean;
}

export interface HeroBackgroundConfig {
  /** Public path or URL to the hero photograph (default: /images/hero-background.jpg). */
  readonly src: string;
  readonly alt: string;
  /** Responsive CSS object-position classes to preserve focal subject across breakpoints. */
  readonly objectPositionClassName: string;
}

export interface HeroContent {
  readonly srTitle: string;
  readonly background: HeroBackgroundConfig;
  readonly stats: readonly HeroStat[];
  readonly location: string;
  readonly philosophy: string;
}

export interface AboutVisualConfig {
  /** Optional public path to a personal portrait (default: /images/about-portrait.jpg). */
  readonly portraitSrc: string;
  readonly portraitAlt: string;
  readonly caption: string;
  readonly editionTag: string;
  readonly disciplineTags: readonly string[];
}

export interface AboutContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly headlineLine1: string;
  readonly headlineLine2Prefix: string;
  readonly headlineLine2Accent: string;
  readonly introLabel: string;
  readonly paragraphs: readonly string[];
  readonly visual: AboutVisualConfig;
  readonly philosophyPrefix: string;
  readonly philosophyAccent: string;
}

export interface CapabilityItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly year: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly contributions: readonly string[];
  readonly liveUrl?: string;
  readonly repositoryUrl?: string;
  readonly imageSrc?: string;
  readonly imageAlt?: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly location?: string;
  readonly summary: string;
  readonly achievements: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly details?: readonly string[];
}

export interface DesignTokenSwatch {
  readonly name: string;
  readonly cssVar: string;
  readonly tailwindToken: string;
  readonly hex: string;
  readonly usage: string;
}
