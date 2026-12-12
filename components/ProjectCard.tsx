import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

// /work shows the 640px row from 1024px (lg); everywhere else cards are small.
const LARGE_FROM = "(min-width: 1024px)";

// Project cover card (Figma component "Project cover", 33:2238).
//
// By default only the mockup shows. On hover (and keyboard focus, same
// state): the card lifts a little, the mockup scales up a touch, and a dark
// gradient with meta, title and "View project ↗" fades in.
//
// The artwork is one composed image per project (Figma "Project thumbnail",
// 726 × 578), exported at 2x. Two files per project: Small (bigger text and
// widgets) for any card up to about 400px wide, Large only for the 640px row
// on /work desktop. A <picture> media query picks the file by the card's
// real width, not by device.
//
// A project marked `soon` has no case study yet: it is not a link, has no
// lift, no scale and no "View project" arrow, and the cursor stays default.
// Its title is still readable on hover and for screen readers.
//
// On small screens (below 768px) there's no hover on touch, so the meta and
// title sit under the card instead of inside it.

// The cover (also used by the /work rows): a rounded box with the mockup, plus (on hover / focus, desktop)
// the gradient with meta, title and "View project". The radius is 28 of 552
// (5.07cqw), so it is the same shape at every card width.
export function ProjectCover({
  project,
  allowLarge = false,
  priority = false,
}: {
  project: Project;
  // Only the /work rows pass this: their desktop card is 640px wide
  allowLarge?: boolean;
  // Above the fold: load now instead of lazily
  priority?: boolean;
}) {
  const soon = project.soon;
  const t = project.thumbnail;
  return (
    <div
      className={`relative aspect-[726/578] overflow-hidden rounded-[5.07cqw] bg-line ${
        soon
          ? ""
          : "transition-[translate,box-shadow] duration-300 ease-out md:group-hover/card:-translate-y-1 md:group-hover/card:shadow-[0_16px_40px_-16px_rgb(13_38_89/0.25)] md:group-focus-visible/card:-translate-y-1 motion-reduce:transition-none motion-reduce:md:group-hover/card:translate-y-0 motion-reduce:md:group-focus-visible/card:translate-y-0"
      }`}
    >
      {/* Artwork. Scales up a touch (1.02) on hover / focus. width + height
          are the real file size, so the box is reserved before it loads. */}
      <picture>
        {allowLarge && <source media={LARGE_FROM} srcSet={t.large} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={t.small}
          alt={t.alt}
          width={t.width}
          height={t.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`absolute inset-0 size-full object-cover ${
            soon
              ? ""
              : "transition-[scale] duration-500 ease-out md:group-hover/card:scale-[1.02] md:group-focus-visible/card:scale-[1.02] motion-reduce:transition-none motion-reduce:md:group-hover/card:scale-100 motion-reduce:md:group-focus-visible/card:scale-100"
          }`}
        />
      </picture>

      {/* Hover layer (desktop): gradient + meta, title, View project ↗.
          Sizes follow the card width, with a floor so text stays readable. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden flex-col justify-end bg-linear-to-b from-[rgb(7_13_31/0)] from-40% to-[rgb(7_13_31/0.92)] p-[clamp(16px,5.8cqw,32px)] opacity-0 transition-opacity duration-300 ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100 motion-reduce:transition-none md:flex"
      >
        <p className="font-mono text-[clamp(11px,2.4cqw,13px)] leading-normal text-[#c9d3e6]">
          {project.meta}
        </p>
        <p className="mt-2 max-w-[440px] font-display text-[clamp(18px,4.8cqw,26px)] leading-[1.1] font-semibold text-white">
          {project.title}
        </p>
        {!soon && (
          <p className="mt-3.5 flex items-center gap-1.5 text-[clamp(13px,2.9cqw,16px)] leading-5 font-medium text-white">
            View project
            {/* White, like the text (Ibrahim's call, replaces the lime accent) */}
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </p>
        )}
      </div>
    </div>
  );
}

// Small screens: caption under the card (Figma 52:42 / 274:103)
function Caption({ project }: { project: Project }) {
  return (
    <div className="mt-3.5 flex flex-col gap-1.5 px-1 md:hidden">
      <p className="font-mono text-[12.5px] leading-normal text-muted">
        {project.meta}
      </p>
      <div className="flex items-start gap-3">
        <p className="flex-1 font-display text-[21px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">
          {project.title}
        </p>
        {!project.soon && (
          <ArrowUpRight
            aria-hidden="true"
            size={20}
            strokeWidth={1.5}
            absoluteStrokeWidth
            className="shrink-0 text-ink"
          />
        )}
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  // @container: the radii, shadows and text scale with the card (cqw)
  if (project.soon) {
    return (
      <div className="group/card @container cursor-default">
        <ProjectCover project={project} />
        <Caption project={project} />
        {/* The desktop card only shows the mockup until hover, so say what it is */}
        <p className="sr-only">
          {project.name}: {project.title}. Case study coming soon.
        </p>
      </div>
    );
  }

  return (
    <div className="@container">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.name} case study: ${project.title}`}
        className="group/card block rounded-[5.07cqw] focus-visible:outline-offset-4"
      >
        <ProjectCover project={project} />
        <Caption project={project} />
      </Link>
    </div>
  );
}
