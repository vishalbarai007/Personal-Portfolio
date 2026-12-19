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
