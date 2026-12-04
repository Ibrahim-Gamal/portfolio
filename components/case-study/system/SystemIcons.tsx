import { Reveal } from "@/components/Reveal";
import { FaIcon } from "@/components/case-study/system/FaIcon";
import { SectionHead } from "@/components/case-study/system/SectionHead";
import { FA_DUOTONE_ORDER, FA_REGULAR_ORDER } from "@/lib/fa-icons";

// Icons (Figma 119:434 desktop, 197:535 mobile). Nagwa uses Font Awesome 7 Pro,
// so the case study shows the real glyphs: they were exported from Figma as
// outlined SVG paths (lib/fa-icons.ts) and are drawn live here (FaIcon.tsx).
// The rest of the site uses Lucide; this page is the exception on purpose.
// Everything is live: titles, labels, the Scale and Padding rows, the grids.
// The three style cards sit side by side from 1024px, stacked below. Each grid
// fills the card's inner width (6 equal columns, up to 304px), so the margins
// are the same on both sides (Figma: 29px, cells 48.66px on mobile).

const CARD =
  "flex flex-col gap-3.5 rounded-3xl border border-line bg-surface p-7";

// The icon in the Scale and Padding rows is "screen-users", cropped to the
// glyph itself (27.5 x 22 inside the 50 x 50 box).
const GLYPH = "11.25 13.75 27.5 22";

// Scale row: label, icon width and height in px (Figma 119:875 desktop,
// 199:127 mobile). The last flag marks the steps the mobile design leaves out
// (2.5x, 4x, 5x): they show from 1024px.
const SCALE = [
  [".75x", 15, 12, false],
  ["1x", 20, 16, false],
  ["1.25x", 25, 20, false],
  ["1.5x", 30, 24, false],
  ["2x", 40, 32, false],
  ["2.5x", 50, 40, true],
  ["3x", 60, 48, false],
  ["4x", 80, 64, true],
  ["5x", 100, 80, true],
] as const;

// Padding row: label, box width, box height, glyph width (Figma, 119:940).
const PADDING = [
  ["None", 40, 32, 40],
  ["Fixed Width", 40, 32, 40],
  ["Square", 40, 40, 40],
  ["Roomy", 48, 48, 40],
] as const;

const STYLES = [
  {
    name: "Regular",
    text: "Outlined, for most of the interface.",
    variant: "regular",
    names: FA_REGULAR_ORDER,
    alt: "24 outlined icons: classroom, graduation cap, book, calendar, clock, user, chat, bell, video, microphone, PDF file, pen, search, star, heart, gear, trophy, lightbulb, check, info, warning and wallet",
  },
  {
    name: "Solid",
    text: "Filled, for active and selected states.",
    variant: "solid",
    names: FA_REGULAR_ORDER,
    alt: "The same 24 icons, filled in",
  },
  {
    name: "Duotone",
    text: "Two tones, for empty states and highlights.",
    variant: "duotone",
    names: FA_DUOTONE_ORDER,
    alt: "24 two-tone pink icons, with a bookmark and an award instead of the gear and wallet",
  },
] as const;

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

        {/* Scale and Padding (Figma 119:439 desktop, 199:127 mobile). Mobile:
            28px padding, pink glyphs, smaller labels, the rows spread over
            the full width, six scale steps. Desktop: dark glyphs, fixed
            gaps, nine steps (the last three show from 1024px). Both fit the
            card, so nothing scrolls. */}
        <Reveal className="rounded-3xl border border-line bg-surface p-7 md:p-8">
          <div className="flex flex-col gap-6 md:gap-[18px]">
            <h3 className="font-mono text-[11px] text-muted md:text-[13px]">
              Scale
            </h3>
            <div
              role="group"
              aria-label="Icon scale from .75x to 5x"
              className="flex w-full items-end justify-between lg:justify-start lg:gap-7"
            >
              {SCALE.map(([label, w, h, extra]) => (
                <div
                  key={label}
                  className={`flex-col items-center gap-1.5 md:gap-2.5 ${extra ? "hidden lg:flex" : "flex"}`}
                >
                  <FaIcon
                    name="screen-users"
                    variant="solid"
                    viewBox={GLYPH}
                    className="text-(--cs-pink) md:text-ink"
                    style={{ width: w, height: h }}
                  />
                  <span className="font-mono text-[10px] leading-[normal] text-muted md:text-[13px] md:leading-[15px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <h3 className="font-mono text-[13px] text-muted">Padding</h3>
            <div className="flex w-full items-end justify-between md:justify-start md:gap-7">
              {PADDING.map(([label, w, h, glyph]) => (
                <div key={label} className="flex flex-col items-center gap-2.5">
                  <div
                    className="flex items-center justify-center border border-dashed border-[#b9c8dc]"
                    style={{ width: w, height: h }}
                  >
                    <FaIcon
                      name="screen-users"
                      variant="solid"
                      viewBox={GLYPH}
                      className="text-(--cs-pink) md:text-ink"
                      style={{ width: glyph, height: glyph * 0.8 }}
                    />
                  </div>
                  <span className="font-mono text-[11.5px] leading-[normal] text-muted md:text-[13px] md:leading-[15px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {STYLES.map(({ name, text, variant, names, alt }, i) => (
            <li key={name} className="flex">
              <Reveal delay={i * 120} className={`${CARD} w-full gap-6`}>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-mono text-[13px] text-muted">{name}</h3>
                  <p className="text-sm leading-[normal] text-muted">{text}</p>
                </div>
                <div
                  role="img"
                  aria-label={alt}
                  className={`grid w-full max-w-[304px] grid-cols-6 ${
                    variant === "duotone" ? "text-(--cs-pink)" : "text-ink"
                  }`}
                >
                  {names.map((n) => (
                    <FaIcon
                      key={n}
                      name={n}
                      variant={variant}
                      className="aspect-square w-full"
                    />
                  ))}
                </div>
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
