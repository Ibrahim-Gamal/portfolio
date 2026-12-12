import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

// Case study hero (Figma 94:24 desktop, 104:608 mobile).
// No entrance animation: it's on screen at load (docs/case-study-motion.md).
// The phones are static.

// Each phone: mobile position (absolute, in % of the 350px Figma row) and
// desktop size (flex row). The centre phone comes last in the HTML so it
// sits in front on mobile; `order` puts it in the middle on desktop.
const LEFT =
  "left-0 top-24 w-[35.43%] rounded-[13.8px] border-[0.7px] md:order-1 md:w-[260px] md:rounded-[29px] md:border-[1.5px]";
const CENTRE =
  "left-[24.86%] top-12 w-[50.29%] rounded-[19.4px] border-[0.9px] md:order-2 md:w-[300px] md:rounded-[33px] md:border-[1.5px]";
const RIGHT =
  "left-[64.57%] top-24 w-[35.43%] rounded-[13.8px] border-[0.7px] md:order-3 md:w-[260px] md:rounded-[29px] md:border-[1.5px]";

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  const { tag, title, intro, phones } = study.hero;
  const side = "(min-width: 768px) 260px, 36vw";
  // HTML order: left, right, centre (so the centre is on top on mobile)
  const ordered = [
    { image: phones[0], style: LEFT, sizes: side },
    { image: phones[2], style: RIGHT, sizes: side },
    { image: phones[1], style: CENTRE, sizes: "(min-width: 768px) 300px, 51vw" },
  ];

  return (
    <section
      aria-labelledby="case-title"
      className="overflow-hidden bg-linear-to-b from-sky-mid to-bg px-5 pt-32 md:px-10 md:pt-[158px]"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-4 md:gap-6">
          {/* Back link: the arrow nudges 2px left on hover (mirror of ↗) */}
          <Link
            href="/work"
            className="group flex w-fit items-center gap-1.5 text-sm leading-[18px] font-medium text-muted md:text-[15px] md:leading-5"
          >
            <ArrowLeft
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              absoluteStrokeWidth
              className="shrink-0 transition-[translate] duration-160 ease-out motion-safe:group-hover:-translate-x-0.5"
            />
            <span className="hover-underline">All work</span>
          </Link>

          <p className="flex items-center gap-2 font-mono text-[12.5px] leading-4 font-medium text-ink md:text-sm md:leading-[18px]">
            <span
              aria-hidden="true"
              className="size-[7px] shrink-0 rounded-full bg-(--cs-accent) md:size-2"
            />
            {tag}
          </p>

          <h1
            id="case-title"
            className="max-w-[900px] font-display text-[40px] leading-[1.04] font-semibold tracking-[-0.035em] text-ink md:text-[76px] md:leading-none md:tracking-[-0.04em]"
          >
            {title}
          </h1>

          <p className="max-w-[680px] text-[17px] leading-normal text-muted md:text-xl">
            {intro}
          </p>
        </div>

        {/* Phones: cropped by the bottom of the hero, as in Figma */}
        <div className="relative h-[360px] md:flex md:h-[552px] md:max-lg:h-[400px] md:max-lg:origin-top md:max-lg:scale-[0.68] md:items-start md:justify-center md:gap-10 md:pt-[72px]">
          {ordered.map(({ image, style, sizes }) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              loading="eager"
              className={`absolute h-auto max-w-none shrink-0 border-ink shadow-[0_16px_40px_0_rgb(14_26_43/0.1)] md:static ${style}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
