import type { AboutContent } from "@/types";

/**
 * Centralized editable content for Module 04 (About Section).
 */
export const ABOUT_CONTENT: AboutContent = {
  sectionIndex: "01",
  sectionLabel: "THE PERSON BEHIND THE CODE",
  headlineLine1: "NOT JUST A DEVELOPER.",
  headlineLine2Prefix: "A BUILDER OF ",
  headlineLine2Accent: "IDEAS.",
  introLabel: "A LITTLE ABOUT ME",
  paragraphs: [
    "I'm Vishal Barai — a Full Stack Developer and Computer Science Engineering student at MCT's Rajiv Gandhi Institute of Technology in Mumbai, focused on turning practical ideas into AI-powered, user-centric web solutions.",
    "With strong expertise across React, Next.js, JavaScript, and Tailwind CSS on the frontend — alongside REST APIs, Spring Boot, Docker, and database management on the backend — I enjoy working where solid engineering structure meets a sharp eye for UI/UX.",
    // "As a hackathon winner and active student technical leader across RGIT CESS, RGIT FE-Sahyog, and the RGIT Student Council, I learn best by shipping real products — from Cupid 2.0 and Die-ATE Planner to production web platforms. Always open to collaboration and new opportunities in web and AI-driven development.",
  ],
  visual: {
    portraitSrc: "/images/about-portrait.png",
    portraitAlt: "Monochrome editorial portrait of Vishal Barai",
    caption: "CURRENTLY BUILDING / ALWAYS LEARNING",
    editionTag: "CHAPTER 01 // PROFILE",
    disciplineTags: [
      "FULL STACK ENGINEERING",
      "AI-DRIVEN WEB SOLUTIONS",
      "UI/UX & SYSTEMS",
    ],
  },
  philosophyPrefix: "IDEAS MEAN NOTHING UNTIL YOU ",
  philosophyAccent: "BUILD THEM.",
} as const;
