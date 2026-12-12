import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { SystemCaseStudy } from "@/lib/nagwa-design-system";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Context, The problem and Principles (Figma 116:276 / 119:22 / 119:50
// desktop, 197:52 / 197:58 / 197:76 mobile).
// Motion (docs/case-study-motion.md): a Reveal on each block; the three
// problem cards and the three principle cards 120ms apart.

const N = "/images/work/nagwa/";

// Desktop two-column grid: 280px label + 120px gap + 720px content
const ROW = "grid lg:grid-cols-[280px_minmax(0,720px)] md:gap-[120px]";

export function SystemContext({ study }: { study: SystemCaseStudy }) {
  return (
    <section
      aria-labelledby="context-title"
      className="px-5 py-14 md:px-10 md:py-[72px]"
    >
      <Reveal className={`mx-auto max-w-[1120px] gap-3 ${ROW}`}>
        <h2
          id="context-title"
          className="font-mono text-sm leading-[18px] text-muted"
        >
          Context
        </h2>
        <p className="text-[22px] leading-normal text-ink">
          {study.context}
        </p>
      </Reveal>
    </section>
  );
}

export function SystemProblem({ study }: { study: SystemCaseStudy }) {
  const { statement, intro, points } = study.problem;
  return (
    <section
      aria-labelledby="problem-title"
      className="px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 md:gap-10">
        <Reveal>
          <SectionHead
            id="problem-title"
            label="The problem"
            statement={statement}
            intro={intro}
          />
        </Reveal>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point, i) => (
            <li key={point} className="flex">
              <Reveal
                delay={i * 120}
                className="flex w-full items-start gap-3 rounded-2xl border border-line px-5 py-4"
              >
                <Image
                  src={N + "problem-bullet.svg"}
                  alt="" aria-hidden="true"
                  width={6}
                  height={14}
                  className="mt-[5px] h-3.5 w-1.5 shrink-0"
                />
                <span className="text-[15.5px] leading-normal text-muted">
                  {point}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Coloured dot of a product (Classes / Tutors / Reports)
const DOT: Record<string, string> = {
  pink: "bg-(--cs-pink)",
  blue: "bg-(--cs-blue)",
  green: "bg-(--cs-green)",
};

function ProductChip({
  dot,
  children,
  tall,
}: {
  dot: string;
  children: string;
  tall?: boolean;
}) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-pill border border-line bg-surface pr-3 pl-2.5 text-[13px] leading-[normal] font-medium text-ink ${tall ? "py-[5px]" : "py-1.5"}`}
    >
      <span aria-hidden="true" className={`size-2.5 rounded-full ${DOT[dot]}`} />
      {children}
    </span>
  );
}

export function SystemPrinciples({ study }: { study: SystemCaseStudy }) {
  const { statement, items, practice } = study.principles;
  const productDots = ["pink", "blue", "green"];

  return (
    <section
      aria-labelledby="principles-title"
      className="bg-surface px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 md:gap-10">
        <Reveal>
          <SectionHead
            id="principles-title"
            label="Principles"
            statement={statement}
          />
        </Reveal>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title} className="flex">
              <Reveal
                delay={i * 120}
                className="flex w-full flex-col items-start gap-3.5 rounded-3xl border border-line bg-bg p-8"
              >
                <p
                  aria-hidden="true"
                  className="w-full font-mono text-sm leading-[normal] font-medium text-(--cs-blue)"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="w-full font-display text-[26px] leading-[1.18] font-semibold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="w-full text-base leading-[1.55] text-muted">
                  {item.body}
                </p>
                {item.products ? (
                  <ul className="flex w-full gap-2">
                    {item.products.map((name, p) => (
                      <li key={name}>
                        <ProductChip dot={productDots[p]}>{name}</ProductChip>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Principle 03 in practice: the same screen in two products. On mobile
            (Figma 197:103) the phones sit straight on the page, no card, so
            nothing clips their shadows. From md the card crops the phones at
            its bottom edge on purpose. */}
        <Reveal>
          <div className="flex flex-col gap-3 lg:h-[460px] lg:flex-row lg:gap-6 lg:overflow-hidden lg:rounded-card lg:border lg:border-line lg:bg-bg lg:px-10 lg:pt-10">
            <div className="flex flex-col gap-3 pt-6 md:min-w-0 md:flex-1">
              <p className="font-mono text-[13px] leading-[normal] text-muted">
                {practice.label}
              </p>
              <h3 className="font-display text-[26px] leading-[normal] font-semibold tracking-[-0.025em] text-ink md:text-[32px]">
                {practice.title}
              </h3>
              <p className="text-base leading-[1.55] text-muted">
                {practice.body}
              </p>
            </div>
            <div className="flex shrink-0 justify-center gap-[13px] md:gap-6">
              {practice.phones.map(({ product, dot, image }) => (
                <div
                  key={product}
                  className="flex min-w-0 flex-1 flex-col items-center gap-2.5 md:flex-none md:gap-3"
                >
                  <ProductChip dot={dot} tall>
                    {product}
                  </ProductChip>
                  <div className="relative aspect-[165/357.5] w-full max-w-[165px] shrink-0 overflow-hidden rounded-[18.56px] border-[1.03px] border-ink shadow-[0_11px_27.5px_0_rgb(13_38_89/0.16)] md:aspect-auto md:h-[520px] md:w-[240px] md:max-w-none md:rounded-[27px] md:border-[1.5px] md:shadow-[0_16px_40px_0_rgb(13_38_89/0.16)]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(min-width: 768px) 240px, 165px"
                      className="absolute inset-0 size-full max-w-none object-cover"
                    />
                    {/* Notch + camera, as in Figma */}
                    <span
                      aria-hidden="true"
                      className="absolute top-2 left-[36.25%] h-[19.04px] w-[27.2%] rounded-[16.8px] bg-[#040404] max-md:top-[5.5px] max-md:h-[13px] max-md:rounded-[11px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
