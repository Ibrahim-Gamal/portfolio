"use client";

import { Pause, Play } from "lucide-react";
import {
  setAnimationsPaused,
  useAnimationsPaused,
} from "@/lib/animation-pause";

// Round 36px button that pauses or plays the moving parts of the site
// (WCAG 2.2.2), in the same style as the mobile menu button. Hidden with
// reduced motion, because nothing moves then.
export function PauseButton() {
  const paused = useAnimationsPaused();
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      aria-label={paused ? "Play animation" : "Pause animation"}
      onClick={() => setAnimationsPaused(!paused)}
      className="pressable flex size-9 items-center justify-center rounded-pill border-[1.5px] border-ink bg-surface text-ink hover:bg-sky-mid active:bg-sky-mid motion-reduce:hidden"
    >
      <Icon aria-hidden="true" size={16} strokeWidth={1.5} absoluteStrokeWidth />
    </button>
  );
}
