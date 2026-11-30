import { PauseButton } from "@/components/PauseButton";
import { Reveal } from "@/components/Reveal";
import { ScreenWall } from "@/components/case-study/ScreenWall";
import type { CaseStudy } from "@/lib/case-studies";

// All screens (Figma 98:22 desktop, 105:105 mobile): a heading, then a
// decorative wall of the app's screens. The pause button sits at the top
// right, on the "All screens" heading line.
export function CaseStudyWall({ study }: { study: CaseStudy }) {
  const { statement, columns } = study.wall;

  return (
    <section aria-labelledby="wall-title" className="pt-16 md:pt-24">
      <div className="px-5 md:px-10">
        <div className="relative mx-auto max-w-[1120px]">
          {/* As tall as the heading line, so the button centres on it */}
          <div className="absolute top-0 right-0 z-10 flex h-[17px] items-center md:h-[18px]">
            <PauseButton />
          </div>
          <Reveal className="flex flex-col gap-3 md:gap-4">
            <h2
              id="wall-title"
              className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
            >
              All screens
            </h2>
            <p className="max-w-[720px] font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
              {statement}
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mt-6 md:mt-10">
        <ScreenWall columns={columns} />
      </div>
    </section>
  );
}
