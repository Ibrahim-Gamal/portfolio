import { Reveal } from "@/components/Reveal";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// The brief (Figma 254:34 desktop, 327:488 mobile): text left, one phone
// right. On mobile: text, then the phone centred 40px below.
const DETAILS = [
  ["Seek bar", "Jump back a few seconds to hear one word again, instead of replaying the whole segment."],
  ["Playback speed", "Slow down a hard part, or speed through what you already know."],
  ["Page tag", "Always shows which page you're on. Tap it to jump to any page."],
];

export function NovastaxBrief() {
  return (
    <section aria-labelledby="nx-brief" className="bg-(--nx-cream) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col items-center gap-10 tab:flex-row tab:justify-between tab:gap-12`}>
        <Reveal className="flex w-full flex-col gap-7 tab:w-auto tab:min-w-0 tab:flex-1 xl:w-[680px] xl:flex-none">
          <div className="flex flex-col gap-4">
            <p className={`${T.eyebrow} text-(--nx-grey)`}>Where it started</p>
            <h2
              id="nx-brief"
              className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:text-5xl lg:w-[520px]`}
            >
              Tap a part of the page.{" "}
              <span className="md:block">Hear it explained.</span>
            </h2>
            <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:text-lg lg:w-[520px]`}>
              The brief was clear: school books split into segments. Tap a
              segment, and AI explains it out loud. The first idea covered the
              explanation inside the book. I shaped the reading experience
              around it.
            </p>
          </div>
          <div className="rounded-2xl bg-(--nx-gold-100) px-5 py-[18px]">
            <h3 className={`${T.text} mb-2 text-base leading-normal font-semibold text-(--nx-navy-900)`}>
              Three details I added to the book view
            </h3>
            <ul className="flex flex-col gap-2">
              {DETAILS.map(([name, body]) => (
                <li key={name} className={`${T.text} text-[15px] leading-normal text-(--nx-grey)`}>
                  <strong className="font-semibold text-(--nx-navy-900)">{name}</strong>
                  {" · "}
                  {body}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120} className="w-full max-w-[260px] min-w-0 md:max-w-[300px] tab:w-[300px] tab:shrink-0">
          <Phone
            src="/images/work/novastax/pdf-viewer-playing.webp"
            width={1170}
            height={2532}
            alt="A school book page on the NovaStax app, with the explanation playing and the seek bar, speed and page tag below it"
            sizes="(min-width: 768px) 300px, 260px"
            className="w-full"
            border={1.667}
          />
        </Reveal>
      </div>
    </section>
  );
}
