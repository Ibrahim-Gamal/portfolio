"use client";

import { useAnimationsPaused } from "@/lib/animation-pause";
import { LOGO_FRAMES, type LogoFrameData } from "./logoFrames";

// The NovaStax logo as inline SVG. `LogoFrame` is one keyframe, still.
// `LogoLoader` stacks all seven and loops through them in CSS (see
// .nx-loader-frame in globals.css): the tilted book straightens, each book
// lifts in turn, and the sparkle follows. It is decoration, so it is hidden
// from screen readers; the text next to it says what it is.
export function LogoFrame({ frame }: { frame: LogoFrameData }) {
  const [top, right, bottom, left] = frame.inset;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${frame.w} ${frame.h}`}
      preserveAspectRatio="none"
      className="absolute block overflow-visible"
      style={{ inset: `${top}% ${right}% ${bottom}% ${left}%`, width: `${100 - left - right}%`, height: `${100 - top - bottom}%` }}
      fill="none"
    >
      {frame.paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} opacity={p.opacity} />
      ))}
    </svg>
  );
}

// Box with the logo's proportions (56 × 64); size it with a class.
export function LogoLoader({ className = "" }: { className?: string }) {
  const paused = useAnimationsPaused();
  return (
    <div
      aria-hidden="true"
      data-paused={paused}
      className={`relative aspect-[56/64] ${className}`}
    >
      {LOGO_FRAMES.map((frame, i) => (
        <div
          key={i}
          className="nx-loader-frame absolute inset-0"
          // Frame i starts its window at i × 0.35s of the 2.45s loop
          style={{ animationDelay: `${i === 0 ? 0 : -(7 - i) * 0.35}s` }}
        >
          <LogoFrame frame={frame} />
        </div>
      ))}
    </div>
  );
}
