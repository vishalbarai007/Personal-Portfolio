# Vishal Barai Portfolio — Architecture Guide

## Design Identity
- **Palette:** Strict Black (`#050507`, `#101014`), Crimson Red (`#B91F32`), White (`#F4F2F0`), Muted Neutral (`#A1A1AA`), Hairline Border (`#29292D`).
- **Typography:** `Anton` (expressive uppercase display), `Inter` (editorial body), `IBM Plex Mono` (technical metadata & chapter labels).
- **Aesthetic Rules:** High-contrast monochrome photography, generous negative space, sharp architectural framing, no glassmorphism, no unnecessary gradients or glow effects, no HUD gimmicks, and no fictional Iron Man / Marvel assets.

## Rendering & Component Boundaries
- **Server-First:** Pages, layouts, data composition, and static UI primitives (`src/components/ui/*`) remain React Server Components.
- **Scoped Client Islands:** Add `"use client"` only where browser APIs, interactive state, Framer Motion, GSAP timelines, or Lenis scroll hooks are strictly required.
- **Data Decoupling:** All personal stats, project copy, roles, and navigation items live in `src/data/` typed via `src/types/index.ts`, separate from visual components.

## Motion & Accessibility Rules
- Register GSAP + ScrollTrigger exclusively via `registerGsapPlugins()` in `src/animations/gsapConfig.ts`.
- Wrap chapter timelines inside `createMotionSafeContext()` so `prefers-reduced-motion` is respected and all ScrollTriggers revert cleanly on unmount.
- Preserve `overflow-x: clip` (never `overflow-x: hidden`) on `html`/`body` so sticky positioning and ScrollTrigger pinning function reliably.
- Reserve `#B91F32` on `#050507` for large display accents, borders, and UI indicators (>= 3:1 contrast) or pair `#F4F2F0` text on `#B91F32` fills (~5.7:1 contrast).

## Planned Modules & Directory Map
| Directory | Status | Planned Files |
| :--- | :--- | :--- |
| `src/styles/` | Active (Module 01) | `tokens.css` |
| `src/components/ui/` | Active (Module 01) | `Container.tsx`, `SectionLabel.tsx`, `SectionHeading.tsx`, `Button.tsx` |
| `src/animations/` | Active (Complete) | `gsapConfig.ts`, `animationHelpers.ts`, `menuAnimations.ts`, `footerAnimations.ts`, `heroAnimations.ts`, `aboutAnimations.ts`, `capabilitiesAnimations.ts`, `projectsAnimations.ts`, `experienceAnimations.ts`, `educationAnimations.ts`, `beyondCodeAnimations.ts`, `resumeAnimations.ts`, `contactAnimations.ts`, `quoteAnimations.ts` |
| `src/hooks/` | Active (Module 01) | `useMediaQuery.ts`; planned: `useActiveSection.ts` |
| `src/lib/` | Active (Module 01) | `constants.ts`, `utils.ts` |
| `src/types/` | Active (Module 01–06) | `index.ts` |
| `src/components/layout/` | Active (Complete) | `Preloader.tsx`, `Navbar.tsx`, `MenuToggle.tsx`, `FullScreenMenu.tsx`, `MenuLink.tsx`, `Footer.tsx`, `FooterHeadline.tsx`, `FooterCTA.tsx`, `SocialLinks.tsx` |
| `src/components/hero/` | Active (Module 03) | `Hero.tsx`, `HeroStage.tsx`, `HeroBackground.tsx`, `HeroGrid.tsx`, `HeroStats.tsx`, `HeroStatItem.tsx`, `HeroLocation.tsx`, `HeroPhilosophy.tsx` |
| `src/components/about/` | Active (Module 04) | `AboutSection.tsx`, `AboutStage.tsx`, `AboutHeading.tsx`, `AboutIntroduction.tsx`, `AboutVisual.tsx`, `AboutPhilosophy.tsx` |
| `src/components/capabilities/` | Active (Module 05) | `CapabilitiesSection.tsx`, `CapabilitiesStage.tsx`, `CapabilitiesHeader.tsx`, `CapabilityIndex.tsx`, `CapabilityRow.tsx`, `TechnologyMarquee.tsx`, `CapabilitiesClosingStatement.tsx` |
| `src/components/projects/` | Active (Module 06) | `ProjectsSection.tsx`, `ProjectsStage.tsx`, `ProjectsHeader.tsx`, `FeaturedProject.tsx`, `ProjectVisual.tsx`, `ProjectInformation.tsx`, `ProjectArchiveCTA.tsx`, `ProjectArchiveModal.tsx`, `ProjectCarousel.tsx`, `ArchiveProjectSlide.tsx`, `CarouselControls.tsx` |
| `src/components/experience/` | Active (Module 07) | `ExperienceSection.tsx`, `SignatureJourney.tsx`, `SignaturePath.tsx`, `SignaturePen.tsx`, `ExperienceMilestone.tsx`, `ExperienceTooltip.tsx`, `ExperienceArchiveBackdrop.tsx`, `ExperienceArchive.tsx`, `ExperienceCard.tsx` |
| `src/components/education/` | Active (Module 08) | `EducationSection.tsx`, `EducationStage.tsx`, `EducationHeader.tsx`, `EducationMilestoneRow.tsx`, `AcademicArchiveCTA.tsx`, `AcademicArchiveModal.tsx` |
| `src/components/beyond-code/` | Active (Module 09) | `BeyondCodeSection.tsx`, `BeyondCodeStage.tsx`, `BeyondCodeCover.tsx`, `BeyondCodeHorizontalSpreads.tsx`, `ThinkingMindSpread.tsx`, `MakerSpread.tsx`, `PerspectiveInsert.tsx`, `CultureSpread.tsx`, `MusicCorner.tsx`, `BeyondCodeClosing.tsx`, `EditorialImage.tsx` |
| `src/components/resume/` | Active (Module 10) | `ResumeSection.tsx`, `ResumeStage.tsx`, `ResumePreview.tsx` |
| `src/components/contact/` | Active (Module 11) | `ContactSection.tsx`, `ContactStage.tsx`, `ContactBackToTop.tsx` |
| `src/components/quote/` | Active (Final Refinement) | `QuoteInterlude.tsx` |
| `src/data/` | Active (Complete) | `navigation.ts`, `hero.ts`, `about.ts`, `skills.ts`, `projects.data.ts`, `experience.data.ts`, `signatureGeometry.ts`, `education.data.ts`, `beyondCodeData.ts`, `resume.data.ts`, `contactData.ts`, `quoteData.ts`, `footerData.ts` |
