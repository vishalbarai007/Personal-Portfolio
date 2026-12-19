"use client";

import { registerGsapPlugins } from "@/animations/gsapConfig";
import {
  SIGNATURE_HEIGHT,
  SIGNATURE_START_POINT,
  SIGNATURE_WIDTH,
} from "@/data/signatureGeometry";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface MeasuredSegment {
  readonly id: "v" | "idot" | "ishal";
  readonly el: SVGPathElement;
  readonly length: number;
  readonly startPoint: { x: number; y: number };
  readonly endPoint: { x: number; y: number };
}

interface SignatureTimelineModel {
  readonly segments: readonly [MeasuredSegment, MeasuredSegment, MeasuredSegment];
  readonly totalInkLength: number;
  /** Progress intervals within [0, 1] including smooth pen-lift glides */
  readonly ranges: {
    readonly v: readonly [number, number];
    readonly glide1: readonly [number, number];
    readonly idot: readonly [number, number];
    readonly glide2: readonly [number, number];
    readonly ishal: readonly [number, number];
  };
}

const GLIDE_1_SPAN = 0.022;
const GLIDE_2_SPAN = 0.01;
const DRAW_SPAN = 1 - GLIDE_1_SPAN - GLIDE_2_SPAN;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothStep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

/**
 * Measures the 3 real writing-order guide `<path>` elements inside an inline
 * `SignaturePath` SVG using `getTotalLength()` and `getPointAtLength()`.
 */
function measureSignature(svgContainer: HTMLElement): SignatureTimelineModel | null {
  const ids: readonly ("v" | "idot" | "ishal")[] = ["v", "idot", "ishal"];
  const segments: MeasuredSegment[] = [];

  for (const id of ids) {
    const el = svgContainer.querySelector<SVGPathElement>(
      `[data-signature-guide-seg="${id}"]`,
    );
    if (!el || typeof el.getTotalLength !== "function") {
      return null;
    }
    const length = Math.max(1, el.getTotalLength());
    const startPt = el.getPointAtLength(0);
    const endPt = el.getPointAtLength(length);

    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;

    segments.push({
      id,
      el,
      length,
      startPoint: { x: startPt.x, y: startPt.y },
      endPoint: { x: endPt.x, y: endPt.y },
    });
  }

  const [vSeg, idotSeg, ishalSeg] = segments;
  if (!vSeg || !idotSeg || !ishalSeg) {
    return null;
  }

  const totalInkLength = vSeg.length + idotSeg.length + ishalSeg.length;
  const vFraction = (vSeg.length / totalInkLength) * DRAW_SPAN;
  const idotFraction = Math.max(
    0.008,
    (idotSeg.length / totalInkLength) * DRAW_SPAN,
  );

  const vStart = 0;
  const vEnd = vStart + vFraction;
  const g1Start = vEnd;
  const g1End = g1Start + GLIDE_1_SPAN;
  const idotStart = g1End;
  const idotEnd = idotStart + idotFraction;
  const g2Start = idotEnd;
  const g2End = g2Start + GLIDE_2_SPAN;
  const ishalStart = g2End;
  const ishalEnd = 1;

  return {
    segments: [vSeg, idotSeg, ishalSeg],
    totalInkLength,
    ranges: {
      v: [vStart, vEnd],
      glide1: [g1Start, g1End],
      idot: [idotStart, idotEnd],
      glide2: [g2Start, g2End],
      ishal: [ishalStart, ishalEnd],
    },
  };
}

/**
 * Resolves a normalized ink fraction (0..1 across total path length) into
 * its exact SVG coordinate and the corresponding draw-timeline progress.
 */
