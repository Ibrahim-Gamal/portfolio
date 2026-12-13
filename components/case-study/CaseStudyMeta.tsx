import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Meta row (Figma 94:485 desktop, 104:650 mobile): role, client, partner,
// platform, status. A description list (<dl>), since each value has a label.
// Desktop: one row spread across the width. Mobile: two columns.
// `wideFirst` (Nagwa): on mobile the row sits on a light panel (--cs-meta-bg,
// a per-project colour) with no top or bottom border and 32px padding;
// desktop is the same as the other case studies.
// Motion: one Reveal around the row (docs/case-study-motion.md).
export function CaseStudyMeta({
  study,
  wideFirst = false,
}: {
  study: Pick<CaseStudy, "meta">;
  wideFirst?: boolean; // first item takes both mobile columns (long role)
}) {
  return (
    <section
      aria-label="Project details"
      className={`border-y border-line px-5 md:px-10 md:py-14 ${wideFirst ? "border-y-0 bg-(--cs-meta-bg) py-8 md:border-y md:bg-transparent" : "py-9"}`}
    >
      <Reveal className="mx-auto max-w-[1120px]">
        <dl className={`grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-6 ${wideFirst ? "gap-y-6" : "gap-y-5"}`}>
          {study.meta.map(({ label, value }, i) => (
            <div
              key={label}
              className={`flex flex-col gap-1.5 md:gap-2 ${wideFirst && i === 0 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <dt className={`font-mono text-muted md:text-sm md:leading-[18px] ${wideFirst ? "text-sm leading-[18px]" : "text-[13px] leading-[17px]"}`}>
                {label}
              </dt>
              <dd className={`font-medium text-ink md:text-base md:leading-[21px] lg:whitespace-nowrap ${wideFirst ? "text-base leading-[21px]" : "text-[15px] leading-[1.35]"}`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
