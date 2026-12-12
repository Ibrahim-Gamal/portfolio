import { Reveal } from "@/components/Reveal";
import { Browser } from "./Browser";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// Every screen (Figma 258:102 desktop, 327:895 mobile): the same Snap screen
// on web, iPad and phone, all about the same height, with a label under each.
// Mobile: the web screen on top, then iPad and phone side by side.
// The labels are sentence case (the site has no all-caps text); Figma draws
// them as WEB / IPAD / PHONE.
const LABEL = `${T.text} text-[13px] leading-normal font-semibold tracking-[0.02em] text-(--nx-grey)`;

export function NovastaxEveryScreen() {
  return (
    <section aria-labelledby="nx-every" className="bg-(--nx-cream) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-grey)`}>One product, every screen</p>
          <h2 id="nx-every" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:text-5xl`}>
            The same Snap on phone, tablet and web.
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:max-w-[820px] md:text-lg`}>
            Students switch devices all day. I designed every flow for iPhone
            and Android, iPad, desktop web and mobile web, so nothing feels
            like a lesser version.
          </p>
        </Reveal>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:gap-[46px]">
          <Reveal className="flex flex-col items-center gap-3 md:flex-[579] md:gap-7">
            <Browser
              src="/images/work/novastax/screen-web.webp"
              width={1800}
              height={1074}
              alt="The Snap screen on the NovaStax website: “Snap it or type it. Get it explained.”"
              sizes="(min-width: 1120px) 580px, (min-width: 768px) 52vw, 100vw"
              className="w-full"
            />
            <span className={LABEL}>Web</span>
          </Reveal>
          <div className="flex items-end gap-5 md:contents">
            <Reveal delay={120} className="flex flex-[204] flex-col items-center gap-3 md:flex-[277.5] md:gap-7">
              <Phone
                src="/images/work/novastax/screen-ipad.webp"
                width={2048}
                height={2732}
                alt="The Snap camera screen on an iPad"
                sizes="(min-width: 1120px) 278px, (min-width: 768px) 25vw, 50vw"
                border={1.515}
                rounded={5.05}
                shadow={[6, 13.3]}
                className="w-full"
                island={false}
                fit
              />
              <span className={LABEL}>iPad</span>
            </Reveal>
            <Reveal delay={240} className="flex flex-[126] flex-col items-center gap-3 md:flex-[171] md:gap-7">
              <Phone
                src="/images/work/novastax/screen-phone.webp"
                width={513}
                height={1110}
                alt="The Snap camera screen on a phone"
                sizes="(min-width: 1120px) 171px, (min-width: 768px) 16vw, 30vw"
                border={1.5}
                rounded={8.2}
                shadow={[10, 22]}
                className="w-full"
              />
              <span className={LABEL}>Phone</span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