function resolveInkFraction(
  model: SignatureTimelineModel,
  inkFraction: number,
): { x: number; y: number; drawTrigger: number } {
  const clamped = clamp01(inkFraction);
  const targetLen = clamped * model.totalInkLength;
  const [vSeg, idotSeg, ishalSeg] = model.segments;

  if (targetLen <= vSeg.length) {
    const pt = vSeg.el.getPointAtLength(targetLen);
    const ratio = targetLen / vSeg.length;
    const [a, b] = model.ranges.v;
    return { x: pt.x, y: pt.y, drawTrigger: a + (b - a) * ratio };
  }

  const afterV = targetLen - vSeg.length;
  if (afterV <= idotSeg.length) {
    const pt = idotSeg.el.getPointAtLength(afterV);
    const ratio = afterV / idotSeg.length;
    const [a, b] = model.ranges.idot;
    return { x: pt.x, y: pt.y, drawTrigger: a + (b - a) * ratio };
  }

  const afterDot = Math.min(ishalSeg.length, afterV - idotSeg.length);
  const pt = ishalSeg.el.getPointAtLength(afterDot);
  const ratio = afterDot / ishalSeg.length;
  const [a, b] = model.ranges.ishal;
  return { x: pt.x, y: pt.y, drawTrigger: a + (b - a) * ratio };
}

/**
 * Computes smoothed tangent tilt (degrees) from finite differences along an
 * SVGPathElement, damped to natural wrist-writing ergonomics so the nib never
 * snaps or flips upside-down around tight cursive loops.
 */
function computeNaturalNibTilt(seg: MeasuredSegment, localLen: number): number {
  const delta = Math.min(14, seg.length * 0.25);
  const prev = seg.el.getPointAtLength(Math.max(0, localLen - delta));
  const next = seg.el.getPointAtLength(Math.min(seg.length, localLen + delta));
  const dx = next.x - prev.x;
  const dy = next.y - prev.y;
  if (Math.hypot(dx, dy) < 0.01) {
    return 0;
  }
  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  // Compress into a restrained calligraphic wrist rotation range [-34deg, +34deg]
  const wristDeg = Math.max(-34, Math.min(34, rawDeg * 0.26));
  return wristDeg;
}

interface PenRenderRefs {
  readonly posEl: SVGGElement | null;
  readonly nibEl: SVGGElement | null;
  readonly dotEl: SVGCircleElement | null;
  readonly ringEl: SVGCircleElement | null;
}

function queryPenRefs(container: HTMLElement): PenRenderRefs {
  return {
    posEl: container.querySelector<SVGGElement>("[data-signature-pen-pos]"),
    nibEl: container.querySelector<SVGGElement>("[data-signature-pen-nib]"),
    dotEl: container.querySelector<SVGCircleElement>("[data-signature-dot]"),
    ringEl: container.querySelector<SVGCircleElement>("[data-signature-dot-ring]"),
  };
}

/**
 * Applies a normalized drawing progress (0..1) directly to all 3 SVG mask
 * strokes and moves/rotates the pen nib along exact path geometry.
 */
