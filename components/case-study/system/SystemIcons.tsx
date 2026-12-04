import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Icons (Figma 119:434 desktop, 197:535 mobile). The glyphs are Font Awesome 7
// Pro, which can't be drawn in code here (licensed font, and the site only
// uses Lucide), so the glyph grids are exported from Figma as images. The
// titles, descriptions and labels stay as live text.

const N = "/images/work/nagwa/";
const CARD =
  "flex flex-col gap-3.5 rounded-3xl border border-line bg-surface p-5 md:p-7";

const STYLES = [
  {
    name: "Regular",
    text: "Outlined, for most of the interface.",
    src: "icons-regular.png",
    alt: "24 outlined icons: classroom, graduation cap, book, calendar, clock, user, chat, bell, video, microphone, PDF file, pen, search, star, heart, gear, trophy, lightbulb, check, info, warning and wallet",
  },
  {
    name: "Solid",
    text: "Filled, for active and selected states.",
    src: "icons-solid.png",
    alt: "The same 24 icons, filled in",
  },
  {
    name: "Duotone",
    text: "Two tones, for empty states and highlights.",
    src: "icons-duotone.png",
    alt: "24 two-tone pink icons, with a bookmark and an award instead of the gear and wallet",
  },
];

export function SystemIcons() {
  return (
    <section
      aria-labelledby="icons-title"
      className="px-5 pt-12 pb-16 md:px-10 md:pb-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
        <Reveal>
          <SectionHead
            id="icons-title"
            label="Icons"
            statement="Font Awesome 7, as one component."
            intro="One icon component holds the whole Font Awesome 7 set used across the products, so swapping an icon is a property change, not a new layer."
          />
        </Reveal>

        <Reveal className="rounded-3xl border border-line bg-surface p-5 md:p-8">
          <div className="flex flex-col gap-[18px]">
            <h3 className="font-mono text-[13px] text-muted">Scale</h3>
            {/* the row is wider than a phone: it scrolls sideways there */}
            <div
              tabIndex={0}
              role="group"
              aria-label="Icon scale, scrolls sideways"
              className="-mx-1 overflow-x-auto px-1"
            >
              <Image
                src={N + "icons-scale.png"}
                width={2108}
                height={210}
                sizes="1054px"
                alt="The same icon at nine sizes: .75x, 1x, 1.25x, 1.5x, 2x, 2.5x, 3x, 4x and 5x"
                className="h-auto w-[1054px] max-w-none"
              />
            </div>
            <h3 className="font-mono text-[13px] text-muted">Padding</h3>
            <Image
              src={N + "icons-padding.png"}
              width={580}
              height={146}
              sizes="290px"
              alt="The icon with four padding modes: None, Fixed Width, Square and Roomy"
              className="h-auto w-[290px]"
            />
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STYLES.map(({ name, text, src, alt }, i) => (
            <li key={name} className="flex">
              <Reveal delay={i * 120} className={`${CARD} w-full gap-6`}>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-mono text-[13px] text-muted">{name}</h3>
                  <p className="text-sm leading-[normal] text-muted">{text}</p>
                </div>
                <Image
                  src={N + src}
                  width={608}
                  height={400}
                  sizes="304px"
                  alt={alt}
                  className="h-auto w-[304px] max-w-full"
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[13px] text-muted">
          One component, 60 variants: 4 padding modes × the scale steps. The
          icon itself is swapped with a property.
        </p>
      </div>
    </section>
  );
}
