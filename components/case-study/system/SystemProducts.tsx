import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// In the products (Figma 131:1041 desktop, 197:2013 mobile): five app
// screens, one student's journey. Desktop: one row with chevrons between the
// steps. Mobile: a horizontal carousel with scroll-snap (the page itself
// never scrolls sideways); the scroller is a focusable region so the
// keyboard can scroll it.
// Per-project values (not site tokens): the 193 x 418 phone frame.
// Motion: one Reveal per step, 120ms apart.

const N = "/images/work/nagwa/";

const STEPS = [
  { n: "01", title: "My Classes", text: "Upcoming sessions and my classes.", src: "nagwa-home.webp", alt: "The Nagwa Classes home screen with upcoming sessions and my classes" },
  { n: "02", title: "Choose a class", text: "Compare tutors, times and offers.", src: "nagwa-choose-a-class.webp", alt: "A list of classes to choose from, with tutors, times and offers" },
  { n: "03", title: "Enroll", text: "Confirmed in one step.", src: "nagwa-enroll.webp", alt: "The enrol screen, ready to confirm in one step" },
  { n: "04", title: "Practice", text: "Questions with hints and explanations.", src: "nagwa-practice.webp", alt: "A practice question with hints and an explanation", notch: true },
  { n: "05", title: "Ask the tutor", text: "Chat, replies and polls in the same app.", src: "nagwa-ask-the-tutor.webp", alt: "A chat with the tutor, with replies and a poll" },
];

export function SystemProducts() {
  return (
    <section
      aria-labelledby="products-title"
      className="px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 md:gap-14">
        <Reveal>
          <SectionHead
            id="products-title"
            label="In the product"
            statement="One student’s journey, built from the system."
            intro="Follow a student through the Nagwa Classes app, from the home screen to chatting with a tutor. Every step uses the same top bar, cards, buttons and navigation from the library."
          />
        </Reveal>

        <div className="flex flex-col gap-5">
          <p className="flex items-center gap-1.5 font-mono text-sm leading-[normal] text-muted md:hidden">
            Swipe to follow the journey
            <ArrowRight size={14} strokeWidth={1.5} absoluteStrokeWidth aria-hidden />
          </p>
          <ol
            tabIndex={0}
            aria-label="The student journey, five screens"
            className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x scroll-px-5 px-5 pb-1 md:mx-0 md:snap-none md:gap-0 md:overflow-visible md:touch-auto md:px-0 md:pb-0"
          >
            {STEPS.map(({ n, title, text, src, alt, notch }, i) => (
              <li key={n} className="flex shrink-0 snap-start md:contents">
                <Reveal
                  delay={i * 120}
                  className="flex w-[220px] flex-col gap-4 md:w-[193px]"
                >
                  <div className="relative h-[418px] w-[193px] overflow-hidden rounded-[22px] border border-line bg-surface">
                    <Image
                      src={N + src}
                      width={600}
                      height={1300}
                      sizes="193px"
                      alt={alt}
                      className="size-full object-cover object-top"
                    />
                    {notch ? (
                      <>
                        <span aria-hidden className="absolute top-[7px] left-[70px] h-[15.2px] w-[52.2px] rounded-[13px] bg-[#040404]" />
                        <Image aria-hidden alt="" src={N + "phone-camera.svg"} width={6} height={6} className="absolute top-[12px] left-[108px] size-[5.6px]" />
                      </>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-xs leading-[normal] text-muted">{n}</p>
                    <h3 className="font-display text-base leading-[21px] font-semibold text-ink">{title}</h3>
                    <p className="text-sm leading-5 text-muted">{text}</p>
                  </div>
                </Reveal>
                {i < STEPS.length - 1 ? (
                  <ChevronRight
                    aria-hidden
                    size={18}
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    className="mx-[10px] mt-[200px] hidden shrink-0 text-muted md:block"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
