import { Reveal } from "@/components/Reveal";
import { T, WRAP } from "./ui";

// Meta row (Figma 253:2515 desktop, 327:472 mobile): five facts. A
// description list, since each value has a label. Desktop: one row.
// Mobile: two columns.
const META = [
  { label: "Role", value: "Sole product designer" },
  { label: "Scope", value: "Brand, design system, app, iPad, website" },
  { label: "Platforms", value: "iOS · Android · iPad · Web" },
  { label: "Languages", value: "Arabic & English" },
  { label: "Timeline", value: "Jun – Dec 2026" },
];

export function NovastaxMeta() {
  return (
    <section
      aria-label="Project details"
      className="border-y border-(--nx-line) bg-white py-8 md:py-10"
    >
      <Reveal className={WRAP}>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-6">
          {META.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1.5">
              <dt className="font-mono text-xs leading-[normal] text-(--nx-grey)">{label}</dt>
              <dd className={`${T.text} text-base leading-[normal] font-medium text-(--nx-navy-900) lg:whitespace-nowrap`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
