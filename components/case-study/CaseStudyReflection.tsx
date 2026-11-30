import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Reflection (Figma 95:1275 desktop, 105:124 mobile): "What got hard" and
// "What I'd do differently". Two columns on desktop, stacked on mobile.
// Motion (docs/case-study-motion.md): a Reveal per column, the second one
// 120ms later.
export function CaseStudyReflection({ study }: { study: CaseStudy }) {
  const columns = [
    { id: "hard-title", label: "What got hard", ...study.reflection.hard },
    {
      id: "differently-title",
      label: "What I’d do differently",
      ...study.reflection.differently,
    },
  ];

  return (
    <div className="px-5 pt-[72px] pb-12 md:px-10 md:pt-[120px] md:pb-24">
      <div className="mx-auto grid max-w-[1120px] items-start gap-10 md:grid-cols-2 md:gap-16">
        {columns.map((column, i) => (
          <section key={column.id} aria-labelledby={column.id}>
            <Reveal delay={i * 120} className="flex flex-col gap-3.5 md:gap-5">
              <h2
                id={column.id}
                className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
              >
                {column.label}
              </h2>
              <p className="font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink md:text-[32px]">
                {column.statement}
              </p>
              <ul className="flex flex-col gap-3.5 md:gap-5">
                {column.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-1.5 border-t border-line pt-4 md:pt-[18px]"
                  >
                    <h3 className="text-base leading-[21px] font-medium text-ink md:text-[17px] md:leading-[22px]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-muted md:max-w-[520px] md:text-[15.5px]">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
      </div>
    </div>
  );
}
