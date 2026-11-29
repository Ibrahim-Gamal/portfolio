import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

// Pill button (Figma: "Pill / primary" and "Pill / secondary").
// It's a link (<a>) because every pill on the site goes somewhere.
// external = opens in a new tab, with Lucide's ArrowUpRight and a
// screen-reader hint.

type PillProps = {
  href: string;
  variant?: "primary" | "secondary" | "nightSolid" | "nightOutline";
  // Sizes from Figma. Below 768px (md) some pills change size:
  // - default: 15px text, 22px × 12px padding everywhere
  // - nav:     smaller on mobile (14px text, 14px × 8px), default from md
  // - hero:    a little taller on mobile (20px × 13px), default from md
  // - large:   Contact buttons (16px text, 24px × 14px)
  size?: "default" | "nav" | "hero" | "large";
  external?: boolean;
  // Show the ↗ icon. On by default for external links; the email pill
  // shows it too without opening a new tab.
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

// Colours per state (Figma "Button states", 60:22). Hover and pressed share
// a colour; the lift / press movement comes from `pressable` (globals.css).
const variants = {
  primary:
    "border-ink bg-brand text-white hover:bg-brand-strong active:bg-brand-strong",
  secondary:
    "border-ink bg-surface text-ink hover:bg-sky-mid active:bg-sky-mid",
  // On the night sky (Contact). Shadow uses the darkest night blue.
  nightSolid:
    "border-white bg-surface text-ink hover:bg-sky-mid active:bg-sky-top [--press-shadow:var(--night-3)]",
  nightOutline:
    "border-white/50 bg-transparent text-white hover:border-white hover:bg-white/12 active:bg-white/20 [--press-shadow:var(--night-3)]",
};

const desktopSize = "md:px-[22px] md:py-3 md:text-[15px] md:leading-5";
const sizes = {
  default: "px-[22px] py-3 text-[15px] leading-5",
  nav: `px-3.5 py-2 text-sm leading-[18px] ${desktopSize}`,
  hero: `px-5 py-[13px] text-[15px] leading-5 ${desktopSize}`,
  large: "px-6 py-3.5 text-base leading-5",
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
      // On hover the arrow nudges 2px up-right (Figma). "motion-safe" skips
      // it for people who prefer reduced motion.
      className={`shrink-0 transition-[translate] duration-160 ease-out motion-safe:group-hover/pill:translate-x-0.5 motion-safe:group-hover/pill:-translate-y-0.5 ${className}`}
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
      // group/pill: a named group, so the arrow can react to hovering this
      // pill specifically (the Resume wrapper already uses a plain "group").
      className={`group/pill pressable inline-flex items-center gap-1.5 rounded-pill border-[1.5px] font-medium whitespace-nowrap ${sizes[size]} ${variants[variant]} ${className}`}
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
