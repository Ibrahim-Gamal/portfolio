import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

// Link cards in "Selected work" (Figma 274:38 Behance, 274:46 All work; mobile
// 274:142 and 274:150): a mono label, a big word, one line, and a white circle
// button with the arrow. Same structure for both; only the colour, the words
// and the arrow direction change.
//
// Sizes: from 768px everything is in cqw of the card (design: 363 × 289, the
// numbers below are the Figma pixels at that size), so the card scales like a
// picture; the label and description have a floor so they stay readable. Below
// 768px it is the 350 × 190 mobile design, in px.
//
// Motion (same family as the project cards): the card lifts 4px on hover and
// focus (desktop), and the arrow circle nudges 3px in the arrow's direction
// (160ms). Both are off with prefers-reduced-motion.

type LinkCardProps = {
  href: string;
  label: string;
  word: string;
  description: string;
  tone: "blue" | "ink"; // #1769FF or #0E1A2B
  arrow: "up-right" | "right";
  external?: boolean; // opens in a new tab
  ariaLabel: string;
  // "wide": the full-width card on /work (Figma 319:153, 1120 × 289 from 768px).
  // Everything keeps its Figma pixel size instead of scaling with the card.
  wide?: boolean;
};

export function LinkCard({
  href,
  label,
  word,
  description,
  tone,
  arrow,
  external = false,
  ariaLabel,
  wide = false,
}: LinkCardProps) {
  const className =
    `group/card block rounded-[20px] focus-visible:outline-offset-4 ${wide ? "md:rounded-[18.396px]" : "md:rounded-[5.07cqw]"}`;
  const body = (
    <div
      className={`relative h-[190px] overflow-hidden rounded-[20px] text-white transition-[translate,box-shadow] duration-300 ease-out ${wide ? "md:h-[289.082px] md:rounded-[18.396px]" : "md:aspect-[552/440] md:h-auto md:rounded-[5.07cqw]"} md:group-hover/card:-translate-y-1 md:group-hover/card:shadow-[0_16px_40px_-16px_rgb(13_38_89/0.25)] md:group-focus-visible/card:-translate-y-1 motion-reduce:transition-none motion-reduce:md:group-hover/card:translate-y-0 motion-reduce:md:group-focus-visible/card:translate-y-0 ${
        tone === "blue" ? "bg-[#1769ff]" : "bg-ink"
      }`}
    >
      {/* Contrast (Figma values, flagged in NOTES.md): white on #1769FF is
          4.7:1; the label (70% white) is 3.1:1 and the description (75%) is
          3.3:1 on the blue card, below AA. On the ink card all pass. */}
      <p className={`absolute top-[22px] left-[22px] font-mono text-[13px] leading-normal text-white/70 ${wide ? "md:top-7 md:left-7 md:text-[13px]" : "md:top-[7.72cqw] md:left-[7.72cqw] md:text-[max(11px,3.58cqw)]"}`}>
        {label}
      </p>
      <p
        aria-hidden="true"
        className={`absolute top-[63px] left-[22px] font-display text-[44px] leading-normal font-semibold tracking-[-0.03em] whitespace-nowrap ${wide ? "md:top-[101px] md:left-7 md:text-[60px]" : "md:top-[27.85cqw] md:left-[7.72cqw] md:text-[16.54cqw]"}`}
      >
        {word}
      </p>
      <p className={`absolute bottom-[22px] left-[22px] max-w-[calc(100%-110px)] text-[15px] leading-[1.25] text-white/75 md:bottom-auto md:leading-normal ${wide ? "md:top-[235.08px] md:left-7 md:max-w-none md:text-[15px]" : "md:top-[81.32%] md:left-[7.72cqw] md:max-w-[calc(100%-26cqw)] md:text-[max(12px,4.14cqw)]"}`}>
        {description}
      </p>
      {/* White circle with the arrow. The circle nudges in the arrow's direction. */}
      <span
        aria-hidden="true"
        className={`absolute right-[22px] bottom-[22px] flex size-[52px] items-center justify-center rounded-full bg-white text-ink transition-[translate] duration-160 ease-out ${wide ? "md:right-7 md:bottom-7" : "md:right-[7.72cqw] md:bottom-[7.72cqw] md:size-[max(40px,14.34cqw)]"} motion-reduce:transition-none ${
          arrow === "right"
            ? "motion-safe:group-hover/card:translate-x-[3px] motion-safe:group-focus-visible/card:translate-x-[3px]"
            : "motion-safe:group-hover/card:translate-x-[3px] motion-safe:group-hover/card:-translate-y-[3px] motion-safe:group-focus-visible/card:translate-x-[3px] motion-safe:group-focus-visible/card:-translate-y-[3px]"
        }`}
      >
        {/* The Lucide up-right arrow, turned 45 degrees to point right for "All work" */}
        <ArrowUpRight
          strokeWidth={1.5}
          absoluteStrokeWidth
          className={`size-[22px] ${wide ? "" : "md:size-[max(18px,6.07cqw)]"} ${arrow === "right" ? "rotate-45" : ""}`}
        />
      </span>
    </div>
  );

  return (
    <div className="@container">
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={className}
        >
          {body}
        </a>
      ) : (
        <Link href={href} aria-label={ariaLabel} className={className}>
          {body}
        </Link>
      )}
    </div>
  );
}
