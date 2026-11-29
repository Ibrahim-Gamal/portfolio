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
    <span className={className}>
      <time>{time ?? "--:--"}</time> local time
    </span>
  );
}
