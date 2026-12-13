import { PauseButton } from "@/components/PauseButton";
import { Reveal } from "@/components/Reveal";
import { ScreenWall } from "@/components/case-study/ScreenWall";
import { T, WRAP } from "./ui";

// All screens (Figma 262:34 desktop, 327:1014 mobile): the same drifting wall
// as the Remontada page (ScreenWall), 8 columns of 3 screens, mobile shows the
// first 4. The wall sits on cream-100 and fades into it top and bottom.
const D = "/images/work/novastax/wall-";
const n = (i: number) => `${D}${String(i).padStart(2, "0")}.webp`;
const COLUMNS = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [1, 2, 3].map((r) => n(c * 3 + r)));

export function NovastaxWall() {
  return (
    <section aria-labelledby="nx-wall" className="overflow-x-clip bg-(--nx-cream-100) pt-16 md:pt-24">
      <div className={`${WRAP} relative`}>
        <div className="absolute top-0 right-5 z-10 flex h-[17px] items-center md:right-10 md:h-[18px] xl:right-0">
          <PauseButton />
        </div>
        <Reveal className="flex flex-col gap-3 md:gap-4">
          <h2 id="nx-wall" className={`${T.eyebrow} text-(--nx-grey)`}>
            All screens
          </h2>
          <p className={`${T.title} text-[30px] leading-[1.1] tracking-[-0.03em] text-(--nx-navy-900) md:text-5xl md:tracking-normal`}>
            The whole product, at a glance.
          </p>
        </Reveal>
      </div>
      <div className="mt-6 md:mt-10">
        <ScreenWall columns={COLUMNS} figmaFrame fullHeight={[n(13)]} />
      </div>
    </section>
  );
}
