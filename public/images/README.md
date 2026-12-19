# Hero Background Image Guide

Place the hero background photograph at:

```text
public/images/hero-background.jpg
```

No component code changes are required — once the file exists at `public/images/hero-background.jpg`, `Hero.tsx` automatically detects it and renders it via Next.js `<Image>` with `preload`, `fetchPriority="high"`, and the monochrome editorial treatment.

## Recommended Image Specifications

- **Resolution:** At least `1920 × 1080px` (`2400 × 1600px` ideal for crisp 4K / Retina displays).
- **Orientation:** Landscape (`16:9` or `3:2`).
- **Format:** High-quality `.jpg` (or `.webp` / `.avif` — if changing the extension, update `HERO_CONTENT.background.src` in `src/data/hero.ts`).
- **File size:** Aim for `< 600 KB` source file (Next.js automatically serves optimized AVIF/WebP variants).
- **Composition guidance:** Frame the primary visual subject slightly right-of-center (`55%–70%` horizontally) with darker negative space on the left so the three center-left statistics remain effortlessly legible while the empty right-center area showcases the photograph.
- **Color treatment:** Color or monochrome originals both work; the hero automatically applies grayscale, high-contrast grading, a dark left-weighted contrast scrim, and a soft vignette.
- **Focal positioning:** Adjust `HERO_CONTENT.background.objectPositionClassName` in `src/data/hero.ts` if your chosen photograph needs a different mobile or tablet focal crop.

---

# About Section Portrait (Optional)

To replace the editorial typographic visual in Chapter 01 (About) with your own portrait photograph, place the file at:

```text
public/images/about-portrait.jpg
```

- **Recommended aspect ratio:** Portrait `4:5` (e.g., `1200 × 1500px`).
- **Format:** `.jpg`, `.png`, or `.webp` (if using another extension, update `ABOUT_CONTENT.visual.portraitSrc` in `src/data/about.ts`).
- **Automatic detection:** `AboutSection.tsx` detects the file automatically and renders it with high-contrast monochrome grading and subtle film grain. Until supplied, an editorial monochrome typographic composition renders cleanly with zero missing-asset errors.

---

# Project Screenshots (`public/images/projects/`)

Drop real project screenshots into `public/images/projects/` matching the paths configured in `src/data/projects.data.ts`:

| Project | Expected Path | Recommended Ratio |
| :--- | :--- | :--- |
| Adventurer (Cover Story) | `public/images/projects/adventurer.jpg` | `16:9` (e.g., `1920 × 1080px`) |
| Die-ATE Planner | `public/images/projects/die-ate-planner.jpg` | `16:10` (e.g., `1600 × 1000px`) |
| 3D Terrain Visualizer | `public/images/projects/3d-terrain-visualizer.jpg` | `16:10` (e.g., `1600 × 1000px`) |
| Farmer–Buyer Platform | `public/images/projects/farmer-buyer-platform.jpg` | `16:10` (e.g., `1600 × 1000px`) |
| Food Nutrition Analyzer | `public/images/projects/food-nutrition-analyzer.jpg` | `16:10` (e.g., `1600 × 1000px`) |
| Blood Bank Management System | `public/images/projects/blood-bank-management-system.jpg` | `16:9` (e.g., `1600 × 900px`) |
| Cupid2.0 | `public/images/projects/cupid-2-0.jpg` | `16:9` (e.g., `1600 × 900px`) |

- If you use `.png` or `.webp`, simply update the `image` field in `src/data/projects.data.ts`.
- `ProjectsSection.tsx` checks file existence automatically; missing screenshots render clean editorial exhibition plates with zero `404` console errors.

---

# Beyond Code Magazine Assets (`public/images/beyond-code/`)

All temporary placeholder photographs for Module 09 (`VOL. 01 — THE HUMAN EDITION`) are centralized in `src/data/beyondCodeData.ts` (`BEYOND_CODE_ASSETS`). Swap any file in-place keeping the same filename, or update its `src` path in `src/data/beyondCodeData.ts`:

| Spread / Slot | Placeholder Path | Recommended Ratio |
| :--- | :--- | :--- |
| Opening Cover | `public/images/beyond-code/cover-editorial.jpg` | `16:9` |
| Spread 01 — Outdoors (Main) | `public/images/beyond-code/outdoors-mountain-wide.jpg` | `16:10` / `16:9` |
| Spread 01 — Outdoors (Inset) | `public/images/beyond-code/outdoors-camp-inset.jpg` | `3:4` |
| Spread 02 — Discipline (Main) | `public/images/beyond-code/discipline-boxing-main.jpg` | `3:4` |
| Spread 02 — Discipline (Inset) | `public/images/beyond-code/discipline-badminton-inset.jpg` | `4:3` |
| Spread 03 — Thinking Mind (Main) | `public/images/beyond-code/mind-chess-books.jpg` | `3:4` |
| Spread 03 — Rubik's Cube | `public/images/beyond-code/mind-rubiks-cube.jpg` | `1:1` |
| Spread 04 — Maker (Main) | `public/images/beyond-code/maker-woodwork-main.jpg` | `16:9` |
| Spread 04 — Maker (Inset) | `public/images/beyond-code/maker-sketch-inset.jpg` | `3:4` |
| Spread 05 — Culture (Main) | `public/images/beyond-code/culture-cinema-main.jpg` | `16:9` / `21:9` |
| Music Corner — Artwork | `public/images/beyond-code/culture-vinyl-music.svg` | `1:1` |

- For **People Who Shape My Perspective**, add approved portrait paths to `perspectivePeople[].portraitSrc` in `src/data/beyondCodeData.ts`.
- For **On Repeat**, paste a real Spotify playlist URL into `music.spotifyPlaylistUrl` in `src/data/beyondCodeData.ts`.
