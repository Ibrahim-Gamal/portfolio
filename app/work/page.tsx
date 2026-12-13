import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CatCompanion } from "@/components/CatCompanion";
import { Contact } from "@/components/Contact";
import { LinkCard } from "@/components/LinkCard";
import { ProjectCover } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { links } from "@/lib/links";
import { projects, type Project } from "@/lib/projects";

// /work: "All work" (Figma 319:53 desktop, 315:114230 mobile).
//
// Header (eyebrow, h1, intro), then one row per project (cover + info; the
// side alternates from 1024px, stacked below), then "Earlier work" with the
// Behance card, then the same night sky footer as every page.
//
// The rows come from lib/projects.ts. A project marked `soon` (no case study
// page yet) is shown without any link.
// Motion (docs/case-study-motion.md): one Reveal per row and per block.

export const metadata: Metadata = {
  title: "All work · Ibrahim Gamal",
  description:
    "Case studies by Ibrahim Gamal, a senior UI/UX designer and design engineer in Cairo: products designed end to end, told through the decisions behind them.",
  openGraph: { images: [{ url: "/og/work.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/og/work.png"] },
};

// "3 case studies · 2025 – 2026": the count and the years come from the data
const years = projects.flatMap((p) =>
  (p.meta.match(/\d{4}/g) ?? []).map(Number),
);
const EYEBROW = `${projects.length} case studies · ${Math.min(...years)} – ${Math.max(...years)}`;

function Tag({ children }: { children: string }) {
  // Per-page colour: the Figma border #e0e5ed
  return (
    <li className="rounded-full border border-[#e0e5ed] bg-surface px-3.5 py-[7px] font-mono text-[13px] leading-[normal] text-muted">
      {children}
    </li>
  );
}

function WorkRow({ project, index }: { project: Project; index: number }) {
  const href = `/work/${project.slug}`;
  const linked = !project.soon;
  const title = (
    <h2 className="font-display text-[28px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink lg:text-[40px]">
      {project.title}
    </h2>
  );

  return (
    <li>
      <Reveal>
        {/* group/card: hovering or focusing anything in the row plays the
            cover's hover (lift, zoom, gradient with the title) */}
        <article
          className={`group/card flex flex-col gap-6 lg:items-center lg:gap-16 ${
            index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          {/* @container: the cover scales with its width (640 on desktop) */}
          <div className="@container w-full max-w-[640px] lg:w-[57.14%] lg:max-w-none lg:shrink-0">
            {linked ? (
              // A second way in for the mouse; the title is the link for
              // keyboards and screen readers, so this one is skipped.
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className="block rounded-[5.07cqw]"
              >
                <ProjectCover project={project} allowLarge priority={index === 0} />
              </Link>
            ) : (
              <ProjectCover project={project} allowLarge priority={index === 0} />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-3.5 lg:gap-5">
            <p className="font-mono text-sm leading-[normal] text-muted">
              {project.listMeta}
            </p>
            {linked ? (
              <Link
                href={href}
                className="rounded-md focus-visible:outline-offset-4"
              >
                {title}
              </Link>
            ) : (
              // TODO: link this title and add "Read case study" once
              // /work/novastax exists (remove `soon` in lib/projects.ts).
              title
            )}
            <p className="text-base leading-normal text-muted lg:text-lg">
              {project.description}
            </p>
            <ul aria-label="Tags" className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </ul>
            {linked && (
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className="group mt-2 flex items-center gap-1.5 text-base leading-[21px] font-medium text-ink"
              >
                <span className="hover-underline">Read case study</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  className="motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            )}
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export default function WorkPage() {
  return (
    <div className="relative">
      {/* Same header as the other pages; its links go back to Home */}
      <SiteHeader base="/" />

      <main>
        {/* The header floats at the top (28px desktop, 36px mobile), so the
            top padding puts the eyebrow where Figma has it (182 / 104px) */}
        <header className="px-5 pt-[104px] pb-12 md:px-10 md:pt-[182px] md:pb-20">
          <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-3.5 md:gap-5">
            <p className="font-mono text-sm leading-[normal] text-muted">
              {EYEBROW}
            </p>
            <h1 className="font-display text-[44px] leading-[normal] font-semibold tracking-[-0.025em] text-ink md:text-[72px]">
              All work
            </h1>
            <p className="max-w-[640px] text-base leading-normal text-muted md:text-lg">
              Products I designed end to end, from the first research to the
              shipped screens. Each one is told through the decisions behind
              it.
            </p>
          </div>
        </header>

        <section aria-label="Case studies" className="px-5 pb-[72px] md:px-10 md:pb-[120px]">
          <ul className="mx-auto flex max-w-[1120px] flex-col gap-14 md:gap-24">
            {projects.map((project, index) => (
              <WorkRow key={project.slug} project={project} index={index} />
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="earlier-title"
          className="px-5 pb-[72px] md:px-10 md:pb-[120px]"
        >
          <Reveal className="mx-auto flex max-w-[1120px] flex-col gap-5 md:gap-8">
            <h2
              id="earlier-title"
              className="font-display text-[28px] leading-[normal] font-semibold tracking-[-0.025em] text-ink md:text-[36px]"
            >
              Earlier work
            </h2>
            <LinkCard
              wide
              href={links.behance}
              external
              label="Behance"
              word="Behance"
              description="Earlier projects and UI shots."
              tone="blue"
              arrow="up-right"
              ariaLabel="Ibrahim on Behance (opens in new tab)"
            />
          </Reveal>
        </section>
      </main>

      <Contact base="/" />
      <CatCompanion />
    </div>
  );
}
