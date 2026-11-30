import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/projects";

// Selected work (Figma node 12:28): heading, one line, two project cards
// side by side (one column on mobile). Header and cards reveal on scroll;
// the cards one after the other.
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

        <ul className="mt-7 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-4">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * 120}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
