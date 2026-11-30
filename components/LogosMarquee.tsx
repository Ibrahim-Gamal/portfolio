// Logos marquee. Desktop: Figma node 13:2. Mobile: Figma node 52:13.
// "Places I've designed for" and one slow, endless row of logos. Pure CSS.
//
// - The list is rendered twice inside one track; the track slides left by
//   half its width (one copy) every 40s, then repeats. Screen readers only
//   get the first copy; the second is aria-hidden.
// - Hover, focus inside the row, or the pause button stops it
//   (MarqueeTrack, PauseButton). Logos are in full colour, as in Figma.
// - Edges fade out with a CSS mask.
// - prefers-reduced-motion: no movement; the logos wrap, centred.
//
// Each logo is drawn at its desktop size and scaled down on mobile (Figma's
// mobile logos are exactly 0.72 of desktop), via the --s variable. Some
// logos are two files, or a crop of a bigger image, placed as in Figma.

import Image from "next/image";
import type { ReactNode } from "react";
import { MarqueeTrack } from "@/components/MarqueeTrack";
import { PauseButton } from "@/components/PauseButton";

const FILES = "/images/logos/";

// An SVG that fills its slot (the slot carries Figma's size and position).
function Svg({ file }: { file: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimise
    <img src={FILES + file} alt="" className="block size-full max-w-none" />
  );
}

function Png({
  file,
  width,
  height,
  className = "size-full object-cover",
}: {
  file: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src={FILES + file}
      alt=""
      width={width}
      height={height}
      loading="eager"
      className={`absolute max-w-none ${className}`}
    />
  );
}

type Logo = { name: string; width: number; height?: number; art: ReactNode };

const logos: Logo[] = [
  {
    name: "NovaStax",
    width: 146,
    art: (
      <div className="absolute top-[17px] left-0 flex items-center gap-[9.4px]">
        <div className="h-[30.18px] w-[31.12px]">
          <Svg file="novastax-mark.svg" />
        </div>
        <div className="h-[19.88px] w-[105.27px]">
          <Svg file="novastax-name.svg" />
        </div>
      </div>
    ),
  },
  {
    name: "Nagwa",
    width: 112,
    art: (
      <div className="absolute top-3 left-0 h-[39.42px] w-[111.62px]">
        <Svg file="nagwa.svg" />
      </div>
    ),
  },
  {
    name: "Ministry of Culture",
    width: 88,
    art: (
      <div className="absolute top-1 left-0 h-[55.56px] w-[87.84px]">
        <Png file="ministry-of-culture.png" width={176} height={111} />
      </div>
    ),
  },
  {
    name: "Ministry of Human Resources and Social Development",
    width: 179,
    art: (
      <div className="absolute top-[5px] left-0 h-[54px] w-[178.18px] overflow-hidden">
        <Png
          file="hrsd-logo.png"
          width={448}
          height={448}
          className="top-[-161.13%] left-[-12.52%] h-[414.57%] w-[125.64%]"
        />
      </div>
    ),
  },
  {
    name: "Accor",
    width: 92,
    height: 79,
    art: (
      <div className="absolute top-0 left-0 h-[78.3px] w-[91.48px]">
        <Png file="accor.png" width={184} height={157} />
      </div>
    ),
  },
  {
    name: "Al-Eyada",
    width: 97,
    art: (
      <div className="absolute top-3 left-0 h-10 w-[96.6px]">
        <div className="absolute inset-[25.87%_39.37%_25.88%_0]">
          <Svg file="al-eyada-1.svg" />
        </div>
        <div className="absolute inset-[0_0_0_62.96%]">
          <Svg file="al-eyada-2.svg" />
        </div>
      </div>
    ),
  },
  {
    name: "Ideoz",
    width: 107,
    art: (
      <div className="absolute top-[10px] left-0 h-[43.69px] w-[106.98px]">
        <Png
          file="ideoz.png"
          width={214}
          height={56}
          className="size-full object-contain"
        />
      </div>
    ),
  },
  {
    name: "Modern Skills",
    width: 130,
    art: (
      <div className="absolute top-3 left-0 h-[39.68px] w-[129.53px]">
        <Png file="modern-skills.png" width={260} height={80} />
      </div>
    ),
  },
  {
    name: "Legacy Properties",
    width: 135,
    art: (
      <>
        <div className="absolute top-4 left-0 h-[22.67px] w-[134.36px] overflow-hidden">
          <Png
            file="legacy.png"
            width={600}
            height={600}
            className="top-[-555.41%] left-[-57.2%] h-[1274.52%] w-[215.16%]"
          />
        </div>
        <div className="absolute top-[42.03px] left-[31.07px] h-[6.72px] w-[72.22px] overflow-hidden">
          <Png
            file="legacy.png"
            width={600}
            height={600}
            className="top-[-1606.06%] left-[-96.63%] h-[3031.82%] w-[293.4%]"
          />
        </div>
      </>
    ),
  },
  {
    name: "ROIA",
    width: 125,
    art: (
      <div className="absolute top-[14px] left-0 h-[35.24px] w-[124.87px]">
        <Svg file="roia.svg" />
      </div>
    ),
  },
  {
    // The Figma layer is only called "Gold S": real name still needed.
    name: "Gold S logo",
    width: 46,
    art: (
      <div className="absolute top-0.5 left-0 size-[59.67px]">
        <Png file="gold-s.png" width={120} height={120} />
      </div>
    ),
  },
];

function LogoList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 ${
        duplicate ? "motion-reduce:hidden" : ""
      }`}
    >
      {logos.map(({ name, width, height = 64, art }) => (
        <li
          key={name}
          // pr (not gap) so both copies end with the same space and the
          // 50% slide lines up exactly. 64px desktop, 40px mobile (Figma).
          className="pr-10 md:pr-16 motion-reduce:px-5"
        >
          <div
            role="img"
            aria-label={name}
            className="relative overflow-hidden"
            style={{
              width: `calc(${width}px * var(--s))`,
              height: `calc(${height}px * var(--s))`,
            }}
          >
            <div
              className="absolute top-0 left-0 origin-top-left [scale:var(--s)]"
              style={{ width, height }}
            >
              {art}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LogosMarquee() {
  return (
    <section
      id="logos"
      aria-labelledby="logos-title"
      className="pt-2 pb-12 md:pb-[72px]"
    >
      {/* The title line, with the pause button at its right end. The button
          is positioned so it doesn't make the line taller. */}
      <div className="relative mx-auto max-w-[1200px] px-5 md:px-10">
        <h2
          id="logos-title"
          className="text-center text-sm leading-[18px] text-muted md:text-[15px] md:leading-5"
        >
          Places I’ve designed for
        </h2>
        <div className="absolute inset-y-0 right-5 flex items-center md:right-10">
          <PauseButton />
        </div>
      </div>

      {/* Viewport: clips the track and fades both edges (56px mobile,
          200px desktop, as in Figma). The button is outside this group,
          so focusing it doesn't hold the row still after pressing play. */}
      <div className="group mt-5 overflow-hidden [--s:0.72] [mask-image:linear-gradient(to_right,transparent,black_56px,black_calc(100%-56px),transparent)] md:mt-7 md:[--s:1] md:[mask-image:linear-gradient(to_right,transparent,black_200px,black_calc(100%-200px),transparent)] motion-reduce:[mask-image:none]">
        <MarqueeTrack>
          <LogoList />
          <LogoList duplicate />
        </MarqueeTrack>
      </div>
    </section>
  );
}
