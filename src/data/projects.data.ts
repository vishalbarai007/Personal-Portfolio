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
    id: 'forest-fire',
    title: 'Forest Fire',
    category: 'AI & Geospatial',
    description:
      'A real-time forest fire prediction, spread simulation, and evacuation routing platform tailored for Uttarakhand. It combines CNN/U-Net burn-risk predictions (.npy grids) and Cellular Automata fire spread modeling with a FastAPI backend featuring a D* Lite safe-pathfinding endpoint (/get-safe-path), visualized on an interactive Next.js and Leaflet map UI.',
    shortDescription:
      'AI/ML wildfire spread simulator and D* Lite evacuation routing system.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'CNN / U-Net',
      'Cellular Automata',
      'D* Lite',
      'Leaflet',
    ],
    image: '/images/projects/forest-fire.jpg',
    imageAlt: 'Forest Fire real-time simulation and evacuation routing map for Uttarakhand',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Forest-Fire',
    liveUrl: null,
    featured: true,
    year: '2026',
    problem:
      'Wildfire response teams and residents in mountainous regions like Uttarakhand need both forward-looking fire spread simulations and dynamic, road-aware evacuation paths as burning zones shift in real time.',
    solution:
      'Built a micro-model architecture pairing CNN/U-Net `.npy` prediction grids with a Cellular Automata spread simulator behind a FastAPI server exposing a D* Lite pathfinding endpoint (`/get-safe-path`), rendered on a light-mode Next.js and Leaflet map highlighting state boundaries, roads, vegetation, and active fire regions.',
    isPlaceholder: true,
  },
  {
    id: 'adventurer',
    title: 'Adventurer',
    category: 'Full-Stack Web',
    description:
      'A comprehensive, user-friendly tour, travel, and trekking discovery platform built for adventure enthusiasts. Provides curated destination details, easy navigation, and engaging visual content across trails and itineraries.',
    shortDescription:
      'Full-stack tour, travel, and trekking discovery platform for adventure enthusiasts.',
    technologies: ['TypeScript', 'React.js', 'Flask', 'Node.js', 'Express.js', 'Firebase', 'Cloudinary'],
    image: '/images/projects/adventurer.png',
    imageAlt: 'Adventurer travel and trekking discovery platform interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Adventurer',
    liveUrl: null,
    featured: true,
    year: '2026',
    problem:
      'Trekking and travel information is often scattered across fragmented blogs and booking sites, making route discovery and planning tedious.',
    solution:
      'Built a centralized full-stack web platform combining a responsive React/TypeScript frontend with Flask and Express APIs, Firebase storage, and Cloudinary media optimization.',
    isPlaceholder: true,
  },
  {
    id: 'momentum-science-academy',
    title: 'Momentum Science Academy',
    category: 'Full-Stack Platform',
    description:
      'A full-stack marketing and student resource management platform for Momentum Science Academy. Containerized and deployed on a Hostinger VPS with Docker and automated GitHub Actions CI/CD.',
    shortDescription:
      'Marketing and student resource management platform deployed with Docker and CI/CD.',
    technologies: ['Next.js', 'TypeScript', 'Spring Boot', 'MySQL', 'Docker', 'GitHub Actions'],
    image: '/images/projects/momentum.jpg',
    imageAlt: 'Momentum Science Academy website and student resource portal',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Momentum-Science-Academy',
    liveUrl: null,
    featured: true,
    year: '2026',
    problem:
      'The academy needed a unified online presence to market programs while giving students structured, reliable access to academic resources.',
    solution:
      'Engineered a Next.js and Spring Boot application backed by MySQL, containerized with Docker, and automated via GitHub Actions on a Hostinger VPS.',
    isPlaceholder: true,
  },
  {
    id: 'floatchat',
    title: 'FloatChat',
    category: 'AI & Data Platforms',
    description:
      'An interactive 3D oceanographic analytics platform designed to transform oceanographic research by enabling natural querying of ARGO float NetCDF datasets.',
    shortDescription:
      'Interactive 3D oceanographic analytics platform for querying ARGO float datasets.',
    technologies: ['Next.js', 'TypeScript', 'Three.js', 'AWS'],
    image: '/images/projects/floatchat.jpg',
    imageAlt: 'FloatChat 3D oceanographic analytics and ARGO float visualization',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/FloatChat',
    liveUrl: null,
    featured: true,
    year: '2026',
    problem:
      'Exploring and querying raw NetCDF oceanographic data from ARGO floats is complex and inaccessible without specialized scientific tooling.',
    solution:
      'Developed a Next.js and Three.js web platform backed by an 11-service AWS cloud architecture to visualize and query float telemetry interactively.',
    isPlaceholder: true,
  },
  {
    id: 'dzap-linux',
    title: 'DZap-Linux',
    category: 'Systems & Security',
    description:
      'Linux frontend and tooling companion for DZap-Forensics, a Rust-based bootable Live USB data recovery and NIST SP 800-88 / DoD 5220.22-M media sanitization engine with file carving capabilities.',
    shortDescription:
      'Bootable Live USB data recovery and NIST SP 800-88 media sanitization utility.',
    technologies: ['TypeScript', 'Rust', 'Linux'],
    image: '/images/projects/dzap-linux.jpg',
    imageAlt: 'DZap-Linux forensic data recovery and disk sanitization interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: null, // Private repository
    liveUrl: null,
    featured: true,
    year: '2026',
    problem:
      'Safe disk decommissioning and forensic data recovery typically require separate, complex command-line utilities with high risk of operator error.',
    solution:
      'Paired a Rust-based recovery and standards-compliant wiping engine with a dedicated TypeScript/Linux Live USB workflow for streamlined execution.',
    isPlaceholder: true,
  },


  // --- ARCHIVE PROJECTS (DERIVED DYNAMICALLY FROM featured: false) ---
  {
    id: 'doable-frontend-claude',
    title: 'Doable Frontend Claude',
    category: 'AI Tooling & Automation',
    description:
      'A Claude skills-based frontend repository developed for building and templatizing client landing pages using AI agent workflows and reusable design patterns.',
    shortDescription:
      'Claude skills repository for AI-assisted frontend landing page generation.',
    technologies: ['JavaScript', 'Claude Code', 'AI Agents'],
    image: '/images/projects/doable-frontend-claude.jpg',
    imageAlt: 'Doable Frontend Claude agent skill workflow diagram',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: null, // Private fork repository
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Repeatedly scaffolding and styling agency landing pages from scratch slows delivery and introduces inconsistent frontend patterns.',
    solution:
      'Structured modular `.claude-plugin` skills and templatized workflows to accelerate AI-assisted frontend builds.',
    isPlaceholder: true,
  },
  {
    id: 'certificate-verifier',
    title: 'Certificate Verifier',
    category: 'Web Application',
    description:
      'A TypeScript-based web application designed to streamline the verification and validation of digital certificates.',
    shortDescription:
      'Web application for validating and verifying digital certificates.',
    technologies: ['TypeScript'],
    image: '/images/projects/certificate-verifier.jpg',
    imageAlt: 'Certificate Verifier web application interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Certificate-Verifier',
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Manually checking the authenticity of issued digital certificates is slow and prone to verification errors.',
    solution:
      'Created a streamlined TypeScript verification interface to validate certificate records quickly.',
    isPlaceholder: true,
  },
  {
    id: 'image-shredder-reconstruction',
    title: 'Image Shredder Reconstruction',
    category: 'Computer Vision & Algorithms',
    description:
      'A technical project focused on reconstructing shredded image strips back into their original cohesive visual form.',
    shortDescription:
      'Algorithmic reconstruction of shredded image strips into a complete image.',
    technologies: ['Python', 'Image Processing'],
    image: '/images/projects/image-shredder-reconstruction.jpg',
    imageAlt: 'Image Shredder Reconstruction visual workflow',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Image-Shredder-Reconstruction',
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Reassembling fragmented or shredded image strips manually is impractical as strip count increases.',
    solution:
      'Designed an automated reconstruction approach to align and stitch image fragments based on edge similarity.',
    isPlaceholder: true,
  },
  {
    id: 'dynamic-wallpaper',
    title: 'Dynamic Wallpaper',
    category: 'Desktop Utility',
    description:
      'A Python automation utility for GNOME desktops that dynamically changes wallpapers based on time of day, weather conditions, or system light/dark mode using Unsplash or local image collections.',
    shortDescription:
      'GNOME desktop utility that swaps wallpapers by time, weather, or system theme.',
    technologies: ['Python', 'GNOME', 'Unsplash API', 'Linux'],
    image: '/images/projects/dynamic-wallpaper.jpg',
    imageAlt: 'Dynamic Wallpaper GNOME desktop automation utility',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/DYNAMIC-WALLPAPER',
    liveUrl: null,
    featured: false,
    year: '2025',
    problem:
      'Desktop backgrounds remain static unless manually changed, ignoring ambient context like time of day or active light/dark themes.',
    solution:
      'Built a lightweight Python script integrated directly with GNOME to fetch and switch wallpapers automatically based on context and theme changes.',
    isPlaceholder: true,
  },
  {
    id: 'cupid-2',
    title: 'Cupid 2.0',
    category: 'Hackathon / Web App',
    description:
      'A React-based dating platform built during the Programmer’s Date Hackathon, featuring an interactive match quiz, AI gift recommendations, curated date ideas, and an integrated AI chatbot named Cupid.',
    shortDescription:
      'Hackathon dating platform featuring a match quiz, AI date ideas, and chatbot.',
    technologies: ['TypeScript', 'React.js', 'JavaScript', 'Tailwind CSS'],
    image: '/images/projects/cupid.jpg',
    imageAlt: 'Cupid 2.0 dating platform and AI chatbot interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Cupid2.0-Programmer-sDate',
    liveUrl: null,
    featured: false,
    year: '2025',
    problem:
      'Standard dating apps rarely help users move from matching to actually planning meaningful conversations or dates.',
    solution:
      'Built an interactive React and Tailwind CSS platform combining a compatibility quiz with AI-driven gift suggestions, date ideas, and a conversational chatbot.',
    isPlaceholder: true,
  }, {
    id: 'doable-frontend-claude',
    title: 'Doable Frontend Claude',
    category: 'AI Tooling & Automation',
    description:
      'A Claude skills-based frontend repository developed for building and templatizing client landing pages using AI agent workflows and reusable design patterns.',
    shortDescription:
      'Claude skills repository for AI-assisted frontend landing page generation.',
    technologies: ['JavaScript', 'Claude Code', 'AI Agents'],
    image: '/images/projects/doable-frontend-claude.jpg',
    imageAlt: 'Doable Frontend Claude agent skill workflow diagram',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: null, // Private fork repository
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Repeatedly scaffolding and styling agency landing pages from scratch slows delivery and introduces inconsistent frontend patterns.',
    solution:
      'Structured modular `.claude-plugin` skills and templatized workflows to accelerate AI-assisted frontend builds.',
    isPlaceholder: true,
  },
  {
    id: 'certificate-verifier',
    title: 'Certificate Verifier',
    category: 'Web Application',
    description:
      'A TypeScript-based web application designed to streamline the verification and validation of digital certificates.',
    shortDescription:
      'Web application for validating and verifying digital certificates.',
    technologies: ['TypeScript'],
    image: '/images/projects/certificate-verifier.jpg',
    imageAlt: 'Certificate Verifier web application interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Certificate-Verifier',
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Manually checking the authenticity of issued digital certificates is slow and prone to verification errors.',
    solution:
      'Created a streamlined TypeScript verification interface to validate certificate records quickly.',
    isPlaceholder: true,
  },
  {
    id: 'image-shredder-reconstruction',
    title: 'Image Shredder Reconstruction',
    category: 'Computer Vision & Algorithms',
    description:
      'A technical project focused on reconstructing shredded image strips back into their original cohesive visual form.',
    shortDescription:
      'Algorithmic reconstruction of shredded image strips into a complete image.',
    technologies: ['Python', 'Image Processing'],
    image: '/images/projects/image-shredder-reconstruction.jpg',
    imageAlt: 'Image Shredder Reconstruction visual workflow',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Image-Shredder-Reconstruction',
    liveUrl: null,
    featured: false,
    year: '2026',
    problem:
      'Reassembling fragmented or shredded image strips manually is impractical as strip count increases.',
    solution:
      'Designed an automated reconstruction approach to align and stitch image fragments based on edge similarity.',
    isPlaceholder: true,
  },
  {
    id: 'dynamic-wallpaper',
    title: 'Dynamic Wallpaper',
    category: 'Desktop Utility',
    description:
      'A Python automation utility for GNOME desktops that dynamically changes wallpapers based on time of day, weather conditions, or system light/dark mode using Unsplash or local image collections.',
    shortDescription:
      'GNOME desktop utility that swaps wallpapers by time, weather, or system theme.',
    technologies: ['Python', 'GNOME', 'Unsplash API', 'Linux'],
    image: '/images/projects/dynamic-wallpaper.jpg',
    imageAlt: 'Dynamic Wallpaper GNOME desktop automation utility',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/DYNAMIC-WALLPAPER',
    liveUrl: null,
    featured: false,
    year: '2025',
    problem:
      'Desktop backgrounds remain static unless manually changed, ignoring ambient context like time of day or active light/dark themes.',
    solution:
      'Built a lightweight Python script integrated directly with GNOME to fetch and switch wallpapers automatically based on context and theme changes.',
    isPlaceholder: true,
  },
  {
    id: 'cupid-2',
    title: 'Cupid 2.0',
    category: 'Hackathon / Web App',
    description:
      'A React-based dating platform built during the Programmer’s Date Hackathon, featuring an interactive match quiz, AI gift recommendations, curated date ideas, and an integrated AI chatbot named Cupid.',
    shortDescription:
      'Hackathon dating platform featuring a match quiz, AI date ideas, and chatbot.',
    technologies: ['TypeScript', 'React.js', 'JavaScript', 'Tailwind CSS'],
    image: '/images/projects/cupid.jpg',
    imageAlt: 'Cupid 2.0 dating platform and AI chatbot interface',
    aspectClassName: 'aspect-[16/10]',
    githubUrl: 'https://github.com/vishalbarai007/Cupid2.0-Programmer-sDate',
    liveUrl: null,
    featured: false,
    year: '2025',
    problem:
      'Standard dating apps rarely help users move from matching to actually planning meaningful conversations or dates.',
    solution:
      'Built an interactive React and Tailwind CSS platform combining a compatibility quiz with AI-driven gift suggestions, date ideas, and a conversational chatbot.',
    isPlaceholder: true,
  },
] as const;

export function getFeaturedProjects(): readonly ProjectItem[] {
  return PROJECTS_DATA.filter((project) => project.featured);
}

export function getArchiveProjects(): readonly ProjectItem[] {
  return PROJECTS_DATA.filter((project) => !project.featured);
}
