import type { HeroContent } from "@/types";

/**
 * Single source of truth for Chapter 00 (Hero / Introduction).
 * Replace placeholder statistics and drop the hero photograph at
 * `public/images/hero-background.jpg` without touching hero components.
 */
export const HERO_CONTENT: HeroContent = {
  srTitle: "Software Engineering Portfolio — Mumbai, India",
  background: {
    src: "/images/hero-background.png",
    alt: "Cinematic monochrome atmospheric portrait background",
    objectPositionClassName:
      "object-[64%_center] sm:object-[60%_center] lg:object-center",
  },
  stats: [
    {
      id: "years-building",
      value: "03+",
      label: "YEARS BUILDING",
      isPlaceholder: true,
    },
    {
      id: "projects-built",
      value: "12+",
      label: "PROJECTS BUILT",
      isPlaceholder: true,
    },
    {
      id: "technologies",
      value: "05+",
      label: "TECHNOLOGIES",
      isPlaceholder: true,
    },
  ],
  location: "MUMBAI, INDIA",
  philosophy: "IT'S NOT OVER UNTIL YOU GIVE UP.",
} as const;
