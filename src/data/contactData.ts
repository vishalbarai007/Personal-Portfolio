import type { ContactData } from "@/types";

/**
 * Centralized Contact & Final Signature Footer configuration (Module 11).
 *
 * HOW TO REPLACE PLACEHOLDER CONTACT DETAILS LATER:
 * 1. Replace `email` with your real email address and set `isEmailPlaceholder: false`.
 * 2. Replace `url: null` on GitHub and LinkedIn with your verified `https://`
 *    profile URLs — links activate automatically with secure `target="_blank"`
 *    and `rel="noopener noreferrer"` attributes.
 * 3. Update `location`, `copyrightOwner`, or `copyrightYear` as needed.
 */
export const CONTACT_DATA: ContactData = {
  sectionIndex: "11",
  sectionLabel: "LET'S CONNECT",
  location: "MUMBAI, INDIA",
  headline: {
    line1: "HAVE AN IDEA?",
    line2: "LET'S MAKE",
    line3: "IT HAPPEN.",
  },
  supportingCopy:
    "Have a project, an opportunity, or simply want to talk? My inbox is open.",
  ctaLabel: "LET'S TALK",
  email: "vishalbaraiofficial02@gmail.com",
  isEmailPlaceholder: false,
  socials: [
    {
      id: "github",
      label: "GITHUB",
      url: "https://github.com/vishalbarai007",
      placeholderHint: "https://github.com/vishalbarai007",
    },
    {
      id: "linkedin",
      label: "LINKEDIN",
      url: "https://www.linkedin.com/in/vishalbarai/",
      placeholderHint: "https://www.linkedin.com/in/vishalbarai/",
    },
  ],
  footerSignature: "BUILT WITH CURIOSITY. DRIVEN BY POSSIBILITY.",
  copyrightOwner: "VISHAL BARAI",
  copyrightYear: 2026,
  backToTopLabel: "BACK TO TOP",
} as const;
