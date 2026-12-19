import { BeyondCodeClosing } from "@/components/beyond-code/BeyondCodeClosing";
import { BeyondCodeCover } from "@/components/beyond-code/BeyondCodeCover";
import { BeyondCodeHorizontalSpreads } from "@/components/beyond-code/BeyondCodeHorizontalSpreads";
import { BeyondCodeStage } from "@/components/beyond-code/BeyondCodeStage";
import { CultureSpread } from "@/components/beyond-code/CultureSpread";
import { MakerSpread } from "@/components/beyond-code/MakerSpread";
import { PerspectiveInsert } from "@/components/beyond-code/PerspectiveInsert";
import { ThinkingMindSpread } from "@/components/beyond-code/ThinkingMindSpread";
import { BEYOND_CODE_DATA } from "@/data/beyondCodeData";

/**
 * Chapter 06 — Beyond Code (`#beyond-code`): VOL. 01 — THE HUMAN EDITION.
 *
 * Interactive editorial magazine composed of:
 * - Opening Cover
 * - Hybrid Pinned Horizontal Spreads 01 (Outdoors) & 02 (Discipline) on desktop
 * - Natural Vertical Spreads 03 (Thinking Mind), 04 (Maker), Editorial Insert
 *   (People Who Shape My Perspective), 05 (Culture + On Repeat Music Corner)
 * - Closing Collage ("CURIOSITY DOESN'T END AT THE SCREEN.")
 */
export function BeyondCodeSection() {
  return (
    <BeyondCodeStage>
      <BeyondCodeCover cover={BEYOND_CODE_DATA.cover} />

      <BeyondCodeHorizontalSpreads
        outdoors={BEYOND_CODE_DATA.outdoors}
        discipline={BEYOND_CODE_DATA.discipline}
      />

      <ThinkingMindSpread data={BEYOND_CODE_DATA.thinkingMind} />

      <MakerSpread data={BEYOND_CODE_DATA.maker} />

      <PerspectiveInsert
        heading={BEYOND_CODE_DATA.perspectiveHeading}
        subcopy={BEYOND_CODE_DATA.perspectiveSubcopy}
        people={BEYOND_CODE_DATA.perspectivePeople}
      />

      <CultureSpread
        data={BEYOND_CODE_DATA.culture}
        music={BEYOND_CODE_DATA.music}
      />

      <BeyondCodeClosing closing={BEYOND_CODE_DATA.closing} />
    </BeyondCodeStage>
  );
}
