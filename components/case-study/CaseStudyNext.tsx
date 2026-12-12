import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/projects";

// Next project (Figma 95:1301 desktop, 105:149 mobile): the next project's
// card, with its meta, title and "View project" beside it on desktop. On
// mobile, ProjectCard's own caption under the card is the whole text.
// Motion (docs/case-study-motion.md): one Reveal around the row; the hover
// comes from ProjectCard.
export function CaseStudyNext({
  study,
  className = "px-5 pb-[72px] md:px-10 md:pb-[120px]",
}: {
  study: Pick<CaseStudy, "next">;
  className?: string;
}) {
  const project = getProject(study.next.slug);
  if (!project) return null;

  return (
    <section aria-labelledby="next-title" className={className}>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3.5 md:gap-6">
        <h2
          id="next-title"
          className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
        >
          Next project
        </h2>
        <Reveal className="grid items-center md:grid-cols-[552fr_504fr] md:gap-10 lg:gap-16">
          <ProjectCard project={project} />

          <div className="hidden flex-col items-start gap-3.5 md:flex">
            <p className="font-mono text-sm leading-[18px] text-muted">
              {study.next.client} · {project.meta}
            </p>
            <p className="font-display text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink lg:text-[44px]">
              {project.title}
            </p>
            {/* A second way in for the mouse. The card beside it is the one
                link for keyboards and screen readers, so this one is skipped
                to avoid announcing the same link twice. */}
            <Link
              href={`/work/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="group mt-2 flex items-center gap-1.5 text-base leading-[21px] font-medium text-ink"
            >
              <span className="hover-underline">View project</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                absoluteStrokeWidth
                className="motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
