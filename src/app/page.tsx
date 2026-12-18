import { AboutSection } from "@/components/about/AboutSection";
import { Hero } from "@/components/hero/Hero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CHAPTER_REGISTRY } from "@/lib/constants";

const PLACEHOLDER_CHAPTERS = CHAPTER_REGISTRY.filter(
  (chapter) =>
    chapter.id !== "home" &&
    chapter.id !== "about" &&
    chapter.id !== "footer",
);

/**
 * Single-page chapter-based portfolio layout.
 * Chapters 00 (Hero) and 01 (About) share a relative wrapper so the opaque About
 * chapter smoothly overlaps the sticky desktop Hero before scrolling naturally into
 * upcoming chapters.
 */
export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Opening Chapter Pair — Sticky Hero overlapped cleanly by opaque About on desktop */}
      <div className="relative">
        <Hero />
        <AboutSection />
      </div>

      {/* 03–09 — Planned Chapter Sections */}
      {PLACEHOLDER_CHAPTERS.map((chapter, index) => (
        <section
          key={chapter.id}
          id={chapter.id}
          className={`relative z-10 border-b border-border-subtle py-[var(--section-padding-block)] ${
            index % 2 === 0 ? "bg-bg-secondary" : "bg-bg-primary"
          }`}
        >
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SectionLabel index={chapter.index}>
                  {chapter.targetModule}
                </SectionLabel>
                <SectionHeading as="h2" size="lg" className="mt-4">
                  {chapter.title}
                </SectionHeading>
              </div>

              <div className="md:col-span-5 md:text-right">
                <p className="text-[length:var(--text-body-md)] text-text-secondary">
                  {chapter.summary}
                </p>
                <p className="mt-3 font-mono text-[var(--text-label)] uppercase tracking-[var(--tracking-label)] text-text-secondary/75">
                  Anchor Target: #{chapter.id}
                </p>
              </div>
            </div>
          </Container>
        </section>
      ))}
    </main>
  );
}
