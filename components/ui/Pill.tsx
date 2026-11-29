import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

// Pill button (Figma: "Pill / primary" and "Pill / secondary").
// It's a link (<a>) because every pill on the site goes somewhere.
// external = opens in a new tab, with Lucide's ArrowUpRight and a
// screen-reader hint.

type PillProps = {
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  children: ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-brand text-white hover:bg-brand-strong",
  secondary: "bg-surface text-ink hover:bg-line",
};

export function Pill({
  href,
  variant = "secondary",
  external = false,
  children,
  className = "",
}: PillProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-1.5 rounded-pill border-[1.5px] border-ink px-[22px] py-3 text-[15px] leading-5 font-medium whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {external && (
        <>
          {/* 16px next to 15px text; absoluteStrokeWidth keeps the stroke
              at exactly 1.5px, matching the pill border (CLAUDE.md: Icons) */}
          <ArrowUpRight
            aria-hidden="true"
            size={16}
            strokeWidth={1.5}
            absoluteStrokeWidth
            className="shrink-0"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
