import type { EditorialFooterData } from "@/types";

/**
 * Centralized Minimal Editorial Footer configuration (Final Refinement — Part 02).
 *
 * HOW TO CONFIGURE REAL DETAILS LATER:
 * - Set `href` on GitHub / LinkedIn to verified `https://` URLs.
 * - Set `href` on Email to your real email address (e.g. "mailto:name@domain.com").
 * - Replace `ownerName` with your name.
 * Any entry with `href: null` renders cleanly as non-clickable text with `SOON`.
 */
export const FOOTER_DATA: EditorialFooterData = {
  topLeftLabel: "PORTFOLIO / END NOTES",
  location: "MUMBAI, INDIA.",
  headlineLine1: "THE NEXT",
  headlineLine2: "CHAPTER.",
  exploreLabel: "EXPLORE MORE",
  backToTopLabel: "BACK TO TOP",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: null,
      isExternal: true,
      placeholderLabel: "SOON",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: null,
      isExternal: true,
      placeholderLabel: "SOON",
    },
    {
      id: "email",
      label: "Email",
      href: null,
      isExternal: false,
      placeholderLabel: "SOON",
    },
  ],
  copyrightYear: 2026,
  ownerName: "OWNER NAME — PLACEHOLDER",
  closingSignature: "BUILT WITH INTENT.",
} as const;
