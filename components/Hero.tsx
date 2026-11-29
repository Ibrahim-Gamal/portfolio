import Image, { getImageProps } from "next/image";
import { Pill } from "@/components/ui/Pill";

// Hero. Desktop: Figma node 12:3. Mobile (below 768px): Figma node 50:12.
// Afternoon sky for now; the sky will follow Cairo time in a later step.

// Soft blurred clouds. Each SVG already includes its blur, so the image is
// placed where Figma renders it. Positions and widths are % of the Figma
// frame (1440px desktop, 390px mobile) so they spread out the same way at
// any width. Each set only shows at its own breakpoint.
type Cloud = { src: string; w: number; h: number; left: number; top: number };

const desktopClouds: Cloud[] = [
  { src: "/images/hero/cloud-1.svg", w: 480, h: 180, left: -110, top: 230 },
  { src: "/images/hero/cloud-2.svg", w: 440, h: 170, left: 1050, top: 150 },
  { src: "/images/hero/cloud-3.svg", w: 360, h: 150, left: 230, top: 30 },
  { src: "/images/hero/cloud-4.svg", w: 520, h: 190, left: 870, top: 530 },
];

const mobileClouds: Cloud[] = [
  { src: "/images/hero/cloud-m1.svg", w: 264, h: 114, left: -92, top: 148 },
  { src: "/images/hero/cloud-m2.svg", w: 244, h: 104, left: 228, top: 88 },
  { src: "/images/hero/cloud-m3.svg", w: 284, h: 124, left: 168, top: 448 },
  { src: "/images/hero/cloud-m4.svg", w: 194, h: 94, left: 68, top: 18 },
];

function Clouds({
  clouds,
  frameWidth,
  className,
}: {
  clouds: Cloud[];
  frameWidth: number;
  className: string;
}) {
  return clouds.map((cloud) => (
    <Image
      key={cloud.src}
      src={cloud.src}
      alt=""
      aria-hidden="true"
      width={cloud.w}
      height={cloud.h}
      className={`pointer-events-none absolute h-auto max-w-none select-none ${className}`}
      style={{
        left: `${(cloud.left / frameWidth) * 100}%`,
        top: cloud.top,
        width: `${(cloud.w / frameWidth) * 100}%`,
      }}
    />
  ));
}

// Photo: each PNG includes the white ring and soft shadow, so it's larger
// than the circle and offset to line up with it. Mobile and desktop have
// their own export (different ring and shadow proportions), so we use
// <picture>: the browser downloads only the one that matches the screen.
function Photo() {
  const common = { alt: "Portrait of Ibrahim Gamal" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: "/images/hero/photo.png",
    width: 212,
    height: 212,
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: "/images/hero/photo-mobile.png",
    width: 184,
    height: 184,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <div className="relative size-[104px] shrink-0 md:size-[132px]">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} />
        <source srcSet={mobile} />
        {/* Plain <img> on purpose: getImageProps gives it the optimised
            srcSet (art direction, as in the Next.js docs) */}
        <img
          {...rest}
          alt={common.alt}
          className="absolute top-[-24px] left-[-40px] h-auto w-[184px] max-w-none md:w-[212px]"
        />
      </picture>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-linear-to-b from-sky-top via-sky-mid via-60% to-sky-bottom px-5 pt-[136px] pb-[72px] md:px-10 md:pt-[134px] md:pb-[140px]"
    >
      <Clouds clouds={mobileClouds} frameWidth={390} className="md:hidden" />
      <Clouds
        clouds={desktopClouds}
        frameWidth={1440}
        className="hidden md:block"
      />

      <div className="relative mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center md:gap-7">
        <Photo />

        {/* Mobile drops "at Nagwa" so the tag stays on one line (Figma).
            The size shrinks a touch on very narrow phones. */}
        <p className="rounded-pill border border-white bg-white/70 px-3 py-1.5 font-mono text-[clamp(0.625rem,2.95vw,0.71875rem)] leading-[15px] font-medium whitespace-nowrap text-ink md:px-3.5 md:py-[7px] md:text-[13px] md:leading-[17px]">
          Senior UI/UX Designer · Design Engineer
          <span className="hidden md:inline"> at Nagwa</span>
        </p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(2.25rem,11.3vw,2.75rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink md:text-[clamp(2.75rem,5.84vw,5.25rem)] md:leading-[1.02] md:text-balance"
        >
          Designing is how I spend my days, and most of my{" "}
          <span className="text-brand">nights.</span>
        </h1>

        <p className="max-w-[340px] text-[17px] leading-normal text-muted md:max-w-[620px] md:text-xl">
          I research, design and build calm, accessible digital products, from
          the first question to the last line of code.
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 pt-1.5 md:gap-3 md:pt-0">
          <Pill href="#work" variant="primary" size="hero">
            View my work
          </Pill>
          <Pill href="#contact" size="hero">
            Get in touch
          </Pill>
        </div>
      </div>
    </section>
  );
}
