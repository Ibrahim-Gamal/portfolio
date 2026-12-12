import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { notoSans } from "@/components/case-study/system/fonts";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// System map (Figma 157:22 desktop, 197:916 mobile): five layers, from one
// token to a full page. The molecule, organism and page are screenshots
// (img / … nodes); the token dot and the button are drawn in code.
// Per-project values (not site tokens): the #f6f7f9 stage grey, 20px card
// radius. Five columns from 1280px (three on tablets, where five would be narrower than the 150px phone), stage 220px high; mobile: one column, stage
// 180px high, with the image centred in it (as Figma). The Page stage crops
// the phone at its bottom edge on purpose (the phone "peeks").
// Motion: one Reveal per card, 120ms apart.

const N = "/images/work/nagwa/";

const LAYERS = [
  { tag: "Token", title: "Pink 500", text: "The Classes brand colour, stored once as a variable." },
  { tag: "Atom", title: "Button", text: "Takes the token for its fill. Five sizes, primary or outline." },
  { tag: "Molecule", title: "Message", text: "Avatar, name, bubble and time, combined into one chat message." },
  { tag: "Organism", title: "Class card", text: "Buttons, tags, avatar and text in one card for every class." },
  { tag: "Page", title: "Classes home", text: "The same pieces placed on a real screen students use." },
] as const;

function Stage({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="flex flex-col items-center gap-[14px]">
          <span aria-hidden className="block size-24 rounded-full bg-(--cs-pink)" />
          <span className="font-mono text-[13px] text-muted">#E51D74 · primary</span>
        </div>
      );
    case 1:
      return (
        <span
          aria-hidden
          className={`rounded-full bg-(--cs-pink) px-4 py-2.5 text-sm leading-5 font-semibold text-white ${notoSans.className}`}
        >
          Enroll for Free
        </span>
      );
    case 2:
      return (
        <Image
          src={N + "molecule.webp"}
          width={316}
          height={144}
          sizes="158px"
          alt="A chat message: avatar, name with a verified mark, the text “See you at 4pm!” and the time"
          className="h-[72px] w-[158px]"
        />
      );
    case 3:
      return (
        <Image
          src={N + "organism.webp"}
          width={366}
          height={316}
          sizes="183px"
          alt="A class card with the tutor, rating, schedule, remaining seats and two buttons"
          className="h-[158px] w-[183px]"
        />
      );
    default:
      return (
        <div className="relative h-[196px] w-[150px] translate-y-1 self-start md:translate-y-6">
          <div className="absolute inset-x-0 top-0 h-[240px] overflow-hidden rounded-[17px] shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
            <Image
              src={N + "nagwa-app-home.webp"}
              width={1125}
              height={2436}
              sizes="150px"
              alt="The Nagwa Classes home screen on a phone"
              className="h-auto w-full"
            />
          </div>
          <span aria-hidden className="absolute top-[5px] left-[55px] h-[11.9px] w-[40.8px] rounded-[10.5px] bg-[#040404]" />
          <Image
            aria-hidden
            alt=""
            src={N + "phone-camera.svg"}
            width={5}
            height={5}
            className="absolute top-[8.74px] left-[87.6px] size-[4.42px]"
          />
        </div>
      );
  }
}

export function SystemMap() {
  return (
    <section
      aria-labelledby="map-title"
      className="bg-surface px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10 md:gap-14">
        <Reveal>
          <SectionHead
            id="map-title"
            label="System map"
            statement="From one token to a full page."
            intro="The library is built in layers. Each layer is made only from the one before it, so a change at the bottom reaches every screen at the top."
          />
        </Reveal>
        <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3 xl:grid-cols-5">
          {LAYERS.map(({ tag, title, text }, i) => (
            <li key={tag} className="flex">
              <Reveal
                delay={i * 120}
                className="flex w-full flex-col overflow-hidden rounded-[20px] border border-line bg-surface"
              >
                <div className="flex h-[180px] items-center justify-center overflow-hidden bg-[#f6f7f9] md:h-[220px]">
                  <Stage i={i} />
                </div>
                <div className="flex flex-col items-start gap-2 px-[18px] pt-4 pb-5">
                  <span className="rounded-full bg-(--cs-pink) px-2.5 py-1 font-mono text-[11px] leading-[normal] text-white">
                    {tag}
                  </span>
                  <h3 className="font-display text-[17px] leading-[1.55] font-semibold text-ink">
                    {title}
                  </h3>
                  <p className="text-[13px] leading-[1.4] text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
