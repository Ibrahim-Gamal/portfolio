import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { faDeco } from "@/lib/fa-deco";

// Chapter bands (Figma "Chapter 1 / 2 / 3": 119:77, 120:22, 122:5059 desktop,
// 197:133, 197:909, 197:2092 mobile): a full-width colour band with a white
// "Chapter N" pill, a big title and (chapters 2 and 3) one line of intro.
//
// The shapes in the background are DECORATION ONLY: they sit in an
// aria-hidden layer behind the text, at low opacity, and never take clicks.
// They are the Font Awesome glyphs from Figma (Nagwa's icon set), as outlined
// SVG paths in lib/fa-deco.ts, turned upright and rotated again here. The rest
// of the site uses Lucide; the case study uses the real glyphs on purpose.

const N = "/images/work/nagwa/";

type Place = {
  // Box from Figma (the rotated bounding box), anchored by left or right
  left?: number;
  right?: number;
  top: number;
  w: number;
  h: number;
  rotate?: number;
  opacity: number; // white at this opacity
};

// The size each glyph has in the desktop design (in px). A shape's `size`
// scales the glyph against it, so the mobile shapes are the same glyphs, smaller.
const DESKTOP_SIZE: Record<string, number> = {
  palette: 64,
  ruler: 74,
  star: 57,
  puzzle: 70,
  cubes: 50,
  shapes: 53,
  layers: 87,
  code: 70,
  graduationCap: 51,
  pencil: 83,
  rocket: 74,
};

type Shape =
  | ({ kind: "icon"; icon: keyof typeof faDeco; size: number } & Place)
  | ({ kind: "text"; text: string; size: number } & Place);

type Chapter = {
  n: number;
  title: string;
  intro?: string;
  colour: string; // CSS variable of the band colour
  desktop: Shape[];
  mobile: Shape[];
};

const CHAPTERS: Record<1 | 2 | 3, Chapter> = {
  1: {
    n: 1,
    title: "Foundations",
    colour: "var(--cs-pink)",
    desktop: [
      { kind: "text", text: "π", size: 80, left: 20.04, top: 22, w: 68.87, h: 104.3, rotate: 12, opacity: 0.33 },
      { kind: "text", text: "Aa", size: 70, left: 60, top: 158, w: 88, h: 76, opacity: 0.31 },
      { kind: "text", text: "ض", size: 63, right: 119.1, top: 13.45, w: 90.86, h: 80.45, rotate: -3, opacity: 0.4 },
      { kind: "icon", icon: "palette", size: 64, right: 37.7, top: 131.09, w: 72.28, h: 72.28, rotate: -8, opacity: 0.28 },
      { kind: "icon", icon: "ruler", size: 74, right: 186, top: 191, w: 74, h: 74, opacity: 0.24 },
      { kind: "icon", icon: "star", size: 57, right: 16, top: 5, w: 73.91, h: 67.42, rotate: 10, opacity: 0.35 },
    ],
    mobile: [
      { kind: "icon", icon: "palette", size: 46, right: 26, top: 14, w: 52, h: 52, rotate: 10, opacity: 0.28 },
      { kind: "text", text: "Aa", size: 48, right: 6, top: 87, w: 54, h: 53, rotate: -6, opacity: 0.31 },
      { kind: "icon", icon: "star", size: 38, right: 98, top: 142, w: 42, h: 38, rotate: -10, opacity: 0.35 },
    ],
  },
  2: {
    n: 2,
    title: "Components",
    intro:
      "Built the way products are built: small pieces that combine into bigger ones, all the way up to the screens people use every day.",
    colour: "var(--cs-blue)",
    desktop: [
      { kind: "icon", icon: "puzzle", size: 70, left: 27.84, top: 53, w: 81.09, h: 81.09, rotate: 10, opacity: 0.32 },
      { kind: "icon", icon: "cubes", size: 50, left: 60, top: 214.9, w: 60.61, h: 60.61, rotate: -14, opacity: 0.41 },
      { kind: "icon", icon: "shapes", size: 53, right: 145.75, top: 31.18, w: 64.25, h: 64.25, rotate: -14, opacity: 0.31 },
      { kind: "text", text: "√x", size: 68, right: 28.2, top: 173.24, w: 81.81, h: 84.71, rotate: -2, opacity: 0.3 },
      { kind: "text", text: "+", size: 87, right: 217.7, top: 235, w: 60.41, h: 109.89, rotate: 10, opacity: 0.28 },
      { kind: "icon", icon: "layers", size: 87, right: -6.15, top: -1, w: 98.26, h: 98.26, rotate: 8, opacity: 0.31 },
    ],
    mobile: [
      { kind: "icon", icon: "puzzle", size: 46, right: 22, top: 8, w: 52, h: 52, rotate: 12, opacity: 0.32 },
      { kind: "icon", icon: "cubes", size: 38, right: 26, top: 294, w: 44, h: 44, rotate: -14, opacity: 0.41 },
      { kind: "text", text: "√x", size: 36, right: 105, top: 300, w: 45, h: 45, rotate: -2, opacity: 0.3 },
    ],
  },
  3: {
    n: 3,
    title: "From Sketch, to Figma, to code",
    intro:
      "The system only counts if it’s what people actually build with. So it moved twice: into every product’s design files, then into the codebase.",
    colour: "var(--cs-green)",
    desktop: [
      { kind: "icon", icon: "code", size: 70, left: 27.84, top: 53, w: 89.96, h: 82.66, rotate: 10, opacity: 0.29 },
      { kind: "text", text: "</>", size: 91, left: 52.4, top: 198, w: 127.31, h: 117.1, rotate: 4, opacity: 0.29 },
      { kind: "icon", icon: "graduationCap", size: 51, right: 152.6, top: 45, w: 64.53, h: 58.58, rotate: 8, opacity: 0.41 },
      { kind: "icon", icon: "pencil", size: 83, right: 27.8, top: 176, w: 93.74, h: 93.74, rotate: 8, opacity: 0.31 },
      { kind: "text", text: "{ }", size: 84, right: 172.7, top: 226.7, w: 87.34, h: 110.32, rotate: -8, opacity: 0.3 },
      { kind: "icon", icon: "rocket", size: 74, right: 6.7, top: 5, w: 83.58, h: 83.58, rotate: 8, opacity: 0.25 },
    ],
    mobile: [
      { kind: "icon", icon: "code", size: 50, right: 16, top: 8, w: 58, h: 53, rotate: 10, opacity: 0.29 },
      { kind: "text", text: "{ }", size: 40, right: 28, top: 326, w: 42, h: 51, rotate: -8, opacity: 0.3 },
      { kind: "icon", icon: "rocket", size: 34, right: 113, top: 332, w: 37, h: 37, rotate: 8, opacity: 0.25 },
    ],
  },
};

