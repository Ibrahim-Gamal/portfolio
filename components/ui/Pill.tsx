import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

// Pill button (Figma: "Pill / primary" and "Pill / secondary").
// It's a link (<a>) because every pill on the site goes somewhere.
// external = opens in a new tab, with Lucide's ArrowUpRight and a
// screen-reader hint.

type PillProps = {
  href: string;
  variant?: "primary" | "secondary";
  // Sizes from Figma. Below 768px (md) some pills change size:
  // - default: 15px text, 22px × 12px padding everywhere
  // - nav:     smaller on mobile (14px text, 14px × 8px), default from md
  // - hero:    a little taller on mobile (20px × 13px), default from md
  size?: "default" | "nav" | "hero";
  external?: boolean;
  // Show the ↗ icon. On by default for external links; the email pill
  // shows it too without opening a new tab.
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-brand text-white hover:bg-brand-strong",
  secondary: "bg-surface text-ink hover:bg-line",
};

const desktopSize = "md:px-[22px] md:py-3 md:text-[15px] md:leading-5";
const sizes = {
  default: "px-[22px] py-3 text-[15px] leading-5",
  nav: `px-3.5 py-2 text-sm leading-[18px] ${desktopSize}`,
  hero: `px-5 py-[13px] text-[15px] leading-5 ${desktopSize}`,
};

// absoluteStrokeWidth keeps the stroke at exactly 1.5px at any icon size,
// matching the pill border (CLAUDE.md: Icons). Lucide works out the stroke
// from the `size` prop, so a pill whose icon changes size gets one icon per
// breakpoint instead of resizing a single one with CSS.
function Arrow({ size, className = "" }: { size: number; className?: string }) {
  return (
    <ArrowUpRight
      aria-hidden="true"
      size={size}
      strokeWidth={1.5}
      absoluteStrokeWidth
      className={`shrink-0 ${className}`}
    />
  );
}

export function Pill({
  href,
  variant = "secondary",
  size = "default",
  external = false,
  arrow = external,
  children,
  className = "",
}: PillProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-1.5 rounded-pill border-[1.5px] border-ink font-medium whitespace-nowrap transition-colors duration-200 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
      {arrow &&
        (size === "nav" ? (
          <>
            <Arrow size={15} className="md:hidden" />
            <Arrow size={16} className="hidden md:block" />
          </>
        ) : (
          <Arrow size={16} />
        ))}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
