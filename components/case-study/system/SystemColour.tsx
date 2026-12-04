import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/case-study/system/SectionHead";
import { PALETTE_STEPS, type SystemCaseStudy } from "@/lib/nagwa-design-system";

// Colour (Figma 119:83 desktop, 197:139 mobile): the Nagwa palette as six
// scales of nine steps, and a table of the main variables. The hex values are
// the content of this section (Nagwa's palette), not colours of this site.
// Motion: header Reveal, the scale card and the token table each a Reveal.

export function SystemColour({ study }: { study: SystemCaseStudy }) {
  const { statement, intro, scales, tokens } = study.colour;

  return (
    <section
      aria-labelledby="colour-title"
      className="px-5 py-12 md:px-10"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
        <Reveal>
          <SectionHead
            id="colour-title"
            label="Colour"
            statement={statement}
            intro={intro}
          />
        </Reveal>

        <Reveal>
          <ul className="flex flex-col gap-[18px] rounded-3xl border border-line bg-surface px-3.5 py-8 md:p-8">
            {scales.map((scale) => (
              <li
                key={scale.name}
                className="flex flex-col gap-2 md:flex-row md:items-center md:gap-1.5"
              >
                <p className="text-sm leading-[normal] font-medium text-ink md:w-[150px] md:shrink-0">
                  {scale.name}
                </p>
                <ul className="flex flex-1 gap-1 md:gap-1.5">
                  {scale.hexes.map((hex, i) => {
                    const step = PALETTE_STEPS[i];
                    const primary = scale.primary === step;
                    return (
                      <li
                        key={step}
                        className="flex min-w-0 flex-1 flex-col gap-1.5"
                      >
                        <span
                          className={`block h-10 rounded-[10px] md:h-12 ${
                            primary
                              ? "border-2 border-ink"
                              : i < 2
                                ? "border border-line"
                                : ""
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                        <span
                          className={`font-mono text-[9px] leading-[normal] whitespace-nowrap md:text-[11px] ${
                            primary ? "text-ink" : "text-muted"
                          }`}
                        >
                          <span className="sr-only">{scale.name} </span>
                          {step}
                          {primary ? (
                            <span aria-hidden="true" className="max-md:hidden"> · primary</span>
                          ) : null}
                          <span className="sr-only">
                            {primary ? " primary" : ""}, {hex}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
            <table className="w-full border-collapse text-left max-md:block [&_tbody]:max-md:block [&_thead]:max-md:block [&_tr]:max-md:block">
              <thead>
                <tr className="bg-bg font-mono text-xs leading-[normal] text-muted max-md:flex max-md:flex-col max-md:px-6 max-md:py-3.5">
                  <th className="font-normal max-md:block md:w-[360px] md:px-6 md:py-3.5">
                    Variable in Figma
                  </th>
                  <th className="font-normal max-md:block md:w-[200px] md:py-3.5">Value</th>
                  <th className="font-normal max-md:block md:px-0 md:py-3.5">Used for</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map(({ name, hex, use }) => (
                  <tr
                    key={name}
                    className="border-t border-line max-md:px-6 max-md:py-3.5"
                  >
                    <td className="max-md:block md:px-6 md:py-3.5">
                      <span className="flex items-center gap-2.5 font-mono text-[13px] leading-[normal] font-medium whitespace-nowrap text-ink">
                        <span
                          aria-hidden="true"
                          className="size-[18px] shrink-0 rounded-[5px] border border-line"
                          style={{ backgroundColor: hex }}
                        />
                        {name}
                      </span>
                    </td>
                    <td className="font-mono text-[13px] leading-[normal] text-muted max-md:block md:py-3.5">
                      {hex}
                    </td>
                    <td className="text-sm leading-[normal] text-ink max-md:block md:py-3.5 md:pr-6">
                      {use}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
