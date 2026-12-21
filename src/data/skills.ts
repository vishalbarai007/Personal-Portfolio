import type { CapabilitiesContent } from "@/types";

/**
 * Centralized editable content for Module 05 (Capabilities / Technical Manifesto).
 * Categories, descriptions, detail notes, and technologies are initial structured
 * content suggestions and can be freely edited without modifying components.
 */
export const CAPABILITIES_CONTENT: CapabilitiesContent = {
  sectionIndex: "02",
  sectionLabel: "THE TOOLKIT",
  sectionSubtitle: "CAPABILITIES — WHAT I BRING TO THE TABLE.",
  headlineLine1: "I DON'T JUST USE TOOLS.",
  headlineLine2Prefix: "I ",
  headlineLine2Accent: "BUILD",
  headlineLine2Suffix: " WITH THEM.",
  introDescription:
    "From designing interfaces to engineering backend systems, I enjoy working across the stack to turn ideas into functional, thoughtful products.",
  categories: [
    {
      id: "frontend-engineering",
      index: "01",
      title: "FRONTEND ENGINEERING",
      description:
        "Building responsive, interactive, and visually polished web experiences.",
      focusArea: "Interfaces & Component Architecture",
      detailNote:
        "Structuring maintainable React and Next.js applications with strict TypeScript, semantic markup, responsive layouts, and clean design token systems.",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
      ],
      isPlaceholder: false,
    },
    {
      id: "backend-databases",
      index: "02",
      title: "BACKEND & DATABASES",
      description:
        "Developing REST APIs, application logic, database structures, and containerized backend systems.",
      focusArea: "APIs, Data Pipelines & Infrastructure",
      detailNote:
        "Engineering asynchronous REST APIs, Spring Boot services, JWT-secured authentication workflows, relational and document databases, and Docker-containerized deployments.",
      technologies: [
        "Spring Boot",
        "REST APIs",
        "Docker",
        "Python",
        "FastAPI",
        "Node.js",
        "MySQL",
        "Firebase",
        "Firestore",
        "JWT Auth",
      ],
      isPlaceholder: false,
    },
    {
      id: "ai-intelligent-systems",
      index: "03",
      title: "AI & INTELLIGENT SYSTEMS",
      description:
        "Exploring AI-powered applications, generative AI integrations, computer vision, and intelligent workflows.",
      focusArea: "Applied AI & Practical Workflows",
      detailNote:
        "Integrating LLM APIs, image processing, and computer vision pipelines into real applications focused on solving concrete user problems.",
      technologies: [
        "Generative AI",
        "LLM APIs",
        "Computer Vision",
        "Image Processing",
        "Python",
      ],
      isPlaceholder: false,
    },
    {
      id: "creative-development",
      index: "04",
      title: "CREATIVE DEVELOPMENT",
      description:
        "Combining design, interaction, animation, and creative coding to build memorable digital experiences.",
      focusArea: "Interaction Design & Motion Craft",
      detailNote:
        "Pairing bold editorial typography with purposeful scroll choreography, subtle micro-interactions, and responsive visual polish.",
      technologies: [
        "Three.js",
        "GSAP",
        "Framer Motion",
        "UI/UX",
        "Interactive Web Experiences",
      ],
      isPlaceholder: false,
    },
  ],
  marqueeItems: [
    "REACT",
    "NEXT.JS",
    "TYPESCRIPT",
    "SPRING BOOT",
    "REST APIS",
    "DOCKER",
    "TAILWIND CSS",
    "PYTHON",
    "FASTAPI",
    "THREE.JS",
    "GSAP",
    "FIREBASE",
  ],
  closingLine1: "THE RIGHT TOOL.",
  closingLine2: "THE RIGHT IDEA.",
  closingLine3Prefix: "THE RIGHT ",
  closingLine3Accent: "EXECUTION.",
} as const;
