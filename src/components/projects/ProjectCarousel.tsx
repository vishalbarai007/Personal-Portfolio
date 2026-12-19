"use client";

import { useCallback, useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { EDITORIAL_EASE_CUBIC } from "@/animations/animationHelpers";
import { ArchiveProjectSlide } from "@/components/projects/ArchiveProjectSlide";
import { CarouselControls } from "@/components/projects/CarouselControls";
import type { ProjectWithAssetStatus } from "@/types";

interface ProjectCarouselProps {
  projects: readonly ProjectWithAssetStatus[];
  isActive: boolean;
  activeIndex: number;
  direction: 1 | -1;
  onNavigate: (nextIndex: number, nextDirection: 1 | -1) => void;
}

const SWIPE_OFFSET_THRESHOLD = 55;
const SWIPE_VELOCITY_THRESHOLD = 350;

/**
 * Interactive non-infinite horizontal carousel powered by Framer Motion.
 * Supports directional slide transitions, touch swipe (pan-y safe),
 * keyboard ArrowLeft/ArrowRight navigation, and wide-screen adjacent previews.
 */
export function ProjectCarousel({
  projects,
  isActive,
  activeIndex,
  direction,
  onNavigate,
}: ProjectCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const total = projects.length;
  const activeProject = projects[activeIndex];
  const prevProject = activeIndex > 0 ? projects[activeIndex - 1] : null;
  const nextProject = activeIndex < total - 1 ? projects[activeIndex + 1] : null;

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      onNavigate(activeIndex - 1, -1);
    }
  }, [activeIndex, onNavigate]);

  const handleNext = useCallback(() => {
    if (activeIndex < total - 1) {
      onNavigate(activeIndex + 1, 1);
    }
  }, [activeIndex, total, onNavigate]);

  // Keyboard navigation while modal is active (ArrowLeft / ArrowRight)
  useEffect(() => {
    if (!isActive) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isActive, handleNext, handlePrev]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      handleNext();
    } else if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      handlePrev();
    }
  };

  if (!activeProject) {
    return null;
  }

  const slideVariants = {
    enter: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0, x: 0 }
        : { x: dir > 0 ? "100%" : "-100%", opacity: 0.2 },
    center: { x: "0%", opacity: 1 },
    exit: (dir: 1 | -1) =>
      prefersReducedMotion
        ? { opacity: 0, x: 0 }
        : { x: dir > 0 ? "-100%" : "100%", opacity: 0.2 },
  };

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 sm:gap-8">
      {/* Main Carousel Stage */}
      <div
        data-archive-stage
        className="relative flex flex-1 items-center overflow-hidden py-2"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={activeProject.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              prefersReducedMotion
                ? { duration: 0.16 }
                : { duration: 0.42, ease: EDITORIAL_EASE_CUBIC }
            }
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            style={{ touchAction: "pan-y" }}
            className="w-full cursor-grab active:cursor-grabbing"
          >
            <ArchiveProjectSlide
              project={activeProject}
              slideNumber={String(activeIndex + 1).padStart(2, "0")}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Adjacent Slide Preview Rail (Wide Desktop Only) */}
      {total > 1 ? (
        <div className="hidden items-center justify-between gap-8 border-t border-border-subtle/60 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] xl:flex">
          <div className="min-w-0">
            {prevProject ? (
              <button
                type="button"
                onClick={handlePrev}
                className="editorial-transition cursor-pointer truncate text-text-secondary/70 hover:text-text-primary"
              >
                &larr; {String(activeIndex).padStart(2, "0")} /{" "}
                {prevProject.title}
              </button>
            ) : (
              <span className="text-text-secondary/35">START OF ARCHIVE</span>
            )}
          </div>

          <div className="min-w-0 text-right">
            {nextProject ? (
              <button
                type="button"
                onClick={handleNext}
                className="editorial-transition cursor-pointer truncate text-text-secondary/70 hover:text-text-primary"
              >
                {String(activeIndex + 2).padStart(2, "0")} / {nextProject.title}{" "}
                &rarr;
              </button>
            ) : (
              <span className="text-text-secondary/35">END OF ARCHIVE</span>
            )}
          </div>
        </div>
      ) : null}

      {/* Bottom Controls & Dynamic Counter */}
      <CarouselControls
        activeIndex={activeIndex}
        total={total}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
