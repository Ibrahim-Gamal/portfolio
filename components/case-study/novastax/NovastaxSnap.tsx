import { Reveal } from "@/components/Reveal";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// Snap, end to end (Figma 256:110319 desktop, 327:608 mobile): six phones,
// one per step. Six across on desktop; two per row on mobile.
const STEPS = [
  { img: "snap-01", title: "Point at the page", text: "The camera opens first. No menus.", alt: "The camera screen, ready to photograph a page" },
  { img: "snap-02", title: "Crop to the question", text: "Adjust the frame around one question.", alt: "The crop screen with a frame around one question" },
  { img: "snap-03", title: "Explaining…", text: "A clear loading state, never a blank screen.", alt: "The chat while the explanation loads" },
  { img: "snap-04", title: "Step by step", text: "The answer, with the reasoning behind it.", alt: "The chat with the explanation written step by step" },
  { img: "snap-05", title: "Listen to it", text: "The same explanation, read out loud.", alt: "The explanation playing out loud" },
  { img: "snap-06", title: "Ask a follow-up", text: "Still stuck? Keep the conversation going.", alt: "A follow-up question in the same chat" },
];

export function NovastaxSnap() {
  return (
    <section aria-labelledby="nx-snap" className="bg-(--nx-cream) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-grey)`}>Snap</p>
          <h2 id="nx-snap" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:max-w-[820px] md:text-5xl`}>
            One photo. A full explanation.{" "}
            <span className="md:block">Then keep asking.</span>
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:max-w-[820px] md:text-lg`}>
            Snap is built around one question: how fast can a stuck student
            get unstuck? Every step removes a decision.
          </p>
        </Reveal>

        <ol className="grid grid-cols-2 justify-items-center gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6 lg:justify-between lg:gap-x-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.img} delay={(i % 6) * 120} className="w-full max-w-[168px]">
              <li className="flex flex-col gap-4">
                <Phone
                  src={`/images/work/novastax/${step.img}.webp`}
                  width={1170}
                  height={2532}
                  alt={step.alt}
                  sizes="(min-width: 768px) 168px, 45vw"
                  border={1.786}
                  rounded={11.9}
                  shadow={[11.9, 23.8]}
                />
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs leading-[normal] text-(--nx-gold)">0{i + 1}</span>
                  <h3 className={`${T.text} text-[15px] leading-[normal] font-semibold text-(--nx-navy-900) md:text-base`}>
                    {step.title}
                  </h3>
                  <p className={`${T.text} text-sm leading-[1.45] text-(--nx-grey)`}>{step.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
