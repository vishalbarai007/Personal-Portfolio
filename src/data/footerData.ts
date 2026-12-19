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
  signatureName: "VISHAL BARAI",
  exploreLabel: "EXPLORE MORE",
  backToTopLabel: "BACK TO TOP",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/vishalbarai007",
      isExternal: true,
      placeholderLabel: "SOON",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vishalbarai/",
      isExternal: true,
      placeholderLabel: "SOON",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:vishalbaraiofficial02@gmail.com",
      isExternal: false,
      placeholderLabel: "SOON",
    },
  ],
  copyrightYear: 2026,
  ownerName: "VISHAL BARAI",
  closingSignature: "BUILT WITH INTENT.",
} as const;
