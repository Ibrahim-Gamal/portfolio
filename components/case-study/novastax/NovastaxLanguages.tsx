import { Reveal } from "@/components/Reveal";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// Two languages (Figma 258:555 desktop, 327:938 mobile): text and three rules
// on the left, the English and Arabic Stax screens on the right. Mobile:
// stacked, with the two phones side by side.
// The rule labels are sentence case (the site has no all-caps text); Figma
// draws them as MIRRORS / STAYS / TYPE.
const RULES = [
  ["Mirrors", "Navigation, back arrows, lists, shelves and text alignment flip to read right-to-left."],
  ["Stays", "The camera button, play, seek bar and page numbers keep their direction, because they aren't language."],
  ["Type", "Thmanyah Serif Display and Alexandria pair with Gloock and Hanken Grotesk, so both languages feel like one brand."],
];

export function NovastaxLanguages() {
  return (
    <section aria-labelledby="nx-lang" className="bg-white py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col items-center gap-10 tab:flex-row tab:gap-10 lg:gap-20`}>
        <Reveal className="flex w-full flex-col gap-10 tab:w-[45%] tab:shrink-0 lg:w-[480px]">
          <div className="flex flex-col gap-4">
            <p className={`${T.eyebrow} text-(--nx-grey)`}>Two languages, two directions</p>
            <h2 id="nx-lang" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:text-5xl`}>
              Not translated. Designed twice.
            </h2>
            <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:text-lg`}>
              Every screen exists in English and Arabic. Arabic isn&apos;t a
              translation layer on top; each screen was checked and adjusted
              in both directions.
            </p>
          </div>
          <dl>
            {RULES.map(([term, text]) => (
              <div key={term} className="flex flex-col gap-1.5 border-t border-(--nx-line) py-5 lg:flex-row lg:gap-6">
                <dt className="font-mono text-[13px] leading-normal text-(--nx-grey) lg:w-[88px] lg:shrink-0">{term}</dt>
                <dd className={`${T.text} text-[15px] leading-normal text-(--nx-grey) md:text-[17px]`}>{text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="flex w-full justify-center gap-5 md:min-w-0 md:flex-1 md:justify-end md:gap-5 lg:gap-10">
          <Reveal delay={120} className="flex max-w-[260px] flex-1 flex-col items-center gap-2.5 md:gap-4">
            <Phone
              src="/images/work/novastax/lang-en.webp"
              width={1170}
              height={2532}
              alt="The Stax screen of the app in English, reading left to right"
              sizes="(min-width: 1120px) 260px, 165px"
              border={1.538}
              rounded={11.92}
              shadow={[7.7, 16.9]}
              className="w-full"
            />
            <span className="text-center font-mono text-[11px] leading-normal whitespace-nowrap text-(--nx-grey) md:text-[13px]">
              English · left to right
            </span>
          </Reveal>
          <Reveal delay={240} className="flex max-w-[260px] flex-1 flex-col items-center gap-2.5 md:gap-4">
            <Phone
              src="/images/work/novastax/lang-ar.webp"
              width={1170}
              height={2532}
              alt="The same Stax screen in Arabic, mirrored to read right to left"
              sizes="(min-width: 1120px) 260px, 165px"
              border={1.538}
              rounded={11.92}
              shadow={[7.7, 16.9]}
              className="w-full"
            />
            <span lang="ar" dir="rtl" className={`${T.ar} text-center text-[11px] leading-normal whitespace-nowrap text-(--nx-grey) md:text-[13px]`}>
              العربية · من اليمين لليسار
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
