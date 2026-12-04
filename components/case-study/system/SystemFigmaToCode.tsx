import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Figma to code (Figma 164:22 desktop, 197:2174 mobile): the token mapping,
// a before / after, and three things built in code. All drawn in code; the
// three easing curves are small SVGs exported from Figma.
// Per-project values (not site tokens): border #e0e3e8, grey #f6f7f9, the
// pink / red / green tints (#fcedf5, #fcf0f0, #edf7e3) and their text colours
// (#cc2626, #4d800f), card radius 20.
// Motion: one Reveal per card.

const N = "/images/work/nagwa/";
const CARD = "flex flex-col rounded-[20px] border border-[#e0e3e8] bg-surface p-6 md:p-7";
const ICON = { size: 14, strokeWidth: 1.5, absoluteStrokeWidth: true } as const;

const PAIRS: [string, string, string][] = [
  ["Pink 500 Primary", "--pink-500-primary", "bg-(--cs-pink)"],
  ["Blue 600 Primary", "--blue-600-primary", "bg-(--cs-blue)"],
  ["Spacing 16", "--spacing-16", "bg-muted/35 rounded-[3px]"],
  ["Radius full", "--radius-full", "bg-muted/35 rounded-[7px]"],
  ["Typo Size Font Base", "--typo-size-font-base", "bg-muted/35"],
];

const CURVES = [
  { name: "Open", spec: "240ms · ease-out", src: "motion-open.svg", size: 98.5 },
  { name: "Close", spec: "200ms · ease-in", src: "motion-close.svg", size: 98.5 },
  { name: "Switch", spec: "100ms · ease-in", src: "motion-switch.svg", size: 98.5 },
];

const BUILT = [
  { n: "01 · Motion", title: "Dropdowns that open and close with intent", text: "The user, language and country menus reveal from the top and close faster than they open. Motion is turned off on page load and for people who ask for reduced motion." },
  { n: "02 · Chat", title: "Small motions across the chat", text: "Many of the chat’s interactions are mine, built in code on the message component and its states." },
  { n: "03 · Footer pages", title: "Footer pages, built end to end", text: "I built the website’s footer pages myself, from design to code, using the shared tokens and components." },
];

function Code({ tone, label, lines }: { tone: "before" | "now"; label: string; lines: string[] }) {
  return (
    <div className={`flex flex-col gap-1.5 overflow-x-auto rounded-xl px-4 py-3.5 ${tone === "before" ? "bg-[#fcf0f0]" : "bg-[#edf7e3]"}`}>
      <p className={`font-mono text-[11px] leading-[normal] font-medium ${tone === "before" ? "text-[#cc2626]" : "text-[#4d800f]"}`}>
        {label}
      </p>
      <pre className="font-mono text-[13px] leading-[normal] text-ink">{lines.join("\n")}</pre>
    </div>
  );
}

