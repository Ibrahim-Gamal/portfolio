import { Reveal } from "@/components/Reveal";

// Code (Figma 122:5096 desktop, 197:2121 mobile): the refactor in numbers and
// the Claude skill. Numbers are the real ones from the Figma page. Drawn in
// code. Per-project values (not site tokens): bar grey #b9c8dc, the pale blue
// #eef6fc card, the dark card header #16243a, the blue #85ceff headings in
// the skill card, the window dots, radius 24. Motion: one Reveal per card.

const BARS: { title: string; before: [string, number]; now: [string, number] }[] = [
  { title: "Hex colours hardcoded in style files", before: ["979", 380], now: ["142", 55] },
  { title: "Style files using the tokens", before: ["0 of 91", 6], now: ["78 of 91", 326] },
  { title: "Token references across the styles", before: ["0", 6], now: ["6458", 380] },
];

function Bar({ label, value, width, now }: { label: string; value: string; width: number; now?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-[52px] shrink-0 font-mono text-xs leading-[normal] text-muted">{label}</span>
      <span aria-hidden className="block h-3.5 min-w-0 flex-1 md:max-w-[380px] md:flex-none md:basis-[380px]">
        <span
          className={`block h-full rounded-[7px] ${now ? "bg-(--cs-blue)" : "bg-[#b9c8dc]"}`}
          style={{ width: `${(width / 380) * 100}%` }}
        />
      </span>
      <span className="font-mono text-[13px] leading-[normal] font-medium whitespace-nowrap text-ink">{value}</span>
    </div>
  );
}

export function SystemCode() {
  return (
    <section
      aria-labelledby="code-title"
      className="px-5 pt-3 pb-16 md:px-10 md:pt-6 md:pb-24"
    >
      <h2 id="code-title" className="sr-only">
        Code
      </h2>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 md:flex-row md:items-start">
        <div className="flex flex-col gap-4 md:min-w-0 md:flex-1">
          <Reveal className="flex flex-col gap-[18px] rounded-3xl border border-line bg-surface p-6 md:p-7">
            <h3 className="font-mono text-[13px] leading-[normal] font-normal text-muted">
              Refactoring the repo, Sep to Nov 2026
            </h3>
            {BARS.map(({ title, before, now }) => (
              <div key={title} className="flex flex-col gap-2">
                <p className="text-[15px] leading-[normal] font-medium text-ink">{title}</p>
                <Bar label="Before" value={before[0]} width={before[1]} />
                <Bar label="Now" value={now[0]} width={now[1]} now />
              </div>
            ))}
          </Reveal>
          <Reveal
            delay={120}
            className="flex flex-col gap-1.5 rounded-3xl border border-line bg-[#eef6fc] p-6 md:p-7"
          >
            <p className="font-display text-2xl leading-[normal] font-semibold tracking-[-0.02em] text-ink">
              21 merged pull requests · 91 commits
            </p>
            <p className="text-[15px] leading-[1.55] text-muted">
              Buttons, popups, toast, dropdown and badges refactored onto the tokens, plus new static pages built on them.
            </p>
          </Reveal>
        </div>

        <Reveal delay={240} className="overflow-hidden rounded-3xl bg-ink md:w-[440px] md:shrink-0">
          <div aria-hidden className="flex items-center gap-2 bg-[#16243a] px-5 py-3.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-0 font-mono text-[13px] leading-[normal] text-[#b9c8dc]">
              SKILL.md · 547 lines
            </span>
          </div>
          <div className="flex flex-col gap-2.5 px-6 pt-[22px] pb-[26px]">
            <p className="font-display text-[22px] leading-[normal] font-semibold tracking-[-0.02em] text-white">
              Meet developers where they work.
            </p>
            <p className="text-[15px] leading-[1.55] text-[#b9c8dc]">
              A Claude skill holds the whole system and the recommendations I used to repeat every release. Developers use it while they build, so new features match the design before review.
            </p>
            {[
              ["## Foundations", "Tokens for every colour, size, space and radius."],
              ["## Components", "Use the shared component before building a new one."],
              ["## Recommendations", "The notes I used to repeat every release."],
            ].map(([h, t]) => (
              <div key={h} className="flex flex-col gap-2.5">
                <p className="font-mono text-[13px] leading-[normal] text-[#85ceff]">{h}</p>
                <p className="font-mono text-[12.5px] leading-[normal] text-[#b9c8dc]">{t}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
