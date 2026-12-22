import type { ResumeSectionContent } from "@/types";

/**
 * Centralized Resume section content & PDF asset configuration (Module 10).
 *
 * HOW TO ACTIVATE YOUR REAL RESUME LATER:
 * 1. Place your PDF at `public/resume/vishal-barai-resume.pdf` (or update
 *    `asset.filePath` below to any local public path or verified HTTPS URL).
 * 2. Update `asset.pagesLabel` (e.g. "01 PAGE") if desired.
 *
 * `ResumeSection.tsx` automatically detects whether `asset.filePath` exists on
 * disk:
 * - When missing: displays the clearly marked sample document preview and keeps
 *   download/view controls in an honest pending state with zero broken links.
 * - When present: activates live PDF download, new-tab viewing, and real PDF
 *   first-page preview without modifying any component code.
 */
export const RESUME_CONTENT: ResumeSectionContent = {
  sectionIndex: "10",
  sectionLabel: "THE RESUME",
  headlineLine1: "THE DETAILS.",
  headlineLine2: "ON PAPER.",
  description:
    "A concise overview of my background, technical skills, projects and experience.",
  supportingLine:
    "A closer look at my experience, projects, education and the work behind the code.",
  downloadLabel: "DOWNLOAD RESUME",
  viewLabel: "VIEW FULL RESUME",
  sampleStamp: "SAMPLE PREVIEW — REPLACE WITH ORIGINAL RESUME",
  unavailableNote:
    "PDF NOT UPLOADED YET — DROP YOUR FILE AT public/resume/vishal-barai-resume.pdf TO ENABLE LIVE DOWNLOAD & VIEW.",
  asset: {
    filePath:
      "https://drive.google.com/file/d/11x4PDrwB9bVY3pJAya4BJeI5eyxL1eA1/view?usp=sharing",
    downloadUrl:
      "https://drive.google.com/uc?export=download&id=11x4PDrwB9bVY3pJAya4BJeI5eyxL1eA1",
    downloadFilename: "Vishal-Barai-Resume.pdf",
    previewImagePath: "/resume/resume-preview.png",
    formatLabel: "PDF",
    documentTypeLabel: "GENERAL RESUME",
    pagesLabel: "01 PAGE",
  },
} as const;
