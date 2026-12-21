import type {
  AcademicArchiveData,
  EducationRecord,
  EducationSectionContent,
} from "@/types";

/**
 * Centralized Education & Academic Archive data for Module 08 (Chapter 05).
 *
 * Content integrity rules:
 * - Main page displays strictly three qualifications (`undergraduate`,
 *   `higherSecondary`, `secondary`).
 * - Optional fields (`institution`, `period`, `location`, `details`, `url`)
 *   are omitted until verified values are provided — never invented.
 * - Archive categories with empty arrays are automatically hidden in the
 *   fullscreen Academic Archive modal until verified entries are added.
 */

export const EDUCATION_SECTION_CONTENT: EducationSectionContent = {
  sectionIndex: "05",
  sectionLabel: "THE FOUNDATION",
  rightLabel: "EDUCATION",
  headlineLine1: "WHERE IT",
  headlineLine2: "ALL BEGAN.",
  introSentence:
    "Every journey needs a foundation. This is where I began building mine.",
  archiveCtaKicker: "SUPPLEMENTARY ACADEMIC RECORD",
  archiveCtaSubcopy:
    "Coursework, academic projects, recognitions, and continuous learning beyond the formal degree.",
  archiveCtaLabel: "EXPLORE ACADEMIC ARCHIVE",
  modalKicker: "05 / SUPPLEMENTARY RECORD",
  modalHeading: "THE ACADEMIC ARCHIVE",
  modalSubcopy:
    "Beyond formal education — projects, achievements and continuous learning.",
} as const;

export const EDUCATION_RECORDS: {
  readonly undergraduate: EducationRecord;
  readonly higherSecondary: EducationRecord;
  readonly secondary: EducationRecord;
} = {
  undergraduate: {
    id: "undergraduate",
    index: "01",
    levelLabel: "UNDERGRADUATE",
    qualification: "BACHELOR OF TECHNOLOGY (B.TECH)",
    discipline: "COMPUTER SCIENCE & ENGINEERING",
    institution: "MCT'S RAJIV GANDHI INSTITUTE OF TECHNOLOGY",
    location: "MUMBAI, INDIA",
    period: "JULY 2023 — JULY 2027",
    isPrimary: true,
  },
  higherSecondary: {
    id: "higher-secondary",
    index: "02",
    levelLabel: "HIGHER SECONDARY",
    qualification: "HIGHER SECONDARY EDUCATION",
    discipline: "COMPUTER SCIENCE",
    institution:
      "LATE SHRI VISHNU WAMAN THAKUR CHARITABLE TRUST — VIVA INSTITUTE OF PHARMACY",
    period: "JUNE 2021 — JUNE 2023",
  },
  secondary: {
    id: "secondary",
    index: "03",
    levelLabel: "SECONDARY SCHOOL",
    qualification: "SECONDARY SCHOOL CERTIFICATE (SSC)",
    institution: "U.S. OSTWAL ENGLISH ACADEMY HIGH SCHOOL & JR. COLLEGE",
    period: "APRIL 2020 — APRIL 2021",
  },
} as const;

export const EDUCATION_RECORDS_LIST: readonly [
  EducationRecord,
  EducationRecord,
  EducationRecord,
] = [
  EDUCATION_RECORDS.undergraduate,
  EDUCATION_RECORDS.higherSecondary,
  EDUCATION_RECORDS.secondary,
] as const;

/**
 * Supplementary Academic Archive data.
 *
 * Empty categories (`achievements`, `academicProjects`, `certifications`) stay
 * hidden in the modal until verified entries are supplied below.
 */
export const ACADEMIC_ARCHIVE: AcademicArchiveData = {
  achievements: [
    {
      id: "ach-01",
      title: "ASSISTANT LEAD, WEB SECRETARY & HEAD OF WEB DEVELOPMENT",
      issuer: "RGIT CESS — COMPUTER ENGINEERING STUDENTS SOCIETY",
      year: "OCT 2024 — PRESENT",
      description:
        "Progressed from Head of Web Development (Oct 2024 – Jun 2025) and Web Secretary (Jun 2025 – Aug 2026) to Assistant Lead at RGIT's Computer Engineering Students Society.",
    },
    {
      id: "ach-02",
      title: "FOUNDING VICE PRESIDENT & ADVISORY MEMBER",
      issuer: "RGIT FE-SAHYOG",
      year: "JUN 2025 — PRESENT",
      description:
        "Co-led RGIT FE-Sahyog as Founding Vice President (Jun 2025 – Aug 2026) and currently serves as Member of the Advisory for the core team.",
    },
    {
      id: "ach-03",
      title: "TECHNICAL HEAD",
      issuer: "RGIT STUDENT COUNCIL",
      year: "FEB 2025 — JUN 2025",
      description:
        "Served as Technical Head for the RGIT Student Council, supporting technical execution and student-led web initiatives.",
    },
  ],
  academicProjects: [
    {
      id: "acad-proj-01",
      title: "[ACADEMIC PROJECT 01 — PLACEHOLDER]",
      description:
        "Editable placeholder for a major semester or capstone engineering project built as part of Computer Engineering coursework.",
      technologies: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
      context: "[SEMESTER / CAPSTONE — PLACEHOLDER]",
    },
    {
      id: "acad-proj-02",
      title: "[ACADEMIC PROJECT 02 — PLACEHOLDER]",
      description:
        "Editable placeholder for a systems, algorithms, or database mini-project developed during undergraduate studies.",
      technologies: ["Python", "SQL", "Linux", "REST APIs"],
      context: "[ACADEMIC YEAR — PLACEHOLDER]",
    },
  ],
  certifications: [
    {
      id: "cert-01",
      title: "[CERTIFICATION / COURSE 01 — PLACEHOLDER]",
      issuer: "[ISSUING ORGANIZATION — PLACEHOLDER]",
      completionDate: "[MONTH YYYY]",
    },
    {
      id: "cert-02",
      title: "[CERTIFICATION / COURSE 02 — PLACEHOLDER]",
      issuer: "[ISSUING PLATFORM — PLACEHOLDER]",
      completionDate: "[MONTH YYYY]",
    },
    {
      id: "cert-03",
      title: "[WORKSHOP / SPECIALIZATION 03 — PLACEHOLDER]",
      issuer: "[ORGANIZER — PLACEHOLDER]",
      completionDate: "[MONTH YYYY]",
    },
  ],
  coursework: [
    {
      id: "cw-core-cs",
      domain: "ALGORITHMS & COMPUTATION",
      subjects: [
        "Data Structures & Algorithms",
        "Analysis of Algorithms",
        "Discrete Structures & Graph Theory",
        "Theoretical Computer Science",
      ],
    },
    {
      id: "cw-systems",
      domain: "SYSTEMS & ARCHITECTURE",
      subjects: [
        "Operating Systems",
        "Computer Organization & Architecture",
        "Database Management Systems",
        "Computer Networks",
      ],
    },
    {
      id: "cw-engineering",
      domain: "SOFTWARE ENGINEERING & WEB",
      subjects: [
        "Software Engineering",
        "Object-Oriented Programming",
        "Web Computing & Distributed Systems",
        "System Programming & Compiler Construction",
      ],
    },
  ],
} as const;

export const EDUCATION_DATA = {
  content: EDUCATION_SECTION_CONTENT,
  educationRecords: EDUCATION_RECORDS,
  academicArchive: ACADEMIC_ARCHIVE,
} as const;
