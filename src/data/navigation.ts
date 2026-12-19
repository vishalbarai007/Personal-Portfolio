import type { NavigationItem, SocialLinkItem } from "@/types";

/**
 * Single source of truth for global navigation, social placeholders, and footer copy.
 * Update placeholder `href` values with verified personal profiles when ready.
 */

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { id: "home", index: "01", label: "HOME", href: "#home" },
  { id: "about", index: "02", label: "ABOUT", href: "#about" },
  { id: "capabilities", index: "03", label: "CAPABILITIES", href: "#capabilities" },
  { id: "projects", index: "04", label: "PROJECTS", href: "#projects" },
  { id: "experience", index: "05", label: "EXPERIENCE", href: "#experience" },
  { id: "education", index: "06", label: "EDUCATION", href: "#education" },
  { id: "beyond-code", index: "07", label: "BEYOND CODE", href: "#beyond-code" },
  { id: "resume", index: "08", label: "RESUME", href: "#resume" },
  { id: "contact", index: "09", label: "CONTACT", href: "#contact" },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/vishalbarai007",
    external: true,
    placeholderNote: "Verified GitHub profile",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishalbarai/",
    external: true,
    placeholderNote: "Verified LinkedIn profile",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: null,
    external: true,
    hideWhenUnconfigured: true,
    placeholderNote: "Instagram URL omitted until verified profile is added",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:vishalbaraiofficial02@gmail.com",
    external: false,
    placeholderNote: "Verified email address",
  },
] as const;

export const NAVBAR_CONFIG = {
  menuLabel: "MENU",
  closeLabel: "CLOSE",
  contactLabel: "CONTACT",
  contactHref: "#contact",
  overlayLabel: "NAVIGATION",
  location: "MUMBAI, INDIA",
  scrollThresholdPx: 40,
} as const;

export const FOOTER_CONTENT = {
  topLeftLabel: "THE NEXT CHAPTER.",
  topRightLabel: "MUMBAI, INDIA.",
  headlinePrimary: "HAVE AN IDEA?",
  headlineAccent: "LET'S MAKE IT REAL.",
  supportingCopy:
    "Have an interesting project, opportunity or just want to connect? My inbox is open.",
  ctaLabel: "START A CONVERSATION",
  /** Falls back to #contact until a verified email address is configured in SOCIAL_LINKS */
  ctaFallbackHref: "#contact",
  backToTopLabel: "BACK TO TOP",
  copyrightPlaceholder: "[OWNER NAME — PLACEHOLDER]",
} as const;
