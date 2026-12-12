import { X } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { LogoFrame, LogoLoader } from "./LogoLoader";
import { LOGO_FRAMES } from "./logoFrames";
import { T, WRAP } from "./ui";

// Identity (Figma 258:34 desktop, 327:714 mobile), on navy: three type cards,
// the palette, the design system, and the logo loader.
const PALETTE = [
  ["Navy 900", "#182D50"],
  ["Navy 700", "#2B4677"],
  ["Gold 500", "#E8B84F"],
  ["Gold 100", "#FCF0D6"],
  ["Cream 100", "#F5F2EB"],
  ["Blue 500", "#6E87B1"],
  ["Green 600", "#2EA064"],
  ["Red 600", "#D64545"],
];

const CARD = "flex flex-col gap-4 rounded-3xl bg-(--nx-navy-800) px-5 py-6 md:flex-1 md:px-6 md:py-9";
const LABEL = "font-mono text-xs leading-[normal] text-(--nx-gold)";

export function NovastaxIdentity() {
  return (
    <section aria-labelledby="nx-identity" className="bg-(--nx-navy-900) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-gold)`}>Identity</p>
          <h2 id="nx-identity" className={`${T.title} text-[30px] leading-[1.1] text-white md:max-w-[820px] md:text-5xl`}>
            A brand that feels like a good book.
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-white/78 md:max-w-[820px] md:text-lg`}>
            I chose every typeface. The serif from the logo became the voice of
            every title, and I picked the Arabic pair to carry the same
            character: Thmanyah for titles, Alexandria for text.
          </p>
        </Reveal>

        {/* Type specimens */}
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:flex lg:flex-row max-lg:sm:[&>:last-child:nth-child(odd)]:col-span-2">
          <Reveal className="lg:flex lg:flex-1">
            <div className={`${CARD} w-full`}>
              <p className={LABEL}>Titles · English</p>
              <p aria-hidden="true" className={`${T.title} text-[80px] leading-none text-white md:text-[120px]`}>Aa</p>
              <p className={`${T.title} text-[22px] leading-[normal] text-white md:text-[28px]`}>Gloock</p>
              <p className={`${T.text} text-[15px] leading-[normal] text-white/70 md:max-w-[276px]`}>The typeface from the logo, used for every title.</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:flex lg:flex-1">
            <div className={`${CARD} w-full`}>
              <p className={LABEL}>Titles · Arabic</p>
              <p aria-hidden="true" lang="ar" className={`${T.arTitle} h-20 pt-2 text-[64px] leading-none font-bold text-white md:h-[120px] md:pt-5 md:text-[82px] md:leading-[1.2]`}>أب</p>
              <p className={`${T.title} text-[22px] leading-[normal] text-white md:text-[28px]`}>Thmanyah Serif</p>
              <p className={`${T.text} text-[15px] leading-[normal] text-white/70 md:max-w-[270px]`}>A serif that matches Gloock&apos;s character in Arabic.</p>
            </div>
          </Reveal>
          <Reveal delay={240} className="lg:flex lg:flex-1">
            <div className={`${CARD} w-full`}>
              <p className={LABEL}>Text</p>
              <p aria-hidden="true" className={`${T.text} flex h-auto items-center gap-4 text-[56px] leading-none font-semibold text-white md:h-[120px] md:text-[72px]`}>
                <span>Aa</span>
                <span lang="ar" dir="rtl" className={`${T.ar} font-semibold`}>أب</span>
              </p>
              <p className={`${T.title} text-[22px] leading-[normal] text-white md:text-2xl`}>Hanken Grotesk · Alexandria</p>
              <p className={`${T.text} text-[15px] leading-[normal] text-white/70`}>Clear, friendly text faces for long explanations.</p>
            </div>
          </Reveal>
        </div>

        {/* Palette: 8 swatches in a row, 4 × 2 on mobile */}
        <ul className="grid grid-cols-4 gap-2.5 md:grid-cols-8 md:gap-3">
          {PALETTE.map(([name, hex], i) => (
            <Reveal key={name} delay={(i % 8) * 60}>
              <li className="overflow-hidden rounded-[10px] border border-white/12 md:rounded-2xl">
                <div className="h-14 md:h-[88px]" style={{ background: hex }} />
                <div className="flex flex-col gap-0.5 bg-(--nx-navy-800) p-2.5 md:px-3.5 md:py-3">
                  <span className={`${T.text} text-xs leading-[normal] font-semibold whitespace-nowrap text-white md:text-[13px]`}>{name}</span>
                  <span className="font-mono text-[10px] leading-[normal] text-white/60 md:text-[11px]">{hex}</span>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Design system */}
        <div className="flex flex-col gap-3 tab:flex-row tab:gap-4">
          <Reveal className="tab:w-1/2 tab:shrink-0 lg:w-[552px]">
            <Image
              src="/images/work/novastax/ds-cover.webp"
              width={1656}
              height={933}
              alt="Cover of the NovaStax Design System, version 1.0: “Foundations, components and patterns for app, iPad and web.”"
              sizes="(min-width: 1120px) 552px, (min-width: 768px) 50vw, 100vw"
              quality={90}
              className="h-auto w-full rounded-[12.7px] md:rounded-[20px]"
            />
          </Reveal>
          <Reveal delay={120} className="tab:flex tab:flex-1">
            <div className="flex w-full flex-col justify-center gap-4 rounded-3xl bg-(--nx-navy-800) px-5 py-6 md:p-9">
              <p className={LABEL}>Design system</p>
              <h3 className={`${T.title} text-[22px] leading-[1.15] text-white md:max-w-[440px] md:text-[32px]`}>
                One system for app, iPad and web.
              </h3>
              <p className={`${T.text} text-base leading-[1.55] text-white/75 md:max-w-[440px]`}>
                Foundations, web components, mobile components and icons, all
                owned by me and updated as the product changed.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Logo loader */}
        <Reveal>
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-(--nx-navy-800) p-5 md:p-10 lg:min-h-[400px] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:pr-[100px]">
            <div className="flex w-full flex-col gap-4 lg:w-auto lg:flex-1 lg:items-start">
              <p className={LABEL}>Logo loader</p>
              <h3 className={`${T.title} text-[22px] leading-[normal] text-white md:max-w-[560px] md:text-[28px]`}>
                While a book opens, the logo looks for it on the shelf.
              </h3>
              <p className={`${T.text} text-[15px] leading-[normal] text-white/70 md:max-w-[560px]`}>
                Seven keyframes, smart-animated in a loop. The tilted book
                straightens, each book lifts in turn, and the sparkle follows.
              </p>
              <ol aria-label="The seven keyframes" className="flex w-full flex-wrap justify-center gap-1.5 md:mt-8 md:justify-start md:gap-3.5">
                {LOGO_FRAMES.map((frame, i) => (
                  <li
                    key={i}
                    className="@container relative aspect-[88/124] w-[72px] rounded-[11.5px] bg-[#faf9f5] md:w-[88px] md:rounded-[14px]"
                  >
                    <div className="absolute top-[15.9cqw] left-[15cqw] aspect-[56/64] w-[70cqw]">
                      <LogoFrame frame={frame} />
                    </div>
                    <span className="absolute inset-x-0 top-[109cqw] text-center font-mono text-[13.6cqw] leading-normal text-(--nx-grey)">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* The phone showing the loader */}
            <div
              role="img"
              aria-label="A phone showing the loading screen: the animated logo above the words “Opening your book”"
              className="@container relative w-[130px] shrink-0 lg:w-[150px]"
            >
              <div
                className="relative aspect-[150/324.6] overflow-hidden border-[2cqw] border-(--nx-navy-900) bg-white"
                style={{ borderRadius: "12cqw", filter: "drop-shadow(0 13cqw 13cqw #00000040)" }}
                aria-hidden="true"
              >
                <div className="absolute top-[44.8%] left-[11.5cqw] w-[76.9cqw]">
                  <LogoLoader className="mx-auto w-[14.4cqw] -translate-y-[1.2cqw]" />
                  <p className={`${T.text} mt-[2.4cqw] text-center text-[3.6cqw] leading-[5.1cqw] whitespace-nowrap text-(--nx-grey)`}>
                    Opening your book …
                  </p>
                </div>
                <span className="absolute top-[4.1cqw] right-[4.4cqw] flex size-[10.3cqw] items-center justify-center rounded-full border border-(--nx-line) bg-white shadow-sm">
                  <X size={7} strokeWidth={1.5} absoluteStrokeWidth className="text-(--nx-navy-900)" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
