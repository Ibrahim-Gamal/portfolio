// Experience (Figma node 12:80): heading on the left, a simple list with
// dividers on the right (company, role, years). Source: LinkedIn, as listed
// in CLAUDE.md. On small screens the years move under the role. Reveals on
// scroll.
import { Reveal } from "@/components/Reveal";

const jobs = [
  { company: "Nagwa", role: "Senior UI/UX Designer", years: "2025 — Present" },
  { company: "Coduture", role: "Product Designer, part-time", years: "2024 — 2025" },
  { company: "Senior Code", role: "Mid-Senior Product Designer", years: "2024 — 2025" },
  { company: "FoxForces", role: "Product Designer, part-time", years: "2024" },
  { company: "Graviton Ventures", role: "Product Designer", years: "2023 — 2024" },
  { company: "Sequel Solutions", role: "UI/UX Designer, part-time", years: "2022 — 2023" },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-6 px-5 py-20 md:px-10 md:py-[120px]"
    >
      <Reveal className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-[240px_minmax(0,760px)] md:gap-[120px]">
        <h2
          id="experience-title"
          className="font-display text-[34px] leading-tight font-semibold tracking-[-0.025em] text-ink md:text-[44px] md:leading-[1.2]"
        >
          Experience
        </h2>
        <ul>
          {jobs.map((job) => (
            <li
              key={job.company}
              className="flex flex-col gap-1.5 border-b border-line py-5 last:border-b-0 md:flex-row md:items-center md:justify-between md:gap-6 md:py-[22px]"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-xl leading-normal font-semibold tracking-[-0.01em] text-ink md:text-[22px] md:leading-[26px]">
                  {job.company}
                </h3>
                <p className="text-[15px] leading-normal text-muted md:leading-5">
                  {job.role}
                </p>
              </div>
              <p className="font-mono text-[13px] leading-normal whitespace-nowrap text-muted md:text-sm">
                {job.years}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
