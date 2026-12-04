import { ArrowDown, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

// Migration (Figma 122:5066 desktop, 197:2099 mobile): five steps from
// Sketch to developers. Desktop: one row with arrows; mobile: a column with
// down arrows. The step numbers take the project colours (pink for design,
// blue for code). Motion: one Reveal per card, 120ms apart.

const STEPS = [
  { n: "01", title: "Sketch", text: "Designs per feature, no shared system", colour: "text-muted" },
  { n: "02", title: "Figma", text: "Nagwa System: 126 variables, 105 components", colour: "text-(--cs-pink)" },
  { n: "03", title: "All products", text: "Rebuilt on the system: web, apps, dashboards, tutors", colour: "text-(--cs-pink)" },
  { n: "04", title: "Code", text: "145 tokens named after the Figma variables", colour: "text-(--cs-blue)" },
  { n: "05", title: "Developers", text: "A Claude skill with the rules", colour: "text-(--cs-blue)" },
];

export function SystemMigration() {
  return (
    <section
      aria-labelledby="migration-title"
      className="px-5 py-8 md:px-10 md:py-12"
    >
      <h2 id="migration-title" className="sr-only">
        Migration
      </h2>
      <ol className="mx-auto flex max-w-[1120px] flex-col gap-3 md:flex-row md:items-stretch">
        {STEPS.map(({ n, title, text, colour }, i) => (
          <li key={n} className="flex flex-col items-center gap-3 md:contents">
            <Reveal
              delay={i * 120}
              className="flex w-full flex-col gap-1.5 rounded-3xl border border-line bg-surface p-5 md:min-w-0 md:flex-1"
            >
              <p className={`font-mono text-xs leading-[normal] font-medium ${colour}`}>{n}</p>
              <h3 className="font-display text-[22px] leading-[normal] font-semibold tracking-[-0.02em] text-ink">
                {title}
              </h3>
              <p className="text-sm leading-normal text-muted">{text}</p>
            </Reveal>
            {i < STEPS.length - 1 ? (
              <span aria-hidden className="flex shrink-0 items-center self-center text-muted md:px-0">
                <ArrowDown size={20} strokeWidth={1.5} absoluteStrokeWidth className="md:hidden" />
                <ArrowRight size={20} strokeWidth={1.5} absoluteStrokeWidth className="hidden md:block" />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
