# Developer Portfolio — Editorial Architecture

Single-page, chapter-based developer portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS v4, and GSAP / ScrollTrigger.

## Development Commands

```bash
npm run dev       # Start local development server
npm run lint      # Run ESLint checks
npm run typecheck # Run strict TypeScript check (tsc --noEmit)
npm run build     # Build optimized production output
npm run start     # Serve production build locally
```

## Replacing the Hero Background Image

Place your monochrome or color hero photograph at:

```text
public/images/hero-background.jpg
```

- **Recommended dimensions:** `2400 × 1600px` (minimum `1920 × 1080px`, landscape `16:9` or `3:2`).
- **Format:** `.jpg`, `.webp`, or `.avif` (if using a different filename/extension, update `HERO_CONTENT.background.src` in `src/data/hero.ts`).
- **Automatic detection:** No component edits are needed. `Hero.tsx` detects `public/images/hero-background.jpg` automatically and renders it with Next.js `<Image>` (`preload`, `fetchPriority="high"`), monochrome grading, contrast overlay, and vignette. Until supplied, an atmospheric dark monochrome fallback renders with zero missing-asset errors.
- See `public/images/README.md` for focal-crop and composition notes.

## Updating Personal Data Placeholders

- **Hero stats, location, and image config:** `src/data/hero.ts`
- **Navigation links, social profiles, email, and copyright:** `src/data/navigation.ts`
