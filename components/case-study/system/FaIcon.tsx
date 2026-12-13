import type { CSSProperties } from "react";
import { FA_VIEWBOX, faDuotone, faRegular, faSolid } from "@/lib/fa-icons";

// A Font Awesome glyph from the Nagwa Design System case study, drawn as an
// inline SVG (paths in lib/fa-icons.ts). Nagwa's products use Font Awesome, so
// this page shows it; the rest of the site stays on Lucide.
//
// The colour comes from the text colour (currentColor). Duotone draws the soft
// layer at 40% of that colour and the main layer in full.
//
// `viewBox` crops the 50 x 50 box (the Scale row crops to the glyph itself).
// Decorative: hidden from screen readers; the group around the icons carries
// the text alternative.

type FaIconProps = {
  name: string;
  variant: "regular" | "solid" | "duotone";
  viewBox?: string;
  className?: string;
  style?: CSSProperties;
};

export function FaIcon({
  name,
  variant,
  viewBox = FA_VIEWBOX,
  className,
  style,
}: FaIconProps) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      {variant === "duotone" ? (
        <>
          <path d={faDuotone[name].soft} fillOpacity={0.4} />
          {faDuotone[name].main ? <path d={faDuotone[name].main} /> : null}
        </>
      ) : (
        <path d={(variant === "solid" ? faSolid : faRegular)[name]} />
      )}
    </svg>
  );
}
