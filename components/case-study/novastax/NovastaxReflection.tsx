import { Reveal } from "@/components/Reveal";
import { T, WRAP } from "./ui";

// Reflection (Figma 259:971 desktop, 327:1057 mobile): navy, a header and
// three lesson cards (one row on desktop, stacked on mobile).
const LESSONS = [
  ["Research earns a voice.", "The Snap pitch worked because it came with evidence, not opinion."],
  ["Design for the rule book.", "Store rules are design constraints. Knowing them early saved rework."],
  ["Hand off a system, not screens.", "I left the code to the developers and gave them a complete, consistent system to build from."],
];

export function NovastaxReflection() {
  return (
    <section aria-labelledby="nx-reflection" className="bg-(--nx-navy-900) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-gold)`}>Reflection</p>
          <h2 id="nx-reflection" className={`${T.title} max-w-[820px] text-[30px] leading-[1.1] text-white md:text-5xl`}>
            The hardest part wasn&apos;t a screen.
          </h2>
          <p className={`${T.text} max-w-[820px] text-base leading-[1.55] text-white/[0.78] md:text-lg`}>
            The business model changed more than once. Plans, limits and even
            what the product was for kept moving. What saved the work was a
            design system and flows built to bend, so each change was an
            update, not a restart.
          </p>
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:flex lg:flex-row max-lg:sm:[&>:last-child:nth-child(odd)]:col-span-2">
          {LESSONS.map(([title, text], i) => (
            <li key={title} className="flex-1">
              <Reveal delay={i * 120} className="flex h-full flex-col gap-2.5 rounded-[20px] bg-(--nx-navy-800) px-5 py-6 md:p-7">
                <h3 className={`${T.title} text-[22px] leading-[1.2] text-white md:text-2xl`}>{title}</h3>
                <p className={`${T.text} text-[15px] leading-normal text-white/75`}>{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
