import { CONTACT_DATA } from "@/data/contactData";
import { EDUCATION_RECORDS } from "@/data/education.data";
import { getFeaturedProjects } from "@/data/projects.data";
import { SITE_IDENTITY } from "@/lib/constants";

/**
 * Resolves the canonical production URL for metadataBase, canonical links,
 * sitemap.xml, robots.txt, and JSON-LD structured data.
 *
 * Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://vishalbarai.com`) in your
 * deployment environment for exact canonical URLs. Falls back automatically
 * to Vercel's production/deployment hostnames when deployed on Vercel.
 */
function resolveSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  if (!configured) {
    return "http://localhost:3000";
  }

  const normalized = /^https?:\/\//i.test(configured)
    ? configured
    : `https://${configured}`;

  return normalized.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();

export const SEO_CONFIG = {
  title: SITE_IDENTITY.title,
  personName: SITE_IDENTITY.ownerName,
  givenName: "Vishal",
  familyName: "Barai",
  username: "vishalbarai007",
  jobTitle: "Full Stack Developer",
  description:
    "Vishal Barai is a Full Stack Developer and Computer Science Engineering student in Mumbai building AI-powered, user-centric web apps with Next.js, React, TypeScript, and Spring Boot.",
  keywords: [
    "Vishal Barai",
    "Vishal - Barai",
    "Vishal Barai portfolio",
    "Vishal Barai developer",
    "Vishal Barai Full Stack Developer",
    "Vishal Barai Mumbai",
    "Vishal Barai RGIT",
    "vishalbarai007",
    "Full Stack Developer Mumbai",
    "Full Stack Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Spring Boot",
    "Docker",
    "REST APIs",
    "AI Web Developer",
    "Computer Science Engineering",
  ],
  sameAs: CONTACT_DATA.socials
    .map((social) => social.url)
    .filter((url): url is string => Boolean(url)),
  email: CONTACT_DATA.email,
  knowsAbout: [
    "Full Stack Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Spring Boot",
    "REST APIs",
    "Python",
    "FastAPI",
    "Node.js",
    "Docker",
    "MySQL",
    "Firebase",
    "Generative AI",
    "Computer Vision",
    "Three.js",
    "GSAP",
    "UI/UX Engineering",
  ],
} as const;

/**
 * Builds Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, and featured
 * project `ItemList`) to help Google connect searches for "Vishal Barai" to
 * this portfolio, GitHub, LinkedIn, education, and software projects.
 */
export function buildPortfolioJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profilePageId = `${SITE_URL}/#profilepage`;
  const featuredProjects = getFeaturedProjects();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SEO_CONFIG.personName,
        givenName: SEO_CONFIG.givenName,
        familyName: SEO_CONFIG.familyName,
        alternateName: [SEO_CONFIG.title, SEO_CONFIG.username],
        url: SITE_URL,
        image: `${SITE_URL}/images/about-portrait.png`,
        email: `mailto:${SEO_CONFIG.email}`,
        jobTitle: SEO_CONFIG.jobTitle,
        description: SEO_CONFIG.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: EDUCATION_RECORDS.undergraduate.institution,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        },
        worksFor: {
          "@type": "Organization",
          name: "Doable Works",
        },
        memberOf: [
          {
            "@type": "Organization",
            name: "RGIT CESS — Computer Engineering Students Society",
          },
          {
            "@type": "Organization",
            name: "RGIT FE-Sahyog",
          },
        ],
        sameAs: SEO_CONFIG.sameAs,
        knowsAbout: SEO_CONFIG.knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SEO_CONFIG.title,
        alternateName: `${SEO_CONFIG.personName} Portfolio`,
        description: SEO_CONFIG.description,
        inLanguage: "en-US",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: SEO_CONFIG.title,
        description: SEO_CONFIG.description,
        inLanguage: "en-US",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: `Selected Projects by ${SEO_CONFIG.personName}`,
        itemListElement: featuredProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.shortDescription,
            author: { "@id": personId },
            programmingLanguage: project.technologies,
            ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
            ...(project.liveUrl ? { url: project.liveUrl } : {}),
          },
        })),
      },
    ],
  };
}
