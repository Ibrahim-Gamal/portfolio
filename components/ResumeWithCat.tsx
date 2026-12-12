"use client";

import Image from "next/image";
import { useState } from "react";
import { Pill } from "@/components/ui/Pill";
import { links } from "@/lib/links";

// Resume pill with the cat on it. Used in the header and again in the open
// mobile menu (Figma shows the cat there too).
//
// - Small screens (below 768px): one 48px cat, always awake (Figma 55:22).
// - Desktop: 64px cat that sleeps (48:12) and wakes up (19:51) when the pill
//   or the cat itself is hovered, or the pill gets keyboard focus. "group"
//   is what lets the cat react to hover on anything inside this wrapper.
//
// After the pill is clicked (the resume opens in a new tab), the cat goes back
// to sleep: when you return to the site the pointer still rests on the pill,
// and the clicked link still has focus, which would keep the cat awake. So a
// click puts it to sleep until the pointer leaves the pill (or focus leaves).
// Keyboard focus wakes it only for real keyboard focus (:focus-visible), not
// for a mouse click.
//
// Moves to the cat companion component in a later step.
export function ResumeWithCat() {
  const [clicked, setClicked] = useState(false);
  const wake = clicked
    ? ""
    : "group-hover:opacity-100 group-has-[:focus-visible]:opacity-100";
  const sleepFade = clicked
    ? ""
    : "group-hover:opacity-0 group-has-[:focus-visible]:opacity-0";
  return (
    <div
      className="group relative"
      onClick={() => setClicked(true)}
      onPointerLeave={() => setClicked(false)}
      onBlur={() => setClicked(false)}
    >
      <Pill href={links.resume} size="nav" external>
        Resume
      </Pill>
      {/* ride-on-pill: the cat moves with the pill when it lifts on hover
          or sinks when pressed (globals.css) */}
      <div
        aria-hidden="true"
        className="ride-on-pill absolute top-[-24.3px] left-[27px] w-12 select-none md:top-[-33.4px] md:left-[24px] md:w-16"
      >
        {/* Mobile: its own 48px drawing, strokes scaled by hand so lines
            stay crisp at this size (CLAUDE.md). */}
        <Image
          src="/images/hero/cat-awake-48.svg"
          alt="" aria-hidden="true"
          width={48}
          height={29}
          className="h-auto w-full md:hidden"
        />

        {/* Desktop: sleeping, crossfades to awake on hover / focus */}
        <Image
          src="/images/hero/cat-sleeping.svg"
          alt="" aria-hidden="true"
          width={64}
          height={38}
          className={`hidden h-auto w-full transition-opacity duration-200 ${sleepFade} motion-reduce:transition-none md:block`}
        />
        <Image
          src="/images/hero/cat-awake.svg"
          alt="" aria-hidden="true"
          width={64}
          height={38}
          className={`absolute inset-0 hidden h-auto w-full opacity-0 transition-opacity duration-200 ${wake} motion-reduce:transition-none md:block`}
        />
      </div>
    </div>
  );
}
