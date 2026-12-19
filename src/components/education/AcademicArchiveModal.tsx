"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent,
  type SyntheticEvent,
} from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  playAcademicArchiveClose,
  playAcademicArchiveOpen,
} from "@/animations/educationAnimations";
import type { AcademicArchiveData } from "@/types";

interface AcademicArchiveModalProps {
  isOpen: boolean;
  archive: AcademicArchiveData;
  kicker: string;
  heading: string;
  subcopy: string;
  onCloseComplete: () => void;
}

/**
 * Fullscreen Academic Archive modal powered by native `<dialog>`.
 * Reuses the portfolio's top-layer modal interaction pattern: scrollbar-safe
 * body scroll lock, Escape dismissal, drag-safe backdrop close, independent
 * vertical scrolling, and guaranteed scroll-position preservation.
 *
 * Empty archive categories are omitted automatically rather than rendering
 * placeholder or fabricated academic entries.
 */
export function AcademicArchiveModal({
  isOpen,
  archive,
  kicker,
  heading,
  subcopy,
  onCloseComplete,
}: AcademicArchiveModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);
  const pointerDownOutsideRef = useRef(false);

  const restoreBodyScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }, []);

  const lockBodyScroll = useCallback(() => {
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }, []);

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    isClosingRef.current = false;
    activeTimelineRef.current = null;
    restoreBodyScroll();

    if (dialog?.open) {
      dialog.close();
    }

    onCloseComplete();
  }, [onCloseComplete, restoreBodyScroll]);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) {
      return;
    }

    isClosingRef.current = true;
    activeTimelineRef.current?.kill();

    const surface = surfaceRef.current;
    if (!surface) {
      finishClose();
      return;
    }

    activeTimelineRef.current = playAcademicArchiveClose(surface, finishClose);
  }, [finishClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    if (!dialog || !surface) {
      return;
    }

    if (isOpen && !dialog.open) {
      isClosingRef.current = false;
      lockBodyScroll();
      dialog.showModal();
      surface.scrollTop = 0;

      closeBtnRef.current?.focus();

      activeTimelineRef.current?.kill();
      activeTimelineRef.current = playAcademicArchiveOpen(surface);
    }

    return () => {
      activeTimelineRef.current?.kill();
    };
  }, [isOpen, lockBodyScroll]);

  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
      restoreBodyScroll();
    };
  }, [restoreBodyScroll]);

  const handleDialogCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    requestClose();
  };

  const handleBackdropPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    pointerDownOutsideRef.current = Boolean(
      target && !target.closest("[data-edu-archive-panel]"),
    );
  };

  const handleBackdropPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const releasedOutside = Boolean(
      target && !target.closest("[data-edu-archive-panel]"),
    );

    if (pointerDownOutsideRef.current && releasedOutside) {
      requestClose();
    }
    pointerDownOutsideRef.current = false;
  };

  // Dynamically number only populated categories so numbering never has gaps
  const visibleCategories: Array<
    "achievements" | "academicProjects" | "certifications" | "coursework"
  > = [];
  if (archive.achievements.length > 0) visibleCategories.push("achievements");
  if (archive.academicProjects.length > 0)
    visibleCategories.push("academicProjects");
  if (archive.certifications.length > 0) visibleCategories.push("certifications");
  if (archive.coursework.length > 0) visibleCategories.push("coursework");

  const getCategoryIndex = (
    key: "achievements" | "academicProjects" | "certifications" | "coursework",
  ): string => String(visibleCategories.indexOf(key) + 1).padStart(2, "0");

  return (
    <dialog
      ref={dialogRef}
      id="academic-archive-modal"
      aria-labelledby="academic-archive-heading"
      onCancel={handleDialogCancel}
      className="project-archive-dialog"
    >
      <div
        ref={surfaceRef}
        data-edu-archive-surface
        onPointerDown={handleBackdropPointerDown}
        onPointerUp={handleBackdropPointerUp}
        className="h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-bg-primary text-text-primary will-change-transform"
      >
        <div
          data-edu-archive-panel
          className="mx-auto flex min-h-full w-full max-w-[var(--container-max-width)] flex-col px-[clamp(1.25rem,4.5vw,4.5rem)] pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:py-12"
        >
          {/* Modal Editorial Header */}
          <header
            data-edu-archive-header
            className="flex items-start justify-between gap-6 border-b border-border-subtle pb-8 sm:pb-10"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-crimson sm:text-[var(--text-label)]">
                {kicker}
              </p>
              <h1
                id="academic-archive-heading"
                className="mt-3 font-display text-[clamp(2.25rem,5.8vw,4.75rem)] uppercase leading-[0.93] tracking-[0.02em] text-text-primary"
              >
                {heading}
              </h1>
              <p className="mt-3 max-w-2xl text-[length:var(--text-body-sm)] leading-[1.65] text-text-secondary sm:text-[length:var(--text-body-md)]">
                {subcopy}
              </p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={requestClose}
              aria-label="Close academic archive"
              className="group editorial-transition inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 border border-border-strong px-4 py-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-primary hover:border-accent-crimson hover:text-accent-crimson"
            >
              <span className="hidden sm:inline">CLOSE</span>
              <X
                aria-hidden="true"
                className="editorial-motion h-4 w-4 text-text-primary group-hover:rotate-90 group-hover:text-accent-crimson"
              />
            </button>
          </header>

          {/* Populated Archive Categories */}
          <div className="flex flex-1 flex-col gap-16 pt-12 sm:gap-20 sm:pt-14">
            {/* Category — ACADEMIC ACHIEVEMENTS */}
            {archive.achievements.length > 0 ? (
              <section
                data-edu-archive-category="achievements"
                aria-labelledby="edu-cat-achievements"
              >
                <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
                  <h2
                    id="edu-cat-achievements"
                    className="inline-flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-primary"
                  >
                    <span className="text-accent-crimson">
                      {getCategoryIndex("achievements")}
                    </span>
                    <span>ACADEMIC ACHIEVEMENTS</span>
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    {String(archive.achievements.length).padStart(2, "0")}{" "}
                    ENTRIES
                  </span>
                </div>

                <ol className="divide-y divide-border-subtle/80">
                  {archive.achievements.map((item) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                    >
                      <div className="md:col-span-7">
                        <h3 className="font-display text-xl uppercase leading-tight tracking-[0.02em] text-text-primary sm:text-2xl">
                          {item.title}
                        </h3>
                        {item.description ? (
                          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                            {item.description}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 md:col-span-5 md:flex-col md:items-end md:text-right">
                        {item.issuer ? (
                          <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-primary/90">
                            {item.issuer}
                          </p>
                        ) : null}
                        {item.year ? (
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                            {item.year}
                          </p>
                        ) : null}
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View record for ${item.title}`}
                            className="inline-flex min-h-[28px] items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent-crimson"
                          >
                            <span>RECORD</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-accent-crimson"
                            />
                          </a>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {/* Category — ACADEMIC PROJECTS */}
            {archive.academicProjects.length > 0 ? (
              <section
                data-edu-archive-category="academicProjects"
                aria-labelledby="edu-cat-projects"
              >
                <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
                  <h2
                    id="edu-cat-projects"
                    className="inline-flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-primary"
                  >
                    <span className="text-accent-crimson">
                      {getCategoryIndex("academicProjects")}
                    </span>
                    <span>ACADEMIC PROJECTS</span>
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    {String(archive.academicProjects.length).padStart(2, "0")}{" "}
                    ENTRIES
                  </span>
                </div>

                <ol className="divide-y divide-border-subtle/80">
                  {archive.academicProjects.map((project) => (
                    <li
                      key={project.id}
                      className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                    >
                      <div className="md:col-span-8">
                        <h3 className="font-display text-xl uppercase leading-tight tracking-[0.02em] text-text-primary sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-text-secondary">
                          {project.description}
                        </p>
                        {project.technologies.length > 0 ? (
                          <ul
                            aria-label={`Technologies used in ${project.title}`}
                            className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5"
                          >
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-4 md:flex-col md:items-end md:text-right">
                        {project.context ? (
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                            {project.context}
                          </p>
                        ) : null}
                        {project.url ? (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View academic project ${project.title}`}
                            className="inline-flex min-h-[28px] items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent-crimson"
                          >
                            <span>VIEW PROJECT</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-accent-crimson"
                            />
                          </a>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {/* Category — CERTIFICATIONS & ADDITIONAL LEARNING */}
            {archive.certifications.length > 0 ? (
              <section
                data-edu-archive-category="certifications"
                aria-labelledby="edu-cat-certifications"
              >
                <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
                  <h2
                    id="edu-cat-certifications"
                    className="inline-flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-primary"
                  >
                    <span className="text-accent-crimson">
                      {getCategoryIndex("certifications")}
                    </span>
                    <span>CERTIFICATIONS &amp; ADDITIONAL LEARNING</span>
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    {String(archive.certifications.length).padStart(2, "0")}{" "}
                    ENTRIES
                  </span>
                </div>

                <ol className="divide-y divide-border-subtle/80">
                  {archive.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                    >
                      <div className="md:col-span-7">
                        <h3 className="font-display text-lg uppercase leading-tight tracking-[0.02em] text-text-primary sm:text-xl">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 md:col-span-5 md:flex-col md:items-end md:text-right">
                        {cert.completionDate ? (
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                            {cert.completionDate}
                          </p>
                        ) : null}
                        {cert.credentialUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify credential for ${cert.title}`}
                            className="inline-flex min-h-[28px] items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent-crimson"
                          >
                            <span>CREDENTIAL</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-accent-crimson"
                            />
                          </a>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {/* Category — RELEVANT COURSEWORK (Compact Swiss Typography Index) */}
            {archive.coursework.length > 0 ? (
              <section
                data-edu-archive-category="coursework"
                aria-labelledby="edu-cat-coursework"
              >
                <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
                  <h2
                    id="edu-cat-coursework"
                    className="inline-flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-primary"
                  >
                    <span className="text-accent-crimson">
                      {getCategoryIndex("coursework")}
                    </span>
                    <span>RELEVANT COURSEWORK</span>
                  </h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    COMPUTER ENGINEERING CORE
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
                  {archive.coursework.map((group) => (
                    <div
                      key={group.id}
                      className="border-t border-border-subtle pt-5"
                    >
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-crimson">
                        {group.domain}
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {group.subjects.map((subject) => (
                          <li
                            key={subject}
                            className="text-sm leading-snug text-text-primary/90 sm:text-[15px]"
                          >
                            {subject}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Graceful empty fallback if all four categories are cleared */}
            {visibleCategories.length === 0 ? (
              <div className="border-t border-border-subtle py-12">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                  NO SUPPLEMENTARY RECORDS PUBLISHED YET.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}
