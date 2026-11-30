import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// What landed (Figma 95:1298 desktop, 105:146 mobile): one big statement.
// Motion (docs/case-study-motion.md): a single Reveal.
export function CaseStudyLanded({ study }: { study: CaseStudy }) {
  return (
    <section
      aria-labelledby="landed-title"
      className="px-5 pt-12 pb-[72px] md:px-10 md:pt-24 md:pb-[120px]"
    >
      <Reveal className="mx-auto flex max-w-[1120px] flex-col gap-3 md:gap-5">
        <h2
          id="landed-title"
          className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
        >
          What landed
        </h2>
        <p className="max-w-[960px] font-display text-[30px] leading-[1.12] font-semibold tracking-[-0.03em] text-ink md:text-[44px]">
          {study.landed}
        </p>
      </Reveal>
    </section>
  );
}
