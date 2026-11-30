import { Reveal } from "@/components/Reveal";
import { ScreenWall } from "@/components/case-study/ScreenWall";
import type { CaseStudy } from "@/lib/case-studies";

// All screens (Figma 98:22 desktop, 105:105 mobile): a heading, then a
// decorative wall of the app's screens.
export function CaseStudyWall({ study }: { study: CaseStudy }) {
  const { statement, columns } = study.wall;

  return (
    <section aria-labelledby="wall-title" className="pt-16 md:pt-24">
      <div className="px-5 md:px-10">
        <Reveal className="mx-auto flex max-w-[1120px] flex-col gap-3 md:gap-4">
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
      <div className="mt-6 md:mt-10">
        <ScreenWall columns={columns} />
      </div>
    </section>
  );
}
