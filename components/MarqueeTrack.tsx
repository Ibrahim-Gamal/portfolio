"use client";

import type { ReactNode } from "react";
import { useAnimationsPaused } from "@/lib/animation-pause";

// The sliding part of the logos marquee. It is the only piece that needs to
// run in the browser, to follow the pause button; the logos themselves stay
// server-rendered and are passed in as children. It pauses on hover, on
// focus inside the row, and when the visitor has pressed pause.
export function MarqueeTrack({ children }: { children: ReactNode }) {
  const paused = useAnimationsPaused();

  return (
    <div
      data-paused={paused}
      className="flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] data-[paused=true]:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center"
    >
      {children}
    </div>
  );
}
