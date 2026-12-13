"use client";

// Live local time in Cairo, e.g. "16:43 local time". Updates every 15s.
//
// The server can't know the visitor's "now" at the moment they look, so the
// time is filled in after the page loads in the browser (useEffect). Until
// then a placeholder keeps the same width, so nothing jumps.

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function CairoTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    // Until the browser has the time, the line is invisible and hidden from
    // screen readers (it keeps its size, so nothing jumps when it appears).
    <span
      className={`${className}${time ? "" : " invisible"}`}
      aria-hidden={time ? undefined : true}
    >
      <time>{time ?? "00:00"}</time> local time
    </span>
  );
}
