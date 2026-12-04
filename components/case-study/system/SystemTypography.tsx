import { Noto_Naskh_Arabic, Noto_Sans } from "next/font/google";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";
import type { SystemCaseStudy } from "@/lib/nagwa-design-system";

// Only used for the type specimens in this section, so they aren't preloaded
const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  preload: false,
});
// Droid Arabic Naskh (the font Nagwa uses) is not on Google Fonts; Noto Naskh
// Arabic is its closest sibling.
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: "700",
  preload: false,
});

// Typography (Figma 119:263 desktop, 197:360 mobile): the type scale as a
// specimen card. One Reveal on the header and one on the card.
export function SystemTypography({ study }: { study: SystemCaseStudy }) {
  const { statement, intro, scale, arabic } = study.typography;

  return (
    <section
      aria-labelledby="typography-title"
      className="px-5 py-12 md:px-10"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
        <Reveal>
          <SectionHead
            id="typography-title"
            label="Typography"
            statement={statement}
            intro={intro}
          />
        </Reveal>

        <Reveal>
          <ul className="rounded-3xl border border-line bg-surface px-4 py-8 leading-[normal] md:p-8">
            {scale.map(({ name, size, sample, weight, px, mobilePx }, i) => (
              <li
                key={name}
                className={`flex flex-col gap-1 py-3.5 md:flex-row md:items-center md:gap-6 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <p className="font-mono text-[12.5px] text-muted md:w-[120px] md:shrink-0">
                  {name}
                </p>
                <p className="font-mono text-[12.5px] text-muted md:w-20 md:shrink-0">
                  {size}
                </p>
                <p
                  className={`text-ink md:order-none md:min-w-0 md:flex-1 ${px >= 14 ? "order-first" : ""} ${notoSans.className} ${weight === "semibold" ? "font-semibold" : "font-normal"} text-(length:--m) md:text-(length:--d)`}
                  style={
                    {
                      "--m": `${mobilePx}px`,
                      "--d": `${px}px`,
                    } as React.CSSProperties
                  }
                >
                  {sample}
                </p>
              </li>
            ))}
            <li className="flex flex-col gap-1 border-t border-line pt-[18px] pb-3.5 md:flex-row md:items-center md:gap-6">
              <p className="font-mono text-[12.5px] text-muted md:w-[120px] md:shrink-0">
                {arabic.name}
              </p>
              <p className="font-mono text-[12.5px] text-muted md:w-20 md:shrink-0">
                {arabic.font}
              </p>
              <p
                lang="ar"
                dir="rtl"
                className={`order-first text-[26px] font-bold text-ink md:order-none md:min-w-0 md:flex-1 md:text-right ${naskh.className}`}
              >
                {arabic.sample}
              </p>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
