"use client";

// Reveal on scroll: the content fades in and slides up 24px the first time
// it comes into view. Used around sections and cards.
//
// Safe by default:
// - The server sends the content fully visible. Only after the page loads in
//   the browser are below-the-fold elements hidden, ready to be revealed, so
//   nothing is ever stuck invisible if JavaScript fails.
// - Anything already on screen when the page loads is left alone (no flash).
// - prefers-reduced-motion: nothing is hidden or animated.
//
// IntersectionObserver is the browser feature that tells us when an element
// enters the screen; each element is revealed once, then stops watching.

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number; // ms, for staggering items in a row
  className?: string;
};

type State = "static" | "waiting" | "revealed";

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("static");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already visible on load: leave it as is.
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("revealed");
          observer.disconnect();
        }
      },
      // Start a little before the element is fully in view
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "waiting"
      ? "translate-y-6 opacity-0"
      : state === "revealed"
        ? "translate-y-0 opacity-100 transition-[opacity,translate] duration-700 ease-out"
        : "";

  return (
    <div
      ref={ref}
      className={`${motion} ${className}`}
      style={state === "revealed" && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
