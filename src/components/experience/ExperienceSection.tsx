import { SignatureJourney } from "@/components/experience/SignatureJourney";

/**
 * Chapter 04 — Experience Section (`#experience`): The Signature Journey.
 *
 * Server Component shell preserving semantic landmark hierarchy and
 * rendering the interactive scroll-driven `SignatureJourney` client island.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-20 border-b border-border-subtle bg-bg-primary"
    >
      <h2 id="experience-heading" className="sr-only">
        Experience — The Signature Journey
      </h2>

      <SignatureJourney />
    </section>
  );
}
