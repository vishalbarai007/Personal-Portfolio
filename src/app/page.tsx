import { AboutSection } from "@/components/about/AboutSection";
import { BeyondCodeSection } from "@/components/beyond-code/BeyondCodeSection";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { QuoteInterlude } from "@/components/quote/QuoteInterlude";
import { ResumeSection } from "@/components/resume/ResumeSection";

/**
 * Single-page chapter-based portfolio layout.
 * Chapters 00 (Hero) -> 01 (About) -> 02 (Capabilities) -> 03 (Selected Projects)
 * -> 04 (Experience: The Signature Journey) -> 05 (Education: The Foundation)
 * -> 06 (Beyond Code: VOL. 01 The Human Edition) -> 07 (Resume: The Details. On Paper.)
 * -> Final Ending Sequence: Contact -> Quote Interlude -> Minimal Editorial Footer.
 */
export default function HomePage() {
  return (
    <>
      <main id="main-content" className="flex-1">
        {/* Opening Chapter Pair — Sticky Hero overlapped cleanly by opaque About on desktop */}
        <div className="relative">
          <Hero />
          <AboutSection />
        </div>

        {/* Chapter 02 — Capabilities / Technical Manifesto (#capabilities, z-20) */}
        <CapabilitiesSection />

        {/* Chapter 03 — Selected Works Exhibition & Archive (#projects, z-20) */}
        <ProjectsSection />

        {/* Chapter 04 — Experience / The Signature Journey (#experience, z-20) */}
        <ExperienceSection />

        {/* Chapter 05 — Education / The Foundation (#education, z-20) */}
        <EducationSection />

        {/* Chapter 06 — Beyond Code / VOL. 01 The Human Edition (#beyond-code, z-20) */}
        <BeyondCodeSection />

        {/* Chapter 07 — Resume / The Details. On Paper. (#resume, z-30 stacked panel) */}
        <ResumeSection />

        {/* Final Sequence Beat 01 — Quote Interlude (#quote-interlude) */}
        <QuoteInterlude />

        {/* Final Sequence Beat 02 — Contact (#contact, z-40 stacked panel) */}
        <ContactSection />

        
      </main>

      {/* Final Sequence Beat 03 — Minimal Editorial Footer (#footer) */}
      <Footer />
    </>
  );
}