function FaDeco({
  name,
  scale,
}: {
  name: keyof typeof faDeco;
  scale: number;
}) {
  const g = faDeco[name];
  return (
    <svg
      viewBox={g.viewBox}
      width={g.w * scale}
      height={g.h * scale}
      fill="currentColor"
      focusable="false"
    >
      <path d={g.d} />
    </svg>
  );
}

function ShapeView({ shape }: { shape: Shape }) {
  const style: CSSProperties = {
    left: shape.left,
    right: shape.right,
    top: shape.top,
    width: shape.w,
    height: shape.h,
    color: `rgb(255 255 255 / ${shape.opacity})`,
  };
  return (
    <span className="absolute flex items-center justify-center" style={style}>
      <span
        className="flex items-center justify-center"
        style={{ rotate: shape.rotate ? `${shape.rotate}deg` : undefined }}
      >
        {shape.kind === "icon" ? (
          <FaDeco name={shape.icon} scale={shape.size / DESKTOP_SIZE[shape.icon]} />
        ) : (
          <span
            className="font-display leading-none font-semibold whitespace-nowrap"
            style={{ fontSize: shape.size }}
          >
            {shape.text}
          </span>
        )}
      </span>
    </span>
  );
}

function Deco({ chapter }: { chapter: Chapter }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none"
    >
      {/* Mobile set */}
      <div className="absolute inset-0 md:hidden">
        {chapter.mobile.map((shape, i) => (
          <ShapeView key={i} shape={shape} />
        ))}
      </div>
      {/* Desktop set, with the two soft circles */}
      <div className="absolute inset-0 hidden md:block">
        {chapter.desktop.map((shape, i) => (
          <ShapeView key={i} shape={shape} />
        ))}
        <Image
          src={N + "ellipse-soft.svg"}
          alt="" aria-hidden="true"
          width={260}
          height={260}
          className="absolute -right-[60px] size-[260px] max-w-none"
          style={{ top: chapter.n === 1 ? 158 : 230 }}
        />
        <Image
          src={N + "ellipse-dashed.png"}
          alt="" aria-hidden="true"
          width={90}
          height={90}
          className="absolute -top-[30px] -left-[30px] size-[90px] max-w-none"
        />
      </div>
    </div>
  );
}

export function ChapterBand({ chapter }: { chapter: 1 | 2 | 3 }): ReactNode {
  const c = CHAPTERS[chapter];
  const id = `chapter-${c.n}-title`;

  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden px-5 py-14 text-white md:px-10 md:py-[88px]"
      style={{ backgroundColor: c.colour }}
    >
      <Deco chapter={c} />
      <Reveal className="relative mx-auto flex max-w-[1120px] flex-col items-start gap-6 md:gap-3">
        <div className="flex w-full items-center gap-4">
          <p
            className="rounded-pill bg-surface px-3 py-[5px] font-mono text-[12.5px] leading-[normal] font-medium"
            style={{ color: c.colour }}
          >
            Chapter {c.n}
          </p>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-white/30 md:block"
          />
        </div>
        <h2
          id={id}
          className="font-display text-[32px] leading-none font-semibold tracking-[-0.04em] md:text-[64px]"
        >
          {c.title}
        </h2>
        {c.intro ? (
          <p className="max-w-[720px] text-xl leading-normal text-white/90">
            {c.intro}
          </p>
        ) : null}
      </Reveal>
    </section>
  );
}
