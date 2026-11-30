import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { links } from "@/lib/links";

// Know more about me (Figma node 12:114): a small label, then LinkedIn,
// Behance, Resume and Email in large type with a brand-blue ↗ (30px on
// desktop per CLAUDE.md Icons). Hover: the shared black underline under the
// word. On small screens: one column, arrows at the right edge (Figma 52:99).

const items = [
  { label: "LinkedIn", href: links.linkedin, external: true },
  { label: "Behance", href: links.behance, external: true },
  { label: "Resume", href: links.resume, external: true },
  { label: "Email", href: links.email, external: false },
];

const iconProps = {
  "aria-hidden": true,
  strokeWidth: 1.5,
  absoluteStrokeWidth: true,
  // Same arrow nudge as the pills: 2px up-right on hover (group = the link),
  // skipped for reduced motion.
  className:
    "shrink-0 text-brand transition-[translate] duration-160 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5",
} as const;

export function KnowMore() {
  return (
    <section
      id="more"
      aria-labelledby="more-title"
      className="bg-surface px-5 pt-16 pb-[72px] md:px-10 md:py-24"
    >
      <Reveal>
      <h2
        id="more-title"
        className="text-[15px] leading-5 text-muted md:text-center"
      >
        Know more about me
      </h2>
      <ul className="mt-5 flex flex-col gap-1.5 md:mt-9 md:flex-row md:flex-wrap md:justify-center md:gap-x-16 md:gap-y-6">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center justify-between py-2 md:justify-start md:gap-2 md:py-0"
            >
              <span className="hover-underline font-display text-[34px] leading-[41px] font-semibold tracking-[-0.02em] text-ink md:text-[40px] md:leading-[48px] [--underline-offset:2px] md:[--underline-offset:4px]">
                {item.label}
              </span>
              {/* One icon per size: absoluteStrokeWidth keeps 1.5px at both */}
              <ArrowUpRight size={26} {...iconProps} className={`${iconProps.className} md:hidden`} />
              <ArrowUpRight size={30} {...iconProps} className={`${iconProps.className} hidden md:block`} />
              {item.external && (
                <span className="sr-only">(opens in a new tab)</span>
              )}
            </a>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}
