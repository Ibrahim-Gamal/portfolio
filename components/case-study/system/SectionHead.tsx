import type { ReactNode } from "react";

// The header every system case study section starts with (Figma: a small
// mono label, a big Bricolage statement, an optional intro). The label is
// the section's <h2> (like the Remontada sections); the statement is a <p>.
//
// `onDark`: white text, for the chapter-style sections on a colour.

type SectionHeadProps = {
  id?: string;
  label: string;
  statement: ReactNode;
  intro?: ReactNode;
  className?: string;
};

export function SectionHead({
  id,
  label,
  statement,
  intro,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`flex max-w-[760px] flex-col gap-4 ${className}`}>
      <h2
        id={id}
        className="font-mono text-sm leading-[18px] text-muted"
      >
        {label}
      </h2>
      <p className="font-display text-[27px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink md:text-[44px]">
        {statement}
      </p>
      {intro ? (
        <p className="text-lg leading-[1.55] text-muted">{intro}</p>
      ) : null}
    </div>
  );
}
