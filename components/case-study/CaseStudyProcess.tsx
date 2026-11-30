import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Process (Figma 95:479 desktop, 105:22 mobile): heading, phase cards, and a
// strip of slides from the original working documents.
// Motion (docs/case-study-motion.md): one Reveal on the header, phase cards
// 120ms apart, and one Reveal for the whole slides strip.
export function CaseStudyProcess({ study }: { study: CaseStudy }) {
  const { statement, phases, slides, slidesNote } = study.process;

  return (
    <section
      aria-labelledby="process-title"
      className="px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 md:gap-12">
        <Reveal className="flex flex-col gap-5 md:gap-4">
          <h2
            id="process-title"
            className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
          >
            Process
          </h2>
          <p className="max-w-[720px] font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
            {statement}
          </p>
        </Reveal>

        {/* Stacked on mobile, 2 columns on tablet, 4 on desktop */}
        <ol className="grid gap-5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {phases.map((phase, i) => (
            <li key={phase.title}>
              <Reveal
                delay={i * 120}
                className="flex h-full flex-col gap-2.5 rounded-[20px] border border-line bg-surface px-[22px] pt-[22px] pb-6 md:gap-3.5 md:rounded-3xl md:px-7 md:pt-7 md:pb-8"
              >
                <p
                  aria-hidden="true"
                  className="font-mono text-[13px] leading-[17px] font-medium text-(--cs-accent) md:text-sm md:leading-[18px]"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-xl leading-[1.2] font-semibold tracking-[-0.02em] text-ink md:text-[22px]">
                  {phase.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-muted md:text-[15.5px]">
                  {phase.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="flex flex-col gap-5 md:gap-12">
          <ul className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
            {slides.map((slide) => (
              <li key={slide.src}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(min-width: 1024px) 268px, 50vw"
                  className="h-auto w-full rounded-[10px] border border-line md:rounded-xl"
                />
              </li>
            ))}
          </ul>
          <p className="text-center font-mono text-[13px] leading-[17px] text-muted">
            {slidesNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
