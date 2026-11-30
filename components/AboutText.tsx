"use client";

// About text with a typing effect: the first paragraph types itself out
// when it scrolls into view, then the second one fades in.
//
// - No layout jump: the whole paragraph is always on the page. Letters that
//   aren't "typed" yet are just transparent, so the text takes its full
//   space from the start.
// - Screen readers always get the complete text (transparent text is still
//   read); the blinking cursor is aria-hidden.
// - prefers-reduced-motion, or already on screen when the page loads: the
//   text is simply shown, no typing.

import { useEffect, useRef, useState } from "react";

const first =
  "I’m Ibrahim, a designer with a computer science background, based in Cairo. I care about the quiet details that make a product feel effortless: clear flows, accessible interfaces and motion that feels natural.";
const second =
  "At Nagwa, I design for students and teachers, and help bring our design system to life in code. Outside of work, you’ll usually find me exploring a new tool, or looking up at the sky.";

const MS_PER_CHARACTER = 18;

export function AboutText() {
  const ref = useRef<HTMLDivElement>(null);
  // How many characters of the first paragraph are visible.
  // Starts complete, so the server-rendered page shows all the text.
  const [typed, setTyped] = useState(first.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    // Below the fold: hide the text, then type it when it comes into view.
    setTyped(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setTyping(true);
        const start = performance.now();
        const step = (now: number) => {
          const count = Math.min(
            first.length,
            Math.floor((now - start) / MS_PER_CHARACTER),
          );
          setTyped(count);
          if (count < first.length) {
            frame = requestAnimationFrame(step);
          } else {
            setTyping(false);
          }
        };
        frame = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const done = typed >= first.length;

  return (
    <div ref={ref} className="flex flex-col gap-5">
      <p className="text-[19px] leading-normal text-ink md:text-[22px] md:leading-[1.55]">
        {first.slice(0, typed)}
        {typing && (
          <span
            aria-hidden="true"
            className="ml-px inline-block h-[1.05em] w-[2px] animate-pulse bg-brand align-[-0.15em]"
          />
        )}
        <span className="text-transparent">{first.slice(typed)}</span>
      </p>
      <p
        className={`text-base leading-[1.6] text-muted transition-opacity duration-700 ease-out md:text-lg ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        {second}
      </p>
    </div>
  );
}
