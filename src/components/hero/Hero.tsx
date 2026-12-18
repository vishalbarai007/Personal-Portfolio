import { existsSync } from "node:fs";
import path from "node:path";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroGrid } from "@/components/hero/HeroGrid";
import { HeroLocation } from "@/components/hero/HeroLocation";
import { HeroPhilosophy } from "@/components/hero/HeroPhilosophy";
import { HeroStage } from "@/components/hero/HeroStage";
import { HeroStats } from "@/components/hero/HeroStats";
import { HERO_CONTENT } from "@/data/hero";

function resolveHeroImageAvailability(src: string): boolean {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return true;
  }

  const normalizedRelative = src.replace(/^\/+/, "");
  const absolutePath = path.join(process.cwd(), "public", normalizedRelative);
  return existsSync(absolutePath);
}

/**
 * CHAPTER 00 — Cinematic Editorial Hero Section.
 * Strictly preserves the approved layout:
 * - Top-left / Top-right: Existing fixed Navbar (MENU / CONTACT)
 * - Center-left: Three vertically stacked statistics
 * - Right-center: Intentionally empty negative space over monochrome photography
 * - Bottom-left: MUMBAI, INDIA
 * - Bottom-right: "IT'S NOT OVER UNTIL YOU GIVE UP."
 */
export function Hero() {
  const hasBackgroundImage = resolveHeroImageAvailability(
    HERO_CONTENT.background.src,
  );

  return (
    <HeroStage>
      <h1 id="main-content" tabIndex={-1} className="visually-hidden">
        {HERO_CONTENT.srTitle}
      </h1>

      <HeroBackground
        background={HERO_CONTENT.background}
        hasBackgroundImage={hasBackgroundImage}
      />

      <HeroGrid />

      <div className="relative z-10 flex h-full w-full flex-col justify-between px-[clamp(1.25rem,4.5vw,4.5rem)] pb-6 pt-[92px] sm:pb-9 sm:pt-[104px] lg:pb-10">
        {/* Center band: Center-left statistics + intentionally empty right-center negative space */}
        <div className="grid flex-1 grid-cols-12 items-center py-4 sm:py-6">
          <div className="col-span-12 sm:col-span-6 lg:col-span-5">
            <HeroStats stats={HERO_CONTENT.stats} />
          </div>

          {/* Right-center intentionally left completely empty to showcase photography & negative space */}
          <div aria-hidden="true" className="hidden sm:col-span-6 sm:block lg:col-span-7" />
        </div>

        {/* Bottom corners: Location (bottom-left) + Engineering Philosophy (bottom-right) */}
        <div
          data-hero-bottom-wrap
          className="flex shrink-0 items-end justify-between gap-4 will-change-transform sm:gap-8"
        >
          <HeroLocation location={HERO_CONTENT.location} />
          <HeroPhilosophy philosophy={HERO_CONTENT.philosophy} />
        </div>
      </div>
    </HeroStage>
  );
}
