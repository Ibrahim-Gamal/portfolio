import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// On the website (Figma 150:1653 desktop, 197:2086 mobile): five website
// screens. Desktop: two wide cards, then three. Mobile: one column, with
// smaller crops of the same screens (m-web-*).
// Per-project values (not site tokens): the #f6f7f9 grey, card radius 20.
// Motion: one Reveal per card.

const N = "/images/work/nagwa/";

const SCREENS = [
  { key: "my-classes", title: "My classes", wide: true, alt: "The My classes page on the website, with a list of the student’s classes" },
  { key: "messages", title: "Messages", wide: true, alt: "The Messages page on the website, with conversations and an open thread" },
  { key: "tutor-profile", title: "Tutor profile", alt: "A tutor profile page on the website" },
  { key: "session-details", title: "Session details", alt: "A session details page on the website" },
  { key: "subject-page", title: "Subject page", alt: "A subject page on the website" },
];

export function SystemWebsite() {
  return (
    <section
      aria-labelledby="website-title"
      className="bg-[#f6f7f9] px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 md:gap-14">
        <Reveal>
          <SectionHead
            id="website-title"
            label="On the website"
            statement="Same system, a bigger screen."
            intro="The Classes website is built from the same library. The cards, buttons, messages and top bar from the app stretch to the 12-column web grid without new components."
          />
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {SCREENS.map(({ key, title, wide, alt }, i) => (
            <li key={key} className={`flex ${wide ? "md:col-span-3" : "md:col-span-2"}`}>
              <Reveal
                delay={(i % 3) * 120}
                className="flex w-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface"
              >
                <Image
                  src={`${N}m-web-${key}.webp`}
                  width={696}
                  height={520}
                  sizes="348px"
                  alt={alt}
                  className="h-auto w-full md:hidden"
                />
                <Image
                  src={`${N}web-${key}.webp`}
                  width={wide ? 1102 : 722}
                  height={wide ? 844 : 600}
                  sizes={wide ? "552px" : "362px"}
                  alt={alt}
                  className="hidden h-auto w-full md:block"
                />
                <h3 className="border-t border-line px-4 py-[13px] text-sm leading-4 font-medium text-ink md:px-5 md:py-4 md:leading-[18px]">
                  {title}
                </h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
