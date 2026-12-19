"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type SyntheticEvent,
} from "react";
import { X } from "lucide-react";
import {
  playArchiveModalClose,
  playArchiveModalOpen,
} from "@/animations/projectsAnimations";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import type { ProjectWithAssetStatus } from "@/types";

interface ProjectArchiveModalProps {
  isOpen: boolean;
  projects: readonly ProjectWithAssetStatus[];
  kicker: string;
  heading: string;
  description: string;
  onCloseComplete: () => void;
}

/**
 * Fullscreen top-layer Project Archive modal powered by native <dialog>.
 * Provides automatic inert background, focus trapping, Escape dismissal,
 * scrollbar-safe body scroll lock, and drag-safe backdrop dismissal.
 */
export function ProjectArchiveModal({
  isOpen,
  projects,
  kicker,
  heading,
  description,
  onCloseComplete,
}: ProjectArchiveModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);
  const pointerDownOutsideRef = useRef(false);

  const [carouselState, setCarouselState] = useState<{
    index: number;
    direction: 1 | -1;
  }>({ index: 0, direction: 1 });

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
    setCarouselState({ index: 0, direction: 1 });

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

    activeTimelineRef.current = playArchiveModalClose(surface, finishClose);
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

      // Focus the close control immediately for predictable keyboard orientation
      closeBtnRef.current?.focus();

      activeTimelineRef.current?.kill();
      activeTimelineRef.current = playArchiveModalOpen(surface);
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

  // Require BOTH pointerdown and pointerup outside the inner modal panel
  // so horizontal carousel swipes never accidentally dismiss the modal.
  const handleBackdropPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    pointerDownOutsideRef.current = Boolean(
      target && !target.closest("[data-archive-panel]"),
    );
  };

  const handleBackdropPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const releasedOutside = Boolean(
      target && !target.closest("[data-archive-panel]"),
    );

    if (pointerDownOutsideRef.current && releasedOutside) {
      requestClose();
    }
    pointerDownOutsideRef.current = false;
  };

  const handleNavigate = useCallback(
    (nextIndex: number, nextDirection: 1 | -1) => {
      setCarouselState({ index: nextIndex, direction: nextDirection });
    },
    [],
  );

  return (
    <dialog
      ref={dialogRef}
      id="project-archive-modal"
      aria-labelledby="project-archive-heading"
      onCancel={handleDialogCancel}
      className="project-archive-dialog"
    >
      <div
        ref={surfaceRef}
        onPointerDown={handleBackdropPointerDown}
        onPointerUp={handleBackdropPointerUp}
        className="h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-bg-primary text-text-primary will-change-transform"
      >
        <div
          data-archive-panel
          className="mx-auto flex min-h-full w-full max-w-[var(--container-max-width)] flex-col justify-between px-[clamp(1.25rem,4.5vw,4.5rem)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:py-10"
        >
          {/* Modal Editorial Header */}
          <header
            data-archive-header
            className="flex items-start justify-between gap-6 border-b border-border-subtle pb-6 sm:pb-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-crimson sm:text-[var(--text-label)]">
                {kicker}
              </p>
              <h1
                id="project-archive-heading"
                className="mt-3 font-display text-[clamp(2.125rem,5.2vw,4.25rem)] uppercase leading-[0.94] tracking-[0.02em] text-text-primary"
              >
                {heading}
              </h1>
              <p className="mt-2.5 max-w-xl text-[length:var(--text-body-sm)] leading-[1.6] text-text-secondary sm:text-[length:var(--text-body-md)]">
                {description}
              </p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={requestClose}
              aria-label="Close project archive"
              className="group editorial-transition inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 border border-border-strong px-4 py-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-primary hover:border-accent-crimson hover:text-accent-crimson"
            >
              <span className="hidden sm:inline">CLOSE</span>
              <X
                aria-hidden="true"
                className="editorial-motion h-4 w-4 text-text-primary group-hover:rotate-90 group-hover:text-accent-crimson"
              />
            </button>
          </header>

          {/* Interactive Horizontal Project Carousel */}
          <div className="flex flex-1 flex-col pt-6 sm:pt-8">
            <ProjectCarousel
              projects={projects}
              isActive={isOpen}
              activeIndex={carouselState.index}
              direction={carouselState.direction}
              onNavigate={handleNavigate}
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