function applyDrawProgress(
  model: SignatureTimelineModel,
  penRefs: PenRenderRefs,
  progress: number,
  angleState: { current: number },
): { x: number; y: number } {
  const p = clamp01(progress);
  const [vSeg, idotSeg, ishalSeg] = model.segments;
  const { v, glide1, idot, glide2, ishal } = model.ranges;

  // 1. Update stroke-dashoffset for each writing-order segment
  const vT = clamp01((p - v[0]) / (v[1] - v[0]));
  const idotT = clamp01((p - idot[0]) / (idot[1] - idot[0]));
  const ishalT = clamp01((p - ishal[0]) / (ishal[1] - ishal[0]));

  vSeg.el.style.strokeDashoffset = `${vSeg.length * (1 - vT)}`;
  idotSeg.el.style.strokeDashoffset = `${idotSeg.length * (1 - idotT)}`;
  ishalSeg.el.style.strokeDashoffset = `${ishalSeg.length * (1 - ishalT)}`;

  // 2. Compute exact pen coordinates, tangent rotation, and lift opacity
  let x: number = SIGNATURE_START_POINT.x;
  let y: number = SIGNATURE_START_POINT.y;
  let targetTilt = 0;
  let liftOpacity = 1;

  if (p <= v[1]) {
    const local = vT * vSeg.length;
    const pt = vSeg.el.getPointAtLength(local);
    x = pt.x;
    y = pt.y;
    targetTilt = computeNaturalNibTilt(vSeg, local);
  } else if (p <= glide1[1]) {
    const gt = smoothStep((p - glide1[0]) / (glide1[1] - glide1[0]));
    // Slight arc outward during pen lift between V tip and i-dot
    const arcX = Math.sin(gt * Math.PI) * 28;
    x = vSeg.endPoint.x + (idotSeg.startPoint.x - vSeg.endPoint.x) * gt + arcX;
    y = vSeg.endPoint.y + (idotSeg.startPoint.y - vSeg.endPoint.y) * gt;
    targetTilt = -12;
    liftOpacity = 1 - Math.sin(gt * Math.PI) * 0.58;
  } else if (p <= idot[1]) {
    const local = idotT * idotSeg.length;
    const pt = idotSeg.el.getPointAtLength(local);
    x = pt.x;
    y = pt.y;
    targetTilt = 8;
  } else if (p <= glide2[1]) {
    const gt = smoothStep((p - glide2[0]) / (glide2[1] - glide2[0]));
    x = idotSeg.endPoint.x + (ishalSeg.startPoint.x - idotSeg.endPoint.x) * gt;
    y = idotSeg.endPoint.y + (ishalSeg.startPoint.y - idotSeg.endPoint.y) * gt;
    targetTilt = 6;
    liftOpacity = 1 - Math.sin(gt * Math.PI) * 0.35;
  } else {
    const local = ishalT * ishalSeg.length;
    const pt = ishalSeg.el.getPointAtLength(local);
    x = pt.x;
    y = pt.y;
    targetTilt = computeNaturalNibTilt(ishalSeg, local);
  }

  // Gentle angular damping to eliminate micro-jitter on scrubbed scroll
  angleState.current += (targetTilt - angleState.current) * 0.35;

  if (penRefs.posEl) {
    penRefs.posEl.setAttribute("transform", `translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
  }
  if (penRefs.nibEl) {
    penRefs.nibEl.setAttribute(
      "transform",
      `rotate(${angleState.current.toFixed(2)})`,
    );
    penRefs.nibEl.setAttribute("opacity", liftOpacity.toFixed(2));
  }
  if (penRefs.dotEl) {
    penRefs.dotEl.setAttribute("opacity", liftOpacity.toFixed(2));
  }
  if (penRefs.ringEl) {
    penRefs.ringEl.setAttribute("opacity", (liftOpacity * 0.72).toFixed(2));
  }

  return { x, y };
}

interface MilestoneEntry {
  readonly node: HTMLElement;
  readonly dot: HTMLElement | null;
  readonly tooltip: HTMLElement | null;
  readonly isInitial: boolean;
  readonly drawTrigger: number;
  revealed: boolean;
}

/**
 * Aligns every milestone DOM node to its exact `getPointAtLength()` position
 * on the live signature SVG and returns scrub-synchronizable reveal entries.
 */
function prepareMilestones(
  container: HTMLElement,
  model: SignatureTimelineModel,
): MilestoneEntry[] {
  const nodes = container.querySelectorAll<HTMLElement>("[data-milestone-node]");
  const entries: MilestoneEntry[] = [];

  nodes.forEach((node) => {
    const rawProgress = Number(node.dataset.milestoneProgress ?? "0");
    const isInitial = node.dataset.milestoneInitial === "true";
    const resolved = resolveInkFraction(model, rawProgress);

    node.style.left = `${((resolved.x / SIGNATURE_WIDTH) * 100).toFixed(3)}%`;
    node.style.top = `${((resolved.y / SIGNATURE_HEIGHT) * 100).toFixed(3)}%`;

    const dot = node.querySelector<HTMLElement>("[data-milestone-dot]");
    const tooltip = node.querySelector<HTMLElement>("[data-milestone-tooltip]");

    entries.push({
      node,
      dot,
      tooltip,
      isInitial,
      drawTrigger: resolved.drawTrigger,
      revealed: false,
    });
  });

  return entries;
}

function setMilestoneVisibility(
  entry: MilestoneEntry,
  visible: boolean,
  instant = false,
): void {
  if (entry.revealed === visible && !instant) {
    return;
  }
  entry.revealed = visible;

  const duration = instant ? 0 : 0.34;
  if (entry.dot) {
    gsap.to(entry.dot, {
      opacity: visible ? 1 : 0,
      scale: visible ? 1 : 0.5,
      duration,
      ease: "power2.out",
      overwrite: "auto",
    });
  }
  if (entry.tooltip) {
    gsap.to(entry.tooltip, {
      opacity: visible ? 1 : 0,
      y: visible ? 0 : 8,
      duration: instant ? 0 : 0.42,
      ease: "power3.out",
      overwrite: "auto",
    });
  }
}

/**
 * Master GSAP + ScrollTrigger controller for Module 07 — Experience Section.
 *
 * - Desktop (>= 1024px) & Tablet (768px..1023px): Single pinned master timeline
 *   coordinating Phase 1 (First Mark), Phase 2-3 (Horizontal Pan + Signature
 *   Drawing + Milestone Tooltips), Phase 4 (Camera Zoom-In), and Phase 5
 *   (Archive Backdrop Reveal + Bold Centered Signature Zoom-Out).
 * - Mobile (< 768px): Natural unpinned vertical scroll drawing + milestone
 *   progression with zero horizontal overflow.
 * - `prefers-reduced-motion: reduce`: Clean static signature + full content.
 */
export function initExperienceAnimations(sectionEl: HTMLElement | null): () => void {
  if (typeof window === "undefined" || !sectionEl) {
    return () => {};
  }

  registerGsapPlugins();

  const mm = gsap.matchMedia(sectionEl);

  mm.add(
    {
      isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      isTablet:
        "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, isTablet, isMobile, reduceMotion } =
        context.conditions ?? {};

      // =====================================================================
      // 1. REDUCED MOTION — Static complete signature & immediate visibility
      // =====================================================================
      if (reduceMotion) {
        const visibleInStatic = sectionEl.querySelectorAll<HTMLElement>(
          "[data-milestone-dot], [data-milestone-tooltip], [data-signature-hud-top], [data-signature-hud-bottom]",
        );
        gsap.set(visibleInStatic, { clearProps: "all", opacity: 1 });
        return;
      }

      // =====================================================================
      // 2. DESKTOP & TABLET — Single Coordinated Pinned Master Timeline
      // =====================================================================
      if (isDesktop || isTablet) {
        const pinnedViewport = sectionEl.querySelector<HTMLElement>(
          "[data-experience-pinned-viewport]",
        );
        const cameraEl = sectionEl.querySelector<HTMLElement>(
          "[data-signature-camera]",
        );
        const stageEl = sectionEl.querySelector<HTMLElement>(
          "[data-signature-stage]",
        );
        const drawingLayer = sectionEl.querySelector<HTMLElement>(
          "[data-signature-drawing-layer]",
        );
        const centerpieceLayer = sectionEl.querySelector<HTMLElement>(
          "[data-signature-centerpiece]",
        );
        const milestonesLayer = sectionEl.querySelector<HTMLElement>(
          "[data-signature-milestones-layer]",
        );
        const hudTop = sectionEl.querySelector<HTMLElement>(
          "[data-signature-hud-top]",
        );
        const hudBottom = sectionEl.querySelector<HTMLElement>(
          "[data-signature-hud-bottom]",
        );
        const hudManifesto = sectionEl.querySelector<HTMLElement>(
          "[data-signature-hud-manifesto]",
        );
        const progressBar = sectionEl.querySelector<HTMLElement>(
          "[data-signature-progress-bar]",
        );
        const backdropEl = sectionEl.querySelector<HTMLElement>(
          "[data-archive-backdrop]",
        );
        const backdropCards = sectionEl.querySelectorAll<HTMLElement>(
          "[data-backdrop-card]",
        );
        const finaleCaption = sectionEl.querySelector<HTMLElement>(
          "[data-finale-caption]",
        );

        if (!pinnedViewport || !cameraEl || !stageEl || !drawingLayer) {
          return;
        }

        const model = measureSignature(drawingLayer);
        if (!model) {
          return;
        }

        const penRefs = queryPenRefs(drawingLayer);
        const milestones = prepareMilestones(stageEl, model);
        const angleState = { current: 0 };

        // Responsive camera framing parameters computed dynamically on refresh
        const writeScale = isDesktop ? 1.32 : 1.14;
        const zoomInScale = isDesktop ? 2.15 : 1.68;
        const centerFinalScale = isDesktop ? 0.48 : 0.52;

        const getStageMetrics = () => {
          const rect = stageEl.getBoundingClientRect();
          const baseW = stageEl.offsetWidth || rect.width || 1100;
          const baseH = stageEl.offsetHeight || rect.height || 620;
          const travelFactor = isDesktop ? 0.255 : 0.16;
          return {
            startX: baseW * travelFactor * writeScale,
            endX: -baseW * travelFactor * writeScale,
            startY: baseH * 0.18,
            midY: -baseH * 0.02,
            endY: 0,
            zoomInX: -baseW * (isDesktop ? 0.54 : 0.36),
            zoomInY: -baseH * 0.05,
          };
        };

        // Initial clean resting states before Phase 1 enters
        const initialMetrics = getStageMetrics();
        gsap.set(cameraEl, {
          scale: writeScale,
          x: initialMetrics.startX,
          y: initialMetrics.startY,
          transformOrigin: "50% 50%",
        });

        if (centerpieceLayer) {
          gsap.set(centerpieceLayer, { opacity: 0 });
        }
        if (backdropEl) {
          gsap.set(backdropEl, { opacity: 0 });
        }
        if (backdropCards.length > 0) {
          gsap.set(backdropCards, { opacity: 0, y: 22 });
        }
        if (finaleCaption) {
          gsap.set(finaleCaption, { opacity: 0, y: 14 });
        }

        // Hide non-initial milestones; keep Phase One (First Mark: Doable) visible immediately
        milestones.forEach((m) => setMilestoneVisibility(m, m.isInitial, true));
        applyDrawProgress(model, penRefs, 0, angleState);

        if (penRefs.posEl) {
          gsap.set(penRefs.posEl, { opacity: 1 });
        }

        // Single coordinated master timeline (normalized total duration = 100 units)
        const drawState = { progress: 0 };
        const scrollDistance = isDesktop ? "+=440%" : "+=320%";

        const master = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinnedViewport,
            start: "top top",
            end: scrollDistance,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        // -------------------------------------------------------------------
        // PHASE ONE (0 -> 8): Anticipation hold on the First Mark (dot, pen,
        // and DOABLE tooltip); fade out the top section title right as
        // scrolling starts so it never overlaps tooltips or final cards.
        // -------------------------------------------------------------------
        if (hudTop) {
          master.to(
            hudTop,
            { opacity: 0, y: -12, duration: 5.5, ease: "power2.out" },
            0.5,
          );
        }

        if (hudManifesto) {
          master.to(
            hudManifesto,
            { opacity: 0, duration: 5.5, ease: "power2.out" },
            0.5,
          );
        }

        const firstMilestone = milestones.find((m) => m.isInitial);
        if (firstMilestone?.tooltip) {
          master.fromTo(
            firstMilestone.tooltip,
            { opacity: 0.9, y: 4 },
            { opacity: 1, y: 0, duration: 5, ease: "power2.out" },
            0,
          );
        }

        // -------------------------------------------------------------------
        // PHASE TWO & THREE (8 -> 68): Horizontal journey, signature drawing,
        // pen tracking, and deterministic milestone tooltip reveals
        // -------------------------------------------------------------------
        master.to(
          drawState,
          {
            progress: 1,
            duration: 60,
            ease: "none",
            onUpdate: () => {
              const p = drawState.progress;
              applyDrawProgress(model, penRefs, p, angleState);

              // Keep milestones cleanly synced in both forward & reverse scroll
              for (const entry of milestones) {
                if (entry.isInitial) {
                  continue;
                }
                const shouldReveal = p >= entry.drawTrigger - 0.012;
                setMilestoneVisibility(entry, shouldReveal);
              }

              if (progressBar) {
                progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
              }
            },
          },
          8,
        );

        // Synchronized horizontal right-to-left cinematic pan across the stage
        master.to(
          cameraEl,
          {
            x: () => getStageMetrics().endX,
            duration: 60,
            ease: "none",
          },
          8,
        );

        // Gentle vertical framing adjustment (top of V -> lower baseline -> flourish)
        master.to(
          cameraEl,
          {
            y: () => getStageMetrics().midY,
            duration: 18,
            ease: "power1.inOut",
          },
          8,
        );
        master.to(
          cameraEl,
          {
            y: () => getStageMetrics().endY,
            duration: 42,
            ease: "none",
          },
          26,
        );

        // -------------------------------------------------------------------
        // PHASE FOUR (68 -> 82): Pen completes, subtle fade of pen/tooltips,
        // deliberate camera zoom-in toward the final signature flourish
        // -------------------------------------------------------------------
        if (penRefs.posEl) {
          master.to(
            penRefs.posEl,
            { opacity: 0, duration: 5, ease: "power2.out" },
            68,
          );
        }

        if (milestonesLayer) {
          master.to(
            milestonesLayer,
            { opacity: 0, duration: 6, ease: "power2.out" },
            68.5,
          );
        }

        if (hudBottom) {
          master.to(
            hudBottom,
            { opacity: 0, duration: 5, ease: "power2.out" },
            69,
          );
        }

        master.to(
          cameraEl,
          {
            scale: zoomInScale,
            x: () => getStageMetrics().zoomInX,
            y: () => getStageMetrics().zoomInY,
            duration: 13.5,
            ease: "power2.inOut",
          },
          68.5,
        );

        // -------------------------------------------------------------------
        // PHASE FIVE (82 -> 100): Experience Archive Backdrop emerges behind
        // enlarged signature while the bold white signature zooms out into
        // the center sanctuary
        // -------------------------------------------------------------------
        if (backdropEl) {
          master.to(
            backdropEl,
            { opacity: 1, duration: 10, ease: "power2.out" },
            82,
          );
        }

        if (backdropCards.length > 0) {
          master.to(
            backdropCards,
            {
              opacity: 0.72,
              y: 0,
              duration: 11,
              stagger: 0.9,
              ease: "power3.out",
            },
            83.5,
          );
        }

        // Crossfade seamlessly to the slightly bolder white centerpiece signature
        if (centerpieceLayer) {
          master.to(
            centerpieceLayer,
            { opacity: 1, duration: 8, ease: "power2.out" },
            83,
          );
        }

        master.to(
          cameraEl,
          {
            scale: centerFinalScale,
            x: 0,
            y: 0,
            duration: 15,
            ease: "power3.inOut",
          },
          83,
        );

        if (finaleCaption) {
          master.to(
            finaleCaption,
            { opacity: 1, y: 0, duration: 8, ease: "power3.out" },
            90,
          );
        }

        return () => {
          model.segments.forEach((seg) => {
            seg.el.style.strokeDasharray = "";
            seg.el.style.strokeDashoffset = "";
          });
          if (progressBar) {
            progressBar.style.transform = "";
          }
        };
      }

      // =====================================================================
      // 3. MOBILE (< 768px) — Natural Vertical Scroll Drawing (No Pinning)
      // =====================================================================
      if (isMobile) {
        const mobileStage = sectionEl.querySelector<HTMLElement>(
          "[data-mobile-signature-stage]",
        );
        if (!mobileStage) {
          return;
        }

        const model = measureSignature(mobileStage);
        if (!model) {
          return;
        }

        const penRefs = queryPenRefs(mobileStage);
        const angleState = { current: 0 };
        const drawState = { progress: 0 };
        const mobileMilestones = sectionEl.querySelectorAll<HTMLElement>(
          "[data-mobile-milestone-card]",
        );

        applyDrawProgress(model, penRefs, 0, angleState);

        gsap.to(drawState, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mobileStage,
            start: "top 72%",
            end: "bottom 28%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            applyDrawProgress(model, penRefs, drawState.progress, angleState);
          },
        });

        mobileMilestones.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        return () => {
          model.segments.forEach((seg) => {
            seg.el.style.strokeDasharray = "";
            seg.el.style.strokeDashoffset = "";
          });
        };
      }
    },
  );

  // Refresh ScrollTrigger layout once fonts settle so pin offsets stay exact
  if (typeof document !== "undefined" && document.fonts?.ready) {
    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    mm.revert();
  };
}
