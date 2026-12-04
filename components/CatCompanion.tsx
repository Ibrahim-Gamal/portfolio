"use client";

// The cat companion (Figma "Cat companion", 19:28; peeking art 5:11).
//
// While the header is on screen the cat sits on its Resume button (see
// ResumeWithCat). As soon as the header has scrolled off the screen, the
// same cat peeks in from the bottom right edge and stays. It tucks away
// again when you scroll back up to the header, and when
// the night-sky Contact section comes up: there it would cover the text, a
// dark cat barely shows, and another cat already sleeps on the divider.
//
// - It is now a "Back to top" button (Ibrahim's call): click, Enter or Space
//   scrolls to the top of the page. The drawing inside is aria-hidden; the
//   button has the label. Only the cat itself takes clicks (plus a few px
//   around it), so it never covers other controls. While tucked away it is
//   `invisible`, so it can't be clicked or tabbed to. No close button.
// - 84px wide on desktop (Figma), 56px on small screens.
// - prefers-reduced-motion: it appears and disappears without sliding.
//
// Temporary SVG art until the final dotLottie file.

import { useEffect, useState } from "react";

// One piece of the drawing. `inset` is its position inside the 84 × 56.6
// frame, as in Figma (top right bottom left).
function Part({ file, inset }: { file: string; inset: string }) {
  return (
    <div className="absolute" style={{ inset }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG */}
      <img
        src={`/images/cat/${file}.svg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 block size-full max-w-none"
      />
    </div>
  );
}

export function CatCompanion() {
  const [pastHeader, setPastHeader] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const header = document.getElementById("site-header");
    const contact = document.getElementById("contact");
    if (!header) return;

    // IntersectionObserver tells us when these enter or leave the screen.
    const headerObserver = new IntersectionObserver(([entry]) =>
      setPastHeader(!entry.isIntersecting),
    );
    headerObserver.observe(header);

    // The bottom 25% of the screen is ignored, so the cat stays until the
    // night sky is clearly on screen.
    const contactObserver = new IntersectionObserver(
      ([entry]) => setAtContact(entry.isIntersecting),
      { rootMargin: "0px 0px -25% 0px" },
    );
    if (contact) contactObserver.observe(contact);

    return () => {
      headerObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  const peeking = pastHeader && !atContact;

  // Smooth scroll, or an instant jump when the visitor asks for less motion.
  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      data-cat-companion={peeking ? "peeking" : "hidden"}
      // translate-y-[110%] puts the whole cat (ears too) below the edge.
      // "invisible" is delayed by the transition, so it slides out first.
      className={`fixed right-3 bottom-0 z-20 block aspect-[84/56.61] w-14 cursor-pointer rounded-t-[20px] transition-[translate,visibility] duration-500 select-none motion-reduce:transition-none md:right-8 md:w-[84px] ${
        peeking
          ? // ease-out: it rises straight into its place, with no overshoot
            // (a bounce would lift it off the edge and show a gap under it)
            "visible translate-y-0 ease-out"
          : "invisible translate-y-[110%] ease-in"
      }`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Ears (each SVG is a little larger than its box, for the stroke) */}
        <Part file="peek-ear-left" inset="14.52% 53.18% 37.85% 25.28%" />
        <Part file="peek-ear-right" inset="14.52% 27.29% 39.53% 51.88%" />
        <Part file="peek-body" inset="34.38% 18.88% 0 17.71%" />
        {/* Eyes, pupils, nose */}
        <Part file="peek-eye" inset="58.44% 56.43% 27.19% 33.85%" />
        <Part file="peek-eye" inset="58.44% 35.3% 27.19% 54.98%" />
        <Part file="peek-pupil" inset="60% 58.97% 33.12% 36.38%" />
        <Part file="peek-pupil" inset="60% 37.83% 33.12% 57.52%" />
        <Part file="peek-nose" inset="76.56% 48.61% 19.53% 47.16%" />
        {/* Paws on the screen edge */}
        <Part file="peek-paw" inset="89.06% 63.41% -4.69% 15.46%" />
        <Part file="peek-paw" inset="89.06% 16.91% -4.69% 61.96%" />
      </span>
    </button>
  );
}
