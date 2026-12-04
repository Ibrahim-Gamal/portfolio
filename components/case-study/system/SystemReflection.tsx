import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// What landed and the reflection (Figma 122:5149 / 122:5186 desktop,
// 197:2231 / 197:2268 mobile). What landed: eight number cards (four on the
// Figma side, four on the code side). Reflection: "What got hard" and "What
// I'd do differently", two columns of short notes with dividers. Text only.
// Per-project values (not site tokens): the #eef6fc code-side card tint.
// Motion: one Reveal per card; one per reflection column.

const NUMBERS = [
  { tag: "Figma", n: "126", text: "Figma variables, with modes" },
  { tag: "Figma", n: "105", text: "components, 684 variants" },
  { tag: "Figma", n: "All", text: "products rebuilt from Sketch to Figma" },
  { tag: "Figma", n: "2", text: "languages, English and Arabic, left-to-right and right-to-left" },
  { tag: "Code", n: "145", text: "shared tokens in code" },
  { tag: "Code", n: "−85%", text: "hardcoded colours, 979 → 142" },
  { tag: "Code", n: "78 / 91", text: "style files on the tokens" },
  { tag: "Code", n: "21", text: "merged PRs, Sep to Nov 2026" },
];

const HARD = {
  label: "What got hard",
  title: "The system was the easy part.",
  notes: [
    ["Convincing everyone", "From developers to managers, the value of a system is hard to see before it exists."],
    ["Helping, not interfering", "Developers had to see that I was there to make their work easier, so I brought them into the work instead of handing it over."],
    ["Learning git along the way", "Refactoring a real codebase meant learning branches, pull requests and reviews as I went."],
  ],
};
const DIFFERENT = {
  label: "What I’d do differently",
  title: "Two things I’d start earlier.",
  notes: [
    ["Track adoption from day one", "Measuring how other developers use the tokens was hard to set up mid-way. Even a simple count from the start would show the impact beyond my own PRs."],
    ["Connect Figma and code with today’s tools", "When I started, there was no practical way to sync the Figma variables with the code. Now there is, and it would keep both sides in step automatically."],
  ],
};

export function SystemLanded() {
  return (
    <section
      aria-labelledby="landed-title"
      className="bg-surface px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
        <Reveal>
          <SectionHead
            id="landed-title"
            label="What landed"
            statement="One system, from the first frame to production."
          />
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {NUMBERS.map(({ tag, n, text }, i) => (
            <li key={text} className="flex">
              <Reveal
                delay={(i % 4) * 120}
                className={`flex w-full flex-col gap-1.5 rounded-3xl border border-line p-4 md:p-6 ${tag === "Code" ? "bg-[#eef6fc]" : "bg-bg"}`}
              >
                <p className={`font-mono text-xs leading-[normal] ${tag === "Code" ? "text-(--cs-blue)" : "text-(--cs-pink)"}`}>
                  {tag}
                </p>
                <p className="font-display text-[32px] leading-[normal] font-semibold tracking-[-0.03em] text-ink md:text-[44px]">
                  {n}
                </p>
                <p className="text-sm leading-[1.45] text-muted md:text-[15px]">
                  {text.includes("→") ? (
                    <>
                      {text.split(" → ")[0]}{" "}
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        aria-label="to"
                        role="img"
                        className="inline align-[-2px]"
                      />{" "}
                      {text.split(" → ")[1]}
                    </>
                  ) : (
                    text
                  )}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SystemReflection() {
  return (
    <section
      aria-label="Reflection"
      className="px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto grid grid-cols-1 max-w-[1120px] gap-12 md:grid-cols-2 md:gap-16">
        {[HARD, DIFFERENT].map(({ label, title, notes }, c) => (
          <Reveal key={label} delay={c * 120} className="flex flex-col gap-5">
            <h2 className="font-mono text-sm leading-[normal] text-muted">{label}</h2>
            <p className="font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink md:text-[32px]">
              {title}
            </p>
            <ul className="flex flex-col">
              {notes.map(([h, t]) => (
                <li key={h} className="flex flex-col gap-1.5 border-t border-line py-[18px] pb-4 first:mt-0">
                  <h3 className="text-[17px] leading-[normal] font-medium text-ink">{h}</h3>
                  <p className="text-[15.5px] leading-[1.55] text-muted">{t}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
