import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { Signature } from "@/components/Signature";
import { Pill } from "@/components/ui/Pill";
import { projects } from "@/lib/projects";

// /work: every project, with the same cards as Home. Temporary: a simple
// grid until Ibrahim designs this page.

export const metadata: Metadata = { title: "All work — Ibrahim Gamal" };

export default function WorkPage() {
  return (
    <div className="min-h-dvh bg-linear-to-b from-sky-top via-sky-mid via-40% to-sky-bottom">
      <header className="mx-auto w-full max-w-[1120px] px-5 pt-9 md:px-10 md:pt-7 xl:px-0">
        <Signature />
      </header>

      <main className="mx-auto w-full max-w-[1120px] px-5 pt-16 pb-24 md:px-10 md:pt-20 xl:px-0">
        <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
          All work
        </h1>
        <p className="mt-4 max-w-[560px] text-lg leading-normal text-muted">
          Every case study, in one place.
        </p>

        <ul className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Pill href="/#work" variant="secondary">
            Back to home
          </Pill>
        </div>
      </main>
    </div>
  );
}
