import { AcademicArchiveCTA } from "@/components/education/AcademicArchiveCTA";
import { EducationHeader } from "@/components/education/EducationHeader";
import { EducationMilestoneRow } from "@/components/education/EducationMilestoneRow";
import { EducationStage } from "@/components/education/EducationStage";
import { Container } from "@/components/ui/Container";
import {
  ACADEMIC_ARCHIVE,
  EDUCATION_RECORDS_LIST,
  EDUCATION_SECTION_CONTENT,
} from "@/data/education.data";

/**
 * Chapter 05 — Education Section (`#education`): THE FOUNDATION.
 *
 * Strictly displays the three primary educational qualifications on the main
 * page, keeping all supplementary coursework, projects, achievements, and
 * certifications inside the fullscreen Academic Archive modal.
 */
export function EducationSection() {
  return (
    <EducationStage>
      <Container>
        <EducationHeader
          sectionIndex={EDUCATION_SECTION_CONTENT.sectionIndex}
          sectionLabel={EDUCATION_SECTION_CONTENT.sectionLabel}
          rightLabel={EDUCATION_SECTION_CONTENT.rightLabel}
          headlineLine1={EDUCATION_SECTION_CONTENT.headlineLine1}
          headlineLine2={EDUCATION_SECTION_CONTENT.headlineLine2}
          introSentence={EDUCATION_SECTION_CONTENT.introSentence}
        />

        {/* Strictly three horizontal Swiss-editorial qualification rows */}
        <ol
          aria-label="Primary educational qualifications"
          className="mt-14 sm:mt-16 lg:mt-20"
        >
          {EDUCATION_RECORDS_LIST.map((record) => (
            <EducationMilestoneRow key={record.id} record={record} />
          ))}
        </ol>

        {/* Fullscreen Academic Archive CTA + Modal */}
        <AcademicArchiveCTA
          archive={ACADEMIC_ARCHIVE}
          kicker={EDUCATION_SECTION_CONTENT.archiveCtaKicker}
          subcopy={EDUCATION_SECTION_CONTENT.archiveCtaSubcopy}
          ctaLabel={EDUCATION_SECTION_CONTENT.archiveCtaLabel}
          modalKicker={EDUCATION_SECTION_CONTENT.modalKicker}
          modalHeading={EDUCATION_SECTION_CONTENT.modalHeading}
          modalSubcopy={EDUCATION_SECTION_CONTENT.modalSubcopy}
        />
      </Container>
    </EducationStage>
  );
}
