import Image from "next/image";
import type { CSSProperties } from "react";

// The phone frame used across the NovaStax page: white screen, navy outside
// stroke, dynamic island, soft shadow. Everything is in `cqw` (a % of the
// phone's own width), so one component works at 104px or 300px. Size the
// phone from outside with a width class on `className`.
type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
  border?: number; // stroke as % of the width (2 in the hero, 1.67 elsewhere)
  preload?: boolean;
  rounded?: number; // corner radius as % of width
  shadow?: [number, number]; // shadow offset and blur, as % of width
  island?: boolean; // the dynamic island (phones have one, the iPad does not)
  fit?: boolean; // shrink the picture to sit inside the border, so the border never covers the status bar
};

export function Phone({
  src,
  width,
  height,
  alt,
  sizes,
  className = "",
  border = 1.667,
  preload,
  rounded = 12,
  shadow = [9.6, 19.2],
  island = true,
  fit = false,
}: Props) {
  return (
    <div className={`@container ${className}`}>
      <div
        className="relative overflow-hidden bg-[#101f38]"
        style={
          {
            borderRadius: `${rounded}cqw`,
            boxShadow: `0 ${shadow[0]}cqw ${shadow[1]}cqw 0 #0f1f382e`,
            aspectRatio: `${width} / ${height}`,
          } as CSSProperties
        }
      >
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          quality={90}
          preload={preload}
          // As in Figma: the picture fills the whole frame (the border is a
          // stroke drawn over its edges), so nothing is cropped.
          className="absolute max-w-none object-cover object-top"
          style={
            fit
              ? { left: `${border}cqw`, top: `${border}cqw`, width: `${100 - 2 * border}%`, height: `calc(100% - ${2 * border}cqw)` }
              : { inset: 0, width: "100%", height: "100%" }
          }
        />
        {/* The border is a ring drawn over the picture (not a CSS border), so
            there is no hairline gap between the border and the image at the
            rounded corners. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ borderRadius: `${rounded}cqw`, boxShadow: `inset 0 0 0 ${border}cqw #101f38` }}
        />
        {island && (
        <span
          aria-hidden="true"
          className="absolute bg-black"
          style={{
            left: "35.2cqw",
            top: "3.2cqw",
            width: "30cqw",
            height: "8.4cqw",
            borderRadius: "99px",
          }}
        />
        )}
      </div>
    </div>
  );
}
