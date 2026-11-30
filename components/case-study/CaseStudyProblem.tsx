import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Context and The problem (Figma 94:502 + 94:508 desktop, 104:667 + 104:670
// mobile). Desktop: small label on the left, content on the right.
// Mobile: stacked.
// Motion (docs/case-study-motion.md): a Reveal on each block, one per
// problem row (staggered 120ms), and one on the Before image.

// Desktop two-column grid: 280px label + 120px gap + 720px content
const ROW = "grid md:grid-cols-[280px_minmax(0,720px)] md:gap-[120px]";
const LABEL =
  "font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]";

export function CaseStudyProblem({ study }: { study: CaseStudy }) {
  const { statement, points, before } = study.problem;

  return (
    <>
      <section
        aria-labelledby="context-title"
        className="px-5 pt-14 pb-6 md:px-10 md:pt-24 md:pb-12"
      >
        <Reveal className={`mx-auto max-w-[1120px] gap-3 ${ROW}`}>
          <h2 id="context-title" className={LABEL}>
            Context
          </h2>
          <p className="text-lg leading-[1.55] text-ink md:text-[22px] md:leading-normal">
            {study.context}
          </p>
        </Reveal>
      </section>

      <section
        aria-labelledby="problem-title"
        className="px-5 pt-10 pb-12 md:px-10 md:pt-24"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className={`gap-4 ${ROW}`}>
            <Reveal>
              <h2 id="problem-title" className={LABEL}>
                The problem
              </h2>
            </Reveal>
            <div className="flex flex-col gap-4 md:gap-5">
              <Reveal>
                <p className="font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
                  {statement}
                </p>
              </Reveal>
              <ul className="flex flex-col md:gap-5">
                {points.map((point, i) => (
                  <li key={point}>
                    <Reveal
                      delay={i * 120}
                      className="flex items-start gap-3 border-t border-line py-3.5 md:items-center md:gap-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-(--cs-accent) md:mt-0"
                      />
                      <span className="text-base leading-normal text-muted md:text-lg md:leading-[23px]">
                        {point}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The previous design, in a white card, with its caption */}
          <Reveal className="mt-4 md:mt-10">
            <figure>
              <div className="flex justify-center rounded-[18px] border border-line bg-surface p-[15px] md:rounded-card md:p-[47px]">
                <Image
                  src={before.src}
                  alt={before.alt}
                  width={before.width}
                  height={before.height}
                  sizes="(min-width: 1200px) 1024px, 90vw"
                  className="h-auto w-full max-w-[1024px]"
                />
              </div>
              <figcaption className="mt-4 text-center font-mono text-[13px] leading-[17px] text-muted md:mt-10">
                {before.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
