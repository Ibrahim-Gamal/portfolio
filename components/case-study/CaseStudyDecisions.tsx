import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy, DecisionVisual } from "@/lib/case-studies";

// Key decisions (Figma 94:528 desktop, 104:693 mobile).
// One card per decision: number, title, text, and a visual (a roles
// diagram, one phone, or three phones). Cards alternate between the
// project's light tint and white.
// Motion (docs/case-study-motion.md): each card is its own Reveal. In the
// roles diagram the core card comes first, then the four role cards 120ms
// apart. Cards are not links, so no hover lift.

function RolesDiagram({
  visual,
}: {
  visual: Extract<DecisionVisual, { kind: "roles" }>;
}) {
  return (
    <div className="flex flex-col gap-3 pt-3 pb-6 md:pt-0 md:pb-16">
      <Reveal>
        <div className="flex flex-col gap-2.5 rounded-[20px] bg-(--cs-accent) px-6 pt-[22px] pb-6 text-white">
          <p className="font-mono text-[12.5px] leading-4">{visual.core.label}</p>
          <p className="font-display text-[26px] leading-[31px] font-semibold tracking-[-0.02em]">
            {visual.core.title}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {visual.core.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-pill bg-white/18 px-2.5 py-[5px] text-[12.5px] leading-4"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <ul className="grid grid-cols-2 gap-3">
        {visual.roles.map((role, i) => (
          <li key={role.title}>
            <Reveal
              delay={(i + 1) * 120}
              className="flex h-full flex-col gap-1 rounded-2xl border border-line bg-surface px-4 py-3.5"
            >
              <p className="font-mono text-[11.5px] leading-[15px] text-muted">
                {role.label}
              </p>
              <p className="text-base leading-[21px] font-medium text-ink">
                {role.title}
              </p>
              <p className="text-[13px] leading-[17px] text-muted">{role.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

// One phone, centred and cropped by the bottom of the card
function OnePhone({
  visual,
}: {
  visual: Extract<DecisionVisual, { kind: "phone" }>;
}) {
  const { image } = visual;
  return (
    <div className="flex h-[300px] justify-center overflow-hidden pt-5 md:h-[420px] md:pt-0">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 260px, 190px"
        className="h-auto w-[190px] max-w-none self-start rounded-[21.2px] border-[1.1px] border-ink md:w-[260px] md:rounded-[29px] md:border-[1.5px] md:shadow-[0_16px_40px_0_rgb(14_26_43/0.1)]"
      />
    </div>
  );
}

// Three labelled phones. Sized in container units (cqw) of the 440px
// desktop box, so the mobile version is the same drawing scaled down.
function ThreePhones({
  visual,
}: {
  visual: Extract<DecisionVisual, { kind: "phones" }>;
}) {
  return (
    <div className="@container h-[260px] overflow-hidden pt-3 md:h-[420px] md:pt-0">
      <ul className="grid grid-cols-3 gap-[3.64cqw]">
        {visual.items.map(({ label, image }) => (
          <li key={label} className="flex flex-col items-center">
            <p className="pt-[1.82cqw] font-mono text-[2.84cqw] leading-[1.28] text-muted">
              {label}
            </p>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 136px, 94px"
              className="mt-[2.73cqw] h-auto w-full rounded-[3.41cqw] border-[0.34cqw] border-ink"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Visual({ visual }: { visual: DecisionVisual }) {
  if (visual.kind === "roles") return <RolesDiagram visual={visual} />;
  if (visual.kind === "phone") return <OnePhone visual={visual} />;
  return <ThreePhones visual={visual} />;
}

export function CaseStudyDecisions({ study }: { study: CaseStudy }) {
  const { statement, items } = study.decisions;

  return (
    <section
      aria-labelledby="decisions-title"
      className="px-5 pt-[72px] pb-16 md:px-10 md:pt-[120px] md:pb-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 md:gap-[72px]">
        <Reveal className="flex flex-col gap-5 md:gap-4">
          <h2
            id="decisions-title"
            className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
          >
            Key decisions
          </h2>
          <p className="max-w-[720px] font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
            {statement}
          </p>
        </Reveal>

        <ol className="flex flex-col gap-5 md:gap-[72px]">
          {items.map((item, i) => (
            <li key={item.title}>
              <Reveal>
                <article
                  className="flex flex-col gap-3 overflow-hidden rounded-[22px] border border-line px-6 pt-7 md:rounded-card md:px-[72px] md:pt-16 lg:flex-row lg:gap-20"
                  // Odd decisions (01, 03, 05) use the project tint
                  style={{
                    backgroundColor: i % 2 === 0 ? study.tint : "var(--color-surface)",
                  }}
                >
                  <div className="flex flex-col gap-3 md:gap-4 md:pb-10 lg:flex-1 lg:pb-16">
                    <p className="font-mono text-[13px] leading-[17px] font-medium text-(--cs-accent) md:text-sm md:leading-[18px]">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-[23px] leading-[1.18] font-semibold tracking-[-0.02em] text-ink md:max-w-[460px] md:text-[32px] md:leading-[1.15] md:tracking-[-0.025em]">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.55] text-muted md:max-w-[460px] md:text-lg">
                      {item.body}
                    </p>
                  </div>
                  <div className="mx-auto w-full max-w-[440px] lg:mx-0 lg:w-[440px] lg:shrink-0">
                    <Visual visual={item.visual} />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