export function SystemFigmaToCode() {
  return (
    <section
      aria-labelledby="f2c-title"
      className="bg-surface px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
        <Reveal>
          <SectionHead
            id="f2c-title"
            label="Figma to code"
            statement="Same names on both sides."
            intro="Every token in code is named after its Figma variable. A developer reading the design and a designer reading the code are looking at the same word."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal className={`${CARD} gap-3.5`}>
            <h3 className="flex items-center gap-2 font-mono text-xs leading-[normal] text-muted">
              Figma variable
              <ArrowRight {...ICON} aria-hidden />
              CSS token
            </h3>
            <ul className="flex flex-col gap-3.5">
              {PAIRS.map(([figma, css, swatch]) => (
                <li key={css} className="flex flex-wrap items-center gap-3">
                  <span className="flex w-[200px] max-w-full items-center gap-2 rounded-lg bg-[#f6f7f9] px-2.5 py-2 text-[13px] leading-[normal] text-ink">
                    <span aria-hidden className={`size-3.5 shrink-0 rounded-[3px] ${swatch}`} />
                    {figma}
                  </span>
                  <ArrowRight {...ICON} className="text-muted" aria-label="becomes" role="img" />
                  <code className="rounded-lg bg-[#fcedf5] px-2.5 py-2 font-mono text-[13px] leading-[normal] text-(--cs-pink)">
                    {css}
                  </code>
                </li>
              ))}
            </ul>
            <dl className="mt-auto flex gap-6 pt-7 md:gap-10">
              {[
                ["126", "Figma variables"],
                ["145", "CSS tokens"],
                ["1", "shared vocabulary"],
              ].map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-[13px] leading-[normal] text-muted">{label}</dt>
                  <dd className="font-display text-[32px] leading-[normal] font-semibold text-ink">{n}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120} className={`${CARD} gap-3.5`}>
            <h3 className="font-mono text-xs leading-[normal] text-muted">enroll-button.css</h3>
            <Code
              tone="before"
              label="− Before · hardcoded"
              lines={[".enroll {", "  background: #E51D74;", "  padding: 12px 24px;", "  border-radius: 999px;", "}"]}
            />
            <Code
              tone="now"
              label="+ Now · tokens"
              lines={[".enroll {", "  background: var(--pink-500-primary);", "  padding: var(--spacing-12) var(--spacing-24);", "  border-radius: var(--radius-full);", "}"]}
            />
            <p className="text-[13px] leading-[normal] text-muted">
              Change Pink 500 once, and every button on every page follows.
            </p>
          </Reveal>
        </div>

        <Reveal className="flex max-w-[760px] flex-col gap-4 pt-6 md:pt-10">
          <h3 className="font-mono text-sm leading-[normal] text-muted">Built in code, by me</h3>
          <p className="font-display text-[22px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink md:text-[31px]">
            I didn’t stop at the handoff.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal className={`${CARD} gap-3.5`}>
            <p className="font-mono text-xs leading-[normal] text-(--cs-pink)">{BUILT[0].n}</p>
            <h3 className="font-display text-[22px] leading-[normal] font-semibold text-ink">{BUILT[0].title}</h3>
            <p className="text-sm leading-normal text-muted">{BUILT[0].text}</p>
            <ul aria-hidden className="grid grid-cols-3 gap-2 pt-1.5 md:flex md:gap-3">
              {CURVES.map(({ name, spec, src, size }) => (
                <li
                  key={name}
                  className="@container relative aspect-[152/150] rounded-xl bg-[#f6f7f9] md:aspect-auto md:h-[150px] md:w-[152px]"
                >
                  <span className="absolute top-1 left-3 font-mono text-[10px] leading-[normal] font-medium text-ink md:text-[11px]">
                    {name}
                  </span>
                  <span className="absolute left-[18.4%] top-[16%] block h-[64%] w-[63.2%]">
                    <Image src={N + "motion-axes.svg"} alt="" aria-hidden="true" width={96} height={96} className="absolute inset-0 size-full max-w-none" />
                    <Image
                      src={N + src}
                      alt="" aria-hidden="true"
                      width={size}
                      height={size}
                      className="absolute inset-[-1.3%] size-[102.6%] max-w-none"
                    />
                  </span>
                  <span className="absolute bottom-1.5 left-[8cqw] font-mono text-[8.6cqw] leading-[1.2] whitespace-nowrap text-muted md:bottom-[8px] md:left-3 md:text-[11px]">
                    {spec}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="flex flex-col gap-4">
            {BUILT.slice(1).map(({ n, title, text }, i) => (
              <Reveal key={n} delay={(i + 1) * 120} className={`${CARD} flex-1 gap-3`}>
                <p className="font-mono text-xs leading-[normal] text-(--cs-pink)">{n}</p>
                <h3 className="font-display text-[22px] leading-[normal] font-semibold text-ink">{title}</h3>
                <p className="text-sm leading-normal text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
