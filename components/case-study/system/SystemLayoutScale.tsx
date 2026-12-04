import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Layout, spacing and radius (Figma 119:313 desktop, 197:414 mobile).
// Drawn in code: these cards are small diagrams, not screenshots.
// Per-project values (not site tokens): card radius 24, the pale blue
// #eef6fc swatch fill, the 13 / 11.5 / 11px mono labels.
// Motion: one Reveal per card.

const GRIDS = [
  { name: "Mobile portrait", cols: 4, gap: 6, w: 41, note: "375 wide · 16px margins and gutters · 343 layout" },
  { name: "Mobile landscape (sessions)", cols: 4, gap: 6, w: 71, note: "70px margins · 672 layout · 4:3 session view + chat" },
  { name: "iPad portrait", cols: 12, gap: 4, w: 35, note: "1024 wide · 16px margins and gutters · 960 layout" },
];
const SPACING = [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128, 160];
const RADII = [
  ["2xs", 2],
  ["xs", 4],
  ["sm", 8],
  ["md", 12],
  ["lg", 16],
  ["xl", 24],
  ["2xl", 32],
  ["full", 48],
] as const;
const SHADOWS = [
  { name: "Small grey", shadow: "0 0 12px rgba(0,0,0,0.08)" },
  { name: "Big grey", shadow: "0 0 20px rgba(0,0,0,0.16)" },
  { name: "Engagement", shadow: "0 0 10px rgba(2,107,176,0.3)" },
];

const CARD =
  "flex flex-col gap-3.5 rounded-3xl border border-line bg-surface p-5 md:p-7";
const CARD_LABEL = "font-mono text-[13px] text-muted";

export function SystemLayoutScale() {
  return (
    <section
      aria-labelledby="layout-title"
      className="px-5 py-12 md:px-10"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
        <Reveal>
          <SectionHead
            id="layout-title"
            label="Layout, spacing and radius"
            statement="An 8pt grid for everything."
            intro="Every space, size and radius is a step on an 8pt scale. Layouts use centred column grids: 4 columns on phones, 12 on iPad and desktop, with 16px gutters."
          />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          <Reveal className={`${CARD}`}>
            <h3 className={CARD_LABEL}>Grids</h3>
            {GRIDS.map(({ name, cols, gap, w, note }) => (
              <div key={name} className="flex flex-col gap-1.5">
                <p className="text-sm leading-[normal] font-medium text-ink">
                  {name}
                </p>
                <div aria-hidden className="flex" style={{ gap }}>
                  {Array.from({ length: cols }, (_, i) => (
                    <div
                      key={i}
                      className="h-7 rounded bg-(--cs-pink)/18"
                      style={{ width: w, maxWidth: `calc((100% - ${(cols - 1) * gap}px) / ${cols})`, flex: "0 1 auto" }}
                    />
                  ))}
                </div>
                <p className="font-mono text-[11.5px] leading-[normal] text-muted">
                  {note}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal className={`${CARD} gap-3`}>
            <h3 className={CARD_LABEL}>Spacing · 8pt scale</h3>
            <ul className="flex flex-col gap-3">
              {SPACING.map((n) => (
                <li key={n} className="flex items-center gap-3">
                  <span className="w-8 shrink-0 font-mono text-[11.5px] text-muted">
                    {n}
                  </span>
                  <span aria-hidden className="block h-2.5 w-full max-w-[384px]">
                    <span
                      className="block h-full rounded-[3px] bg-(--cs-blue)/75"
                      style={{ width: `${(n / 160) * 100}%` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={`${CARD} gap-4`}>
            <h3 className={CARD_LABEL}>Radius</h3>
            <ul className="flex flex-wrap gap-3">
              {RADII.map(([name, r]) => (
                <li key={name} className="flex flex-col items-center gap-1.5">
                  <span
                    aria-hidden
                    className="block size-12 border-[1.5px] border-(--cs-blue) bg-[#eef6fc]"
                    style={{ borderTopLeftRadius: r }}
                  />
                  <span className="font-mono text-[11px] text-muted">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={`${CARD} gap-4`}>
            <h3 className={CARD_LABEL}>Shadows · used sparingly</h3>
            <ul className="grid grid-cols-3 gap-3 md:gap-5">
              {SHADOWS.map(({ name, shadow }) => (
                <li key={name} className="flex flex-col items-center gap-2.5 py-2">
                  <span
                    aria-hidden
                    className="block h-16 w-full max-w-[120px] rounded-xl bg-surface"
                    style={{ boxShadow: shadow }}
                  />
                  <span className="font-mono text-[11.5px] text-muted md:whitespace-nowrap">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
