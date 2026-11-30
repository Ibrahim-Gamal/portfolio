import { Lexend } from "next/font/google";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Only used for the "Aa" type sample, so it isn't preloaded
const lexend = Lexend({ subsets: ["latin"], weight: "500", preload: false });

const SAMPLE_FONTS = {
  lexend: `${lexend.className} font-medium`,
  display: "font-display font-semibold",
};

// Visual language (Figma 95:539 desktop, 105:47 mobile): colour swatches and
// the app's typefaces.
// Motion (docs/case-study-motion.md): one Reveal on the header, swatches
// 120ms apart, then the two type cards 120ms apart.
export function CaseStudyVisual({ study }: { study: CaseStudy }) {
  const { statement, intro, swatches, typefaces } = study.visual;

  return (
    <section
      aria-labelledby="visual-title"
      className="px-5 pt-14 pb-16 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 md:gap-10">
        <Reveal className="flex flex-col gap-5 md:gap-4">
          <h2
            id="visual-title"
            className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
          >
            Visual language
          </h2>
          <p className="max-w-[720px] font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
            {statement}
          </p>
          <p className="max-w-[720px] text-base leading-[1.55] text-muted md:mt-6 md:text-lg">
            {intro}
          </p>
        </Reveal>

        {/* 2 columns on mobile, 3 on tablet, one row on desktop */}
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {swatches.map((swatch, i) => (
            <li key={swatch.hex}>
              <Reveal delay={i * 120} className="h-full">
                <div
                  className={`flex h-full flex-col gap-1 rounded-[18px] border px-4 pt-16 pb-4 md:gap-1.5 md:rounded-3xl md:px-6 md:pt-[120px] md:pb-6 ${
                    swatch.lightText
                      ? "border-transparent text-white"
                      : "border-line text-ink"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  <p className="text-sm leading-[18px] font-medium md:text-base md:leading-[21px]">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-xs leading-4 md:text-[13px] md:leading-[17px]">
                    {swatch.hex}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <ul className="grid gap-5 md:gap-4 lg:grid-cols-2">
          {typefaces.map((face, i) => (
            <li key={face.name}>
              <Reveal delay={i * 120} className="h-full">
                <div
                  className={`flex h-full items-center gap-5 rounded-[18px] border p-5 md:gap-8 md:rounded-3xl md:px-8 md:py-7 ${
                    face.dark ? "border-transparent" : "border-line bg-surface"
                  }`}
                  style={face.dark ? { backgroundColor: face.dark } : undefined}
                >
                  <p
                    aria-hidden="true"
                    className={`text-[40px] leading-[1.25] tracking-[-0.02em] whitespace-nowrap md:text-[64px] ${SAMPLE_FONTS[face.sampleFont]} ${face.dark ? "text-white" : "text-ink"}`}
                  >
                    {face.sample}
                  </p>
                  <div className="flex flex-1 flex-col gap-1 md:gap-1.5">
                    <h3
                      className={`text-base leading-[21px] font-medium md:text-lg md:leading-[23px] ${face.dark ? "text-white" : "text-ink"}`}
                    >
                      {face.name}
                    </h3>
                    <p
                      className={`text-[13px] leading-normal md:text-sm ${face.dark ? "text-[#b9c8dc]" : "text-muted"}`}
                    >
                      {face.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
