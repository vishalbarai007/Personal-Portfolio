import type { AboutContent } from "@/types";

/**
 * Centralized editable content for Module 04 (About Section).
 * All personal biography copy is clearly structured as editable placeholder text
 * until replaced with your final personal narrative.
 */
export const ABOUT_CONTENT: AboutContent = {
  sectionIndex: "01",
  sectionLabel: "THE PERSON BEHIND THE CODE",
  headlineLine1: "NOT JUST A DEVELOPER.",
  headlineLine2Prefix: "A BUILDER OF ",
  headlineLine2Accent: "IDEAS.",
  introLabel: "A LITTLE ABOUT ME",
  paragraphs: [
    "I'm a Computer Engineering student, software developer, and builder focused on turning practical ideas into dependable digital products. I enjoy working at the point where clear engineering structure meets thoughtful design.",
    "Across both frontend interfaces and backend systems, I like understanding how pieces fit together—from clean component architecture and responsive interactions to APIs, data flow, and system reliability.",
    "Much of my time goes into exploring AI, modern web technologies, and new engineering tools through hands-on experimentation. I learn best by building real solutions, testing assumptions, and iterating until the work feels solid.",
  ],
  visual: {
    portraitSrc: "/images/about-portrait.jpg",
    portraitAlt: "Monochrome editorial portrait",
    caption: "CURRENTLY BUILDING / ALWAYS LEARNING",
    editionTag: "CHAPTER 01 // PROFILE",
    disciplineTags: [
      "COMPUTER ENGINEERING",
      "FRONTEND & BACKEND",
      "AI & PRACTICAL SYSTEMS",
    ],
  },
  philosophyPrefix: "IDEAS MEAN NOTHING UNTIL YOU ",
  philosophyAccent: "BUILD THEM.",
} as const;
