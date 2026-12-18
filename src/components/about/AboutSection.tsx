import { existsSync } from "node:fs";
import path from "node:path";
import { AboutHeading } from "@/components/about/AboutHeading";
import { AboutIntroduction } from "@/components/about/AboutIntroduction";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutStage } from "@/components/about/AboutStage";
import { AboutVisual } from "@/components/about/AboutVisual";
import { Container } from "@/components/ui/Container";
import { ABOUT_CONTENT } from "@/data/about";

function resolvePortraitAvailability(src: string): boolean {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return true;
  }

  const normalizedRelative = src.replace(/^\/+/, "");
  const absolutePath = path.join(process.cwd(), "public", normalizedRelative);
  return existsSync(absolutePath);
}

/**
 * CHAPTER 01 — Editorial About Section (#about).
 * Overlaps the Hero cleanly on desktop as an opaque architectural chapter
 * and falls back to natural vertical document scrolling on mobile/tablet.
 */
export function AboutSection() {
  const hasPortraitImage = resolvePortraitAvailability(
    ABOUT_CONTENT.visual.portraitSrc,
  );

  return (
    <AboutStage>
      <Container className="pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
        <AboutHeading
          sectionIndex={ABOUT_CONTENT.sectionIndex}
          sectionLabel={ABOUT_CONTENT.sectionLabel}
          headlineLine1={ABOUT_CONTENT.headlineLine1}
          headlineLine2Prefix={ABOUT_CONTENT.headlineLine2Prefix}
          headlineLine2Accent={ABOUT_CONTENT.headlineLine2Accent}
        />

        {/* Asymmetric two-column editorial body */}
        <div
          data-about-body
          className="mt-14 grid grid-cols-1 gap-12 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16"
        >
          <div className="lg:col-span-7 lg:pt-2">
            <AboutIntroduction
              introLabel={ABOUT_CONTENT.introLabel}
              paragraphs={ABOUT_CONTENT.paragraphs}
            />
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
            <AboutVisual
              visual={ABOUT_CONTENT.visual}
              hasPortraitImage={hasPortraitImage}
            />
          </div>
        </div>

        <AboutPhilosophy
          prefix={ABOUT_CONTENT.philosophyPrefix}
          accent={ABOUT_CONTENT.philosophyAccent}
        />
      </Container>
    </AboutStage>
  );
}
