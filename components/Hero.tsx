import Image from "next/image";
import { Pill } from "@/components/ui/Pill";

// Hero (Figma node 12:3 / 12:17). Afternoon sky for now; the sky will follow
// Cairo time in a later step.

// Soft blurred clouds. Each SVG already includes its blur, so the image is
// placed where Figma renders it (positions as % of the 1440px frame so they
// spread out the same way on any width).
const clouds = [
  { src: "/images/hero/cloud-1.svg", w: 480, h: 180, left: "-7.64%", top: 230 },
  { src: "/images/hero/cloud-2.svg", w: 440, h: 170, left: "72.92%", top: 150 },
  { src: "/images/hero/cloud-3.svg", w: 360, h: 150, left: "15.97%", top: 30 },
  { src: "/images/hero/cloud-4.svg", w: 520, h: 190, left: "60.42%", top: 530 },
];

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-linear-to-b from-sky-top via-sky-mid via-60% to-sky-bottom px-5 pt-[108px] pb-24 md:px-10 md:pt-[134px] md:pb-[140px]"
    >
      {clouds.map((cloud) => (
        <Image
          key={cloud.src}
          src={cloud.src}
          alt=""
          aria-hidden="true"
          width={cloud.w}
          height={cloud.h}
          className="pointer-events-none absolute h-auto max-w-none select-none"
          style={{
            left: cloud.left,
            top: cloud.top,
            width: `${(cloud.w / 1440) * 100}%`,
            minWidth: cloud.w * 0.55,
          }}
        />
      ))}

      <div className="relative mx-auto flex max-w-[980px] flex-col items-center gap-6 text-center md:gap-7">
        {/* Photo: the PNG includes the white ring and soft shadow, so it's
            larger than the 132px circle and offset to line up with it. */}
        <div className="relative size-[132px] shrink-0">
          <Image
            src="/images/hero/photo.png"
            alt="Portrait of Ibrahim Gamal"
            width={212}
            height={212}
            loading="eager"
            fetchPriority="high"
            className="absolute top-[-24px] left-[-40px] max-w-none"
          />
        </div>

        {/* On small screens the tag breaks at the "·" into two lines */}
        <p className="rounded-2xl border border-white bg-white/70 px-3.5 py-[7px] font-mono text-xs leading-[17px] font-medium text-ink sm:rounded-pill md:text-[13px]">
          <span className="block sm:inline">Senior UI/UX Designer</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">Design Engineer at Nagwa</span>
        </p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(2.75rem,5.84vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ink"
        >
          Designing is how I spend my days, and most of my{" "}
          <span className="text-brand">nights.</span>
        </h1>

        <p className="max-w-[620px] text-lg leading-normal text-muted md:text-xl">
          I research, design and build calm, accessible digital products, from
          the first question to the last line of code.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Pill href="#work" variant="primary">
            View my work
          </Pill>
          <Pill href="#contact">Get in touch</Pill>
        </div>
      </div>
    </section>
  );
}
