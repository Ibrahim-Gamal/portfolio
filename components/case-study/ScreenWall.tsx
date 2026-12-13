"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useAnimationsPaused } from "@/lib/animation-pause";

// The drifting wall of app screens (docs/case-study-motion.md, section 8).
// The movement itself is plain CSS. This small script only does two cheap
// things: load the images shortly before the wall appears (screens that
// start outside the wall would otherwise pop in late), and pause the
// movement while the wall is off screen. It also stops while the pointer is
// on a screen (not in the gaps between them), on focus inside the wall, and
// with the pause button.
//
// Sizes: 168px columns with 20px gaps on desktop, growing with the window
// above 1440px so the wall always reaches both edges; 112px and 12px on
// mobile. The wall is wider than the screen and centred, so the outer
// columns are cut off, as in Figma.
export function ScreenWall({
  columns,
  figmaFrame = false,
  fullHeight = [],
}: {
  columns: string[][];
  // NovaStax draws each screen like Figma: the picture is 168x364 at the top
  // of a 168x373 frame (white below), under a 2px ring. `fullHeight` lists
  // pictures that were cropped to fill the whole frame.
  figmaFrame?: boolean;
  fullHeight?: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const paused = useAnimationsPaused();

  useEffect(() => {
    const wall = ref.current;
    if (!wall) return;

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        loader.disconnect();
      },
      { rootMargin: "600px" },
    );
    const player = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    loader.observe(wall);
    player.observe(wall);

    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={paused || !visible}
      className="group flex h-[620px] justify-center gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_140px,black_calc(100%-140px),transparent)] md:h-[980px] md:gap-[max(20px,1.39vw)] md:[mask-image:linear-gradient(to_bottom,transparent,black_220px,black_calc(100%-220px),transparent)]"
    >
      {columns.map((screens, col) => {
        const odd = col % 2 === 0; // 1st, 3rd, 5th, 7th column
        return (
          // Mobile shows the first four columns only
          <div
            key={col}
            className={`w-[112px] shrink-0 md:w-[max(168px,11.67vw)] ${col > 3 ? "hidden md:block" : ""} ${odd ? "-mt-[90px] md:-mt-[120px]" : "-mt-[10px] md:-mt-5"}`}
          >
            <div
              className={`group-focus-within:[animation-play-state:paused] [@media(hover:hover)]:group-has-[img:hover]:[animation-play-state:paused] group-data-[paused=true]:[animation-play-state:paused] ${odd ? "motion-safe:animate-drift-up" : "motion-safe:animate-drift-down"}`}
            >
              {/* The second copy makes the loop seamless; it is hidden
                  when motion is reduced. Spacing is a margin on each
                  screen so both halves are exactly the same height. */}
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className={copy === 1 ? "motion-reduce:hidden" : undefined}
                >
                  {screens.map((src) =>
                    figmaFrame ? (
                      <div
                        key={src}
                        className="@container mb-3 aspect-[390/844] w-full md:mb-[max(20px,1.39vw)]"
                      >
                        {/* The ring is drawn on the inner layer: cqw is measured
                            against an ancestor container, so it has to sit
                            inside the @container above, not on it. */}
                        <div
                          className="relative size-full overflow-hidden rounded-xl bg-white md:rounded-[18px]"
                          style={{ boxShadow: "0 0 0 1.19cqw #101f38" }}
                        >
                          <Image
                            src={src}
                            alt="" aria-hidden="true"
                            width={fullHeight.includes(src) ? 1024 : 1170}
                            height={fullHeight.includes(src) ? 4096 : 2532}
                            sizes="(min-width: 1440px) 12vw, (min-width: 768px) 168px, 112px"
                            quality={90}
                            loading={near ? "eager" : "lazy"}
                            className="absolute inset-0 h-full w-full object-cover object-top"
                          />
                        </div>
                      </div>
                    ) : (
                      <Image
                        key={src}
                        src={src}
                        alt="" aria-hidden="true"
                        width={336}
                        height={747}
                        sizes="(min-width: 1440px) 12vw, (min-width: 768px) 168px, 112px"
                        quality={90}
                        loading={near ? "eager" : "lazy"}
                        className="mb-3 aspect-[168/373] h-auto w-full rounded-xl border border-ink/90 object-cover md:mb-[max(20px,1.39vw)] md:rounded-[18px] md:border-[1.5px]"
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
