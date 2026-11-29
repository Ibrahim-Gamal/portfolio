import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

// Project cover card (Figma component "Project cover", 33:2238).
//
// By default only the mockup shows. On hover (and keyboard focus, same
// state): the card lifts a little, the mockup scales up a touch, and a dark
// gradient with meta, title and "View project ↗" fades in.
//
// Everything is placed in % of the 552 × 440 Figma card, so the card keeps
// its proportions and the mockup sits in the same spot at any width.
//
// On small screens (below 768px) there's no hover on touch, so the meta and
// title sit under the card instead of inside it.

function BrowserMockup({ project }: { project: Project }) {
  return (
    <div
      // left 32, top 71, 488 × 380 of the 552 × 440 card
      className="absolute top-[16.14%] left-[5.8%] h-[86.36%] w-[88.4%] overflow-hidden rounded-frame border-[6px] border-ink bg-surface shadow-[0_18px_44px_0_rgb(13_38_89/0.16)]"
    >
      {/* Window dots (close / minimise / zoom) */}
      <div aria-hidden="true" className="flex h-[25px] items-center gap-[5px] pl-4">
        <span className="size-[9px] rounded-full bg-[#ff5f57]" />
        <span className="size-[9px] rounded-full bg-[#febc2e]" />
        <span className="size-[9px] rounded-full bg-[#28c840]" />
      </div>
      {/* Tall screenshot, showing its top part */}
      <Image
        src={project.screen.src}
        alt={project.screen.alt}
        width={project.screen.width}
        height={project.screen.height}
        sizes="(min-width: 768px) 488px, 90vw"
        className="h-auto w-full"
      />
    </div>
  );
}

function PhoneMockup({ project }: { project: Project }) {
  return (
    <div
      // left 158, top 67, 236 × 500 of the 552 × 440 card (runs off the bottom)
      className="absolute top-[15.23%] left-[28.62%] aspect-[236/500] w-[42.75%] rounded-[clamp(28px,7.6cqw,42px)] bg-ink p-[1.45cqw] shadow-[0_20px_48px_0_rgb(13_38_89/0.22)]"
    >
      <Image
        src={project.screen.src}
        alt={project.screen.alt}
        width={project.screen.width}
        height={project.screen.height}
        sizes="(min-width: 768px) 220px, 40vw"
        className="size-full rounded-[clamp(22px,6.2cqw,34px)] object-cover object-top"
      />
      {/* Dynamic island */}
      <span
        aria-hidden="true"
        className="absolute top-[3.6%] left-1/2 h-[4%] w-[29.7%] -translate-x-1/2 rounded-[10px] bg-ink"
      />
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group/card block rounded-card focus-visible:outline-offset-4"
    >
      {/* @container: lets the phone's radii scale with the card (cqw) */}
      <div
        className="@container relative aspect-[552/440] overflow-hidden rounded-card transition-[translate,box-shadow] duration-300 ease-out md:group-hover/card:-translate-y-1 md:group-hover/card:shadow-[0_16px_40px_-16px_rgb(13_38_89/0.25)] md:group-focus-visible/card:-translate-y-1 motion-reduce:transition-none motion-reduce:md:group-hover/card:translate-y-0 motion-reduce:md:group-focus-visible/card:translate-y-0"
        style={{ backgroundColor: project.coverBg }}
      >
        {/* Mockup: scales up a touch on hover / focus */}
        <div className="absolute inset-0 origin-bottom transition-[scale] duration-500 ease-out md:group-hover/card:scale-[1.03] md:group-focus-visible/card:scale-[1.03] motion-reduce:transition-none motion-reduce:md:group-hover/card:scale-100 motion-reduce:md:group-focus-visible/card:scale-100">
          {project.device === "browser" ? (
            <BrowserMockup project={project} />
          ) : (
            <PhoneMockup project={project} />
          )}
        </div>

        {/* Hover layer (desktop): gradient + meta, title, View project ↗ */}
        <div className="absolute inset-0 hidden flex-col justify-end bg-linear-to-b from-[rgb(7_13_31/0)] from-40% to-[rgb(7_13_31/0.92)] p-8 opacity-0 transition-opacity duration-300 ease-out group-hover/card:opacity-100 group-focus-visible/card:opacity-100 motion-reduce:transition-none md:flex">
          <p className="font-mono text-[13px] leading-normal text-[#c9d3e6]">
            {project.meta}
          </p>
          <p className="mt-2 max-w-[440px] font-display text-[26px] leading-[1.1] font-semibold text-white">
            {project.title}
          </p>
          <p className="mt-3.5 flex items-center gap-1.5 text-base leading-5 font-medium text-white">
            View project
            {/* Accent arrow (CLAUDE.md: hover arrow on project cards) */}
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              strokeWidth={1.5}
              absoluteStrokeWidth
              className="text-accent"
            />
          </p>
        </div>
      </div>

      {/* Small screens: caption under the card */}
      <div className="mt-4 md:hidden">
        <p className="font-mono text-[13px] leading-normal text-muted">
          {project.meta}
        </p>
        <p className="mt-1 font-display text-[22px] leading-[1.15] font-semibold tracking-[-0.01em] text-ink">
          {project.title}
        </p>
      </div>
    </Link>
  );
}
