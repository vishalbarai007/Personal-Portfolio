import { CapabilitiesClosingStatement } from "@/components/capabilities/CapabilitiesClosingStatement";
import { CapabilitiesHeader } from "@/components/capabilities/CapabilitiesHeader";
import { CapabilitiesStage } from "@/components/capabilities/CapabilitiesStage";
import { CapabilityIndex } from "@/components/capabilities/CapabilityIndex";
import { TechnologyMarquee } from "@/components/capabilities/TechnologyMarquee";
import { Container } from "@/components/ui/Container";
import { CAPABILITIES_CONTENT } from "@/data/skills";

/**
 * CHAPTER 02 — Technical Manifesto / Capabilities Index (#capabilities).
 */
export function CapabilitiesSection() {
  return (
    <CapabilitiesStage>
      <Container className="pt-24 sm:pt-28 lg:pt-32">
        <CapabilitiesHeader
          sectionIndex={CAPABILITIES_CONTENT.sectionIndex}
          sectionLabel={CAPABILITIES_CONTENT.sectionLabel}
          sectionSubtitle={CAPABILITIES_CONTENT.sectionSubtitle}
          headlineLine1={CAPABILITIES_CONTENT.headlineLine1}
          headlineLine2Prefix={CAPABILITIES_CONTENT.headlineLine2Prefix}
          headlineLine2Accent={CAPABILITIES_CONTENT.headlineLine2Accent}
          headlineLine2Suffix={CAPABILITIES_CONTENT.headlineLine2Suffix}
          introDescription={CAPABILITIES_CONTENT.introDescription}
        />

        <CapabilityIndex categories={CAPABILITIES_CONTENT.categories} />
      </Container>

      <TechnologyMarquee items={CAPABILITIES_CONTENT.marqueeItems} />

      <Container className="pb-20 sm:pb-24 lg:pb-28">
        <CapabilitiesClosingStatement
          line1={CAPABILITIES_CONTENT.closingLine1}
          line2={CAPABILITIES_CONTENT.closingLine2}
          line3Prefix={CAPABILITIES_CONTENT.closingLine3Prefix}
          line3Accent={CAPABILITIES_CONTENT.closingLine3Accent}
        />
      </Container>
    </CapabilitiesStage>
  );
}
