import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Anatomy (Figma 125:190 desktop, 197:976 mobile): one class card and the
// tokens it is made of. The card is an image exported from Figma (it is a
// live component there); the callouts are real text and the leader lines an
// SVG, positioned in the stage's own 1120 x 600 coordinates.
// Desktop (lg and up): callouts around the card. Below that: the card, then
// the same callouts as a list.
// Per-project values (not site tokens): callout radius 10, dashed line colour
// is the project blue (--cs-blue).
// Motion: one Reveal on the stage.

const N = "/images/work/nagwa/";

type Callout = {
  title: string;
  spec: string;
  x: number;
  y: number;
  w: number;
  // leader line: from the callout edge to a dot on the card
  from: [number, number];
  dot: [number, number];
};

const CALLOUTS: Callout[] = [
  { title: "Avatar", spec: "avatar · radius-full", x: 40, y: 81, w: 168, from: [208, 110], dot: [334.2, 143] },
  { title: "Tutor name", spec: "Text Base · Noto Sans 16", x: 40, y: 171, w: 196, from: [236, 200], dot: [406.7, 160.4] },
  { title: "Rating tag", spec: "tag · radius-full · White", x: 40, y: 271, w: 203, from: [264, 300], dot: [340, 230] },
  { title: "Details", spec: "Text M · 14 / 20 · Spacing-12", x: 40, y: 401, w: 230, from: [270, 430], dot: [334.2, 360.5] },
  { title: "Price", spec: "Text Base · Semibold", x: 912, y: 81, w: 168, from: [912, 110], dot: [804, 140.1] },
  { title: "Header surface", spec: "Grey-100 · radius-md 12", x: 891, y: 171, w: 189, from: [891, 200], dot: [802.55, 186.5] },
  { title: "Card", spec: "White · radius-lg 16 · Spacing-16", x: 822, y: 301, w: 258, from: [822, 331.5], dot: [808.35, 331.5] },
  { title: "Buttons", spec: "button · outline + primary", x: 843, y: 441, w: 210, from: [843, 470], dot: [596.65, 464.9] },
];

const CARD_ALT =
  "A Nagwa class card: tutor Anna Jack with her photo, EGP 200 monthly, a rating tag and an experience tag, three lines of session details, and Details and Enroll for Free buttons";

export function SystemAnatomy() {
  return (
    <section
      aria-labelledby="anatomy-title"
      className="px-5 py-14 md:px-10 md:py-[72px]"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
        <Reveal>
          <SectionHead
            id="anatomy-title"
            label="Anatomy"
            statement="Inside one component."
            intro="The class card is built only from tokens and smaller components. Nothing in it is a one-off value."
          />
        </Reveal>

        {/* desktop stage */}
        <Reveal className="@container hidden lg:block">
          <div
            className="relative aspect-[1120/600] w-full overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(circle,rgb(14_26_43/0.2)_1px,transparent_1.5px)] [background-position:15px_15px] [background-size:24px_24px]"
          >
            <Image
              src={N + "anatomy-card.webp"}
              width={1155}
              height={1019}
              sizes="578px"
              alt={CARD_ALT}
              className="absolute h-auto"
              style={{ left: `${(271 / 1120) * 100}%`, top: `${(59 / 600) * 100}%`, width: `${(577.5 / 1120) * 100}%` }}
            />
            <svg
              aria-hidden
              viewBox="0 0 1120 600"
              className="pointer-events-none absolute inset-0 size-full"
            >
              {CALLOUTS.map(({ title, from, dot }) => (
                <g key={title}>
                  <line
                    x1={from[0]}
                    y1={from[1]}
                    x2={dot[0]}
                    y2={dot[1]}
                    stroke="var(--cs-blue)"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  <circle cx={dot[0]} cy={dot[1]} r="2.5" fill="var(--cs-blue)" />
                </g>
              ))}
            </svg>
            {CALLOUTS.map(({ title, spec, x, y, w }) => (
              <div
                key={title}
                className="absolute flex flex-col justify-center rounded-[10px] border border-line bg-surface"
                style={{
                  left: `${(x / 1120) * 100}%`,
                  top: `${(y / 600) * 100}%`,
                  width: `${(w / 1120) * 100}%`,
                  height: `${(58 / 600) * 100}%`,
                  padding: "0 1.34cqw",
                  gap: "0.3cqw",
                }}
              >
                <p className="font-medium text-ink" style={{ fontSize: "1.25cqw", lineHeight: 1.2 }}>
                  {title}
                </p>
                <p className="font-mono whitespace-nowrap text-(--cs-blue)" style={{ fontSize: "1.03cqw", lineHeight: 1.2 }}>
                  {spec}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* below lg: the card, then the callouts as a list */}
        <div className="flex flex-col gap-8 lg:hidden">
          <Reveal className="mx-auto w-full max-w-[320px]">
            <Image
              src={N + "anatomy-card.webp"}
              width={1155}
              height={1019}
              sizes="320px"
              alt={CARD_ALT}
              className="h-auto w-full"
            />
          </Reveal>
          <ul className="flex flex-col">
            {CALLOUTS.map(({ title, spec }, i) => (
              <li
                key={title}
                className={`flex flex-col gap-1.5 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <p className="text-base leading-[normal] font-medium text-ink">{title}</p>
                <p className="font-mono text-[13px] leading-[normal] text-(--cs-blue)">{spec}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
