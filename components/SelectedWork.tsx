import { LinkCard } from "@/components/LinkCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/projects";

// Selected work (Figma node 12:28 desktop, 52:33 mobile): heading, one line,
// then the cards: Nagwa, NovaStax, Remontada, and under them the Behance and
// All work link cards, centred (Figma wraps them like this: 3 + 2).
// Desktop: three per row from 1024px, two per row from 768px (the last one
// centred), one column below that. Header and cards reveal on scroll; the
// cards one after the other, left to right in each row.
const ITEM =
  "md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]";

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-6 px-5 pt-10 pb-[72px] md:px-10 md:pt-24 md:pb-[120px]"
    >
      <div className="mx-auto max-w-[1120px]">
        <Reveal>
          <h2
            id="work-title"
            className="font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] md:tracking-[-0.025em] text-ink md:text-[44px] md:leading-[1.2]"
          >
            Selected work
          </h2>
          <p className="mt-2.5 max-w-[560px] text-base leading-normal md:mt-3 text-muted md:text-lg">
            A few projects I’m proud of, told with the decisions behind them.
          </p>
        </Reveal>

        <ul className="mt-7 flex flex-col gap-8 md:mt-12 md:flex-row md:flex-wrap md:justify-center md:gap-4">
          {projects.map((project, index) => (
            <li key={project.slug} className={ITEM}>
              <Reveal delay={(index % 3) * 120}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
          <li className={ITEM}>
            <Reveal delay={0}>
              <LinkCard
                href="https://www.behance.net/ibrahim-gamal"
                external
                label="Behance"
                word="Behance"
                description="Earlier projects and UI shots."
                tone="blue"
                arrow="up-right"
                ariaLabel="Ibrahim on Behance (opens in new tab)"
              />
            </Reveal>
          </li>
          {/* Mobile: 12px between the two link cards (the list gap is 32) */}
          <li className={`${ITEM} max-md:-mt-5`}>
            <Reveal delay={120}>
              <LinkCard
                href="/work"
                label="Portfolio"
                word="All work"
                description="Every case study, in one place."
                tone="ink"
                arrow="right"
                ariaLabel="All work: every case study"
              />
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
