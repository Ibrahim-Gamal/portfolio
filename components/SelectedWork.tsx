import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

// Selected work (Figma node 12:28): heading, one line, two project cards
// side by side (one column on mobile), then a short note.
export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-6 px-5 pt-16 pb-20 md:px-10 md:pt-24 md:pb-[120px]"
    >
      <div className="mx-auto max-w-[1120px]">
        <h2
          id="work-title"
          className="font-display text-[34px] leading-tight font-semibold tracking-[-0.025em] text-ink md:text-[44px] md:leading-[1.2]"
        >
          Selected work
        </h2>
        <p className="mt-3 max-w-[560px] text-[17px] leading-normal text-muted md:text-lg">
          A few projects I’m proud of, told with the decisions behind them.
        </p>

        <ul className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-4">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[15px] leading-normal text-muted">
          More case studies are on the way.
        </p>
      </div>
    </section>
  );
}
