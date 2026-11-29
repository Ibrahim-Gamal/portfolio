import type { ReactNode } from "react";

// Pill button (Figma: "Pill / primary" and "Pill / secondary").
// It's a link (<a>) because every pill on the site goes somewhere.
// external = opens in a new tab, with a ↗ arrow and a screen-reader hint.

type PillProps = {
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  children: ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-brand text-white hover:bg-brand-strong",
  secondary: "bg-surface text-ink hover:bg-sky-mid",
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
      className={`inline-flex items-center gap-1 rounded-pill border-[1.5px] border-ink px-[22px] py-3 text-[15px] leading-5 font-medium whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {external && (
        <>
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
