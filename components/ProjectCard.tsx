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
// its proportions and the mockup sits in the same spot at any width (the
// Home design draws it at 363 × 289, the same card scaled).
//
// A project marked `soon` has no case study yet: it is not a link, has no
// lift, no scale and no "View project" arrow, and the cursor stays default.
// Its title is still readable on hover and for screen readers.
//
// On small screens (below 768px) there's no hover on touch, so the meta and
// title sit under the card instead of inside it.

function BrowserMockup({
  project,
  withPhone = false,
}: {
  project: Project;
  withPhone?: boolean;
}) {
  return (
    <div
      // Browser only: left 32, top 71, 488 × 380 of the 552 × 440 card.
      // With the phone (Figma 274:35): left 24, same top and size, running
      // off the bottom.
      className={`absolute overflow-hidden ${withPhone ? "top-[16.14%] left-[4.35%] h-[86.36%] w-[88.4%]" : "top-[16.14%] left-[5.8%] h-[86.36%] w-[88.4%]"} rounded-[2.54cqw] border-[1.087cqw] border-ink bg-surface shadow-[0_3.26cqw_7.97cqw_0_rgb(13_38_89/0.16)]`}
    >
      {/* Window dots (close / minimise / zoom) */}
      <div aria-hidden="true" className="flex h-[4.53cqw] items-center gap-[0.9cqw] pl-[2.9cqw]">
        <span className="size-[1.63cqw] rounded-full bg-[#ff5f57]" />
        <span className="size-[1.63cqw] rounded-full bg-[#febc2e]" />
        <span className="size-[1.63cqw] rounded-full bg-[#28c840]" />
      </div>
      {/* Tall screenshot, showing its top part */}
      <Image
        src={project.screen.src}
        alt={project.screen.alt}
        width={project.screen.width}
        height={project.screen.height}
        sizes="(min-width: 1024px) 640px, (min-width: 768px) 50vw, 90vw"
        preload
        className="h-auto w-full"
      />
    </div>
  );
}

// The phone that overlaps the browser (Figma 235:22): left 396.54, top 193,
// 135.46 × 287 of the 552 × 440 card, runs off the bottom. Everything inside
// is in % / cqw of the card, so it scales with it and stays inside it.
function BrowserPhoneMockup({ project }: { project: Project }) {
  const screen = project.phoneScreen ?? project.screen;
  return (
    <>
      <BrowserMockup project={project} withPhone />
      <div className="absolute top-[43.86%] left-[71.84%] aspect-[135.464/287] w-[24.54%] rounded-[4.367cqw] bg-ink p-[0.832cqw] shadow-[0_2.08cqw_4.99cqw_0_rgb(13_38_89/0.22)]">
        <Image
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          sizes="(min-width: 768px) 270px, 50vw"
          preload
          className="size-full rounded-[3.535cqw] object-cover object-top"
        />
        {/* Dynamic island: left 47.64, top 10.33, 40.18 × 11.48 */}
        <span
          aria-hidden="true"
          className="absolute top-[3.6%] left-[35.17%] h-[4%] w-[29.66%] rounded-[1.04cqw] bg-ink"
        />
      </div>
    </>
  );
}

function PhoneMockup({ project }: { project: Project }) {
  return (
    <div
      // left 158, top 67, 236 × 500 of the 552 × 440 card (runs off the bottom)
      className="absolute top-[15.23%] left-[28.62%] aspect-[236/500] w-[42.75%] rounded-[min(7.6cqw,42px)] bg-ink p-[1.45cqw] shadow-[0_20px_48px_0_rgb(13_38_89/0.22)]"
    >
      <Image
        src={project.screen.src}
        alt={project.screen.alt}
        width={project.screen.width}
        height={project.screen.height}
        sizes="(min-width: 768px) 220px, 40vw"
        preload
        className="size-full rounded-[min(6.16cqw,34px)] object-cover object-top"
      />
      {/* Dynamic island */}
      <span
        aria-hidden="true"
        className="absolute top-[3.6%] left-1/2 h-[4%] w-[29.7%] -translate-x-1/2 rounded-[10px] bg-ink"
      />
    </div>
  );
}

// The cover (also used by the /work rows): a rounded box with the mockup, plus (on hover / focus, desktop)
// the gradient with meta, title and "View project". The radius is 28 of 552
// (5.07cqw), so it is the same shape at every card width.
export function ProjectCover({ project }: { project: Project }) {
  const soon = project.soon;
  return (
    <div
      className={`relative aspect-[552/440] overflow-hidden rounded-[5.07cqw] ${
        soon
          ? ""
          : "transition-[translate,box-shadow] duration-300 ease-out md:group-hover/card:-translate-y-1 md:group-hover/card:shadow-[0_16px_40px_-16px_rgb(13_38_89/0.25)] md:group-focus-visible/card:-translate-y-1 motion-reduce:transition-none motion-reduce:md:group-hover/card:translate-y-0 motion-reduce:md:group-focus-visible/card:translate-y-0"
      }`}
      style={{ backgroundColor: project.coverBg }}
    >
      {/* Mockup (decorative: the link or the text carries the name). Scales
          up a touch on hover / focus. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 origin-bottom ${
          soon
            ? ""
            : "transition-[scale] duration-500 ease-out md:group-hover/card:scale-[1.03] md:group-focus-visible/card:scale-[1.03] motion-reduce:transition-none motion-reduce:md:group-hover/card:scale-100 motion-reduce:md:group-focus-visible/card:scale-100"
        }`}
      >
        {project.device === "browser-phone" ? (
          <BrowserPhoneMockup project={project} />
        ) : project.device === "browser" ? (
          <BrowserMockup project={project} />
        ) : (
          <PhoneMockup project={project} />
        )}
      </div>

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
