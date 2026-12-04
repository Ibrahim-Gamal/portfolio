import Image from "next/image";
import { Check, Diamond, Shapes, Type, X, CircleDot, Circle } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { notoSans } from "@/components/case-study/system/fonts";
import { SectionHead } from "@/components/case-study/system/SectionHead";

// Button documentation (Figma 158:22 desktop, 197:1727 mobile). The variants
// grid is an image exported from Figma (it is a wall of component instances);
// the property list, the three product buttons and the Do / Don't examples
// are drawn in code. Per-project values (not site tokens): the #f6f7f9
// section and stage grey, card radius 20, the #333 outline colour, the Do
// chip colours (#e8f5db / #598c14, from Figma) and the Don't chip (red 100 /
// red 500 from the palette scale, because the Figma value was not read).
// Motion: one Reveal per card.

const N = "/images/work/nagwa/";
const ICON = { size: 14, strokeWidth: 1.5, absoluteStrokeWidth: true } as const;

const PROPS: { icon: ReactNode; name: string; value: string }[] = [
  { icon: <Diamond {...ICON} aria-hidden />, name: "Style", value: "Primary, Outline" },
  { icon: <Diamond {...ICON} aria-hidden />, name: "Size", value: "sm, md, lg, xl, 2xl" },
  { icon: <Diamond {...ICON} aria-hidden />, name: "Type", value: "Default, Icon" },
  { icon: <Type {...ICON} aria-hidden />, name: "Label", value: "Enroll for Free" },
  { icon: <CircleDot {...ICON} aria-hidden />, name: "Leading icon", value: "True / False" },
  { icon: <CircleDot {...ICON} aria-hidden />, name: "Trailing icon", value: "True / False" },
  { icon: <Shapes {...ICON} aria-hidden />, name: "Icon", value: "Font Awesome · any" },
  { icon: <Circle {...ICON} fill="currentColor" aria-hidden />, name: "Colour", value: "Product mode" },
];

const CARD = "flex flex-col rounded-[20px] border border-line bg-surface p-6 md:p-7";
const MONO = "font-mono text-[13px] leading-[normal] text-muted";
const BTN = `inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm leading-5 font-semibold whitespace-nowrap ${notoSans.className}`;

export function SystemButtonDocs() {
  return (
    <section
      aria-labelledby="button-title"
      className="bg-[#f6f7f9] px-5 py-14 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
        <Reveal>
          <SectionHead
            id="button-title"
            label="Documentation · Button"
            statement="Every component ships with its rules."
            intro="Each component has its variants, properties and usage written next to it, so developers and designers read the same thing. Here is the button."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[736fr_368fr]">
          <Reveal className={`${CARD} gap-[20px]`}>
            <h3 className={MONO}>Variants · Style × Size × Type</h3>
            <Image
              src={N + "m-button-variants.webp"}
              width={606}
              height={322}
              sizes="303px"
              alt="The button in five sizes, 2xl down to sm, each as a pink primary and an outline version, with and without a label"
              className="h-auto w-full md:hidden"
            />
            <Image
              src={N + "button-variants.webp"}
              width={1200}
              height={638}
              sizes="600px"
              alt="The button in five sizes, 2xl down to sm, each as a pink primary and an outline version, with and without a label"
              className="hidden h-auto w-[600px] max-w-full md:block"
            />
          </Reveal>
          <Reveal delay={120} className={`${CARD} gap-[20px]`}>
            <h3 className={MONO}>Properties</h3>
            <ul className="flex flex-col gap-5">
              {PROPS.map(({ icon, name, value }) => (
                <li
                  key={name}
                  className="flex flex-wrap items-center gap-x-2 rounded-lg bg-[#f6f7f9] px-3 py-[9px] text-[13px] leading-[normal] text-muted"
                >
                  <span className="flex items-center gap-1.5">
                    {icon}
                    {name}
                  </span>
                  <span className="opacity-60">· {value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[368fr_360fr_360fr]">
          <Reveal className={`${CARD} gap-5`}>
            <h3 className={MONO}>One button · three products</h3>
            <ul className="flex flex-col gap-5">
              {[
                ["Classes", "bg-(--cs-pink)"],
                ["Tutors", "bg-(--cs-blue)"],
                ["Reports", "bg-(--cs-green)"],
              ].map(([name, bg]) => (
                <li key={name} className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className={`${BTN} ${bg} px-5 py-[13px] text-lg leading-[22px] text-white`}
                  >
                    Enroll now
                  </span>
                  <span className={MONO}>{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className={`${CARD} gap-5`}>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#e8f5db] px-2.5 py-1 font-mono text-[13px] leading-[normal] text-[#598c14]">
              <Check size={13} strokeWidth={1.5} absoluteStrokeWidth aria-hidden />
              Do
            </span>
            <div aria-hidden className="flex h-[150px] items-center justify-center gap-3 rounded-xl bg-[#f6f7f9]">
              <span className={`${BTN} border border-[#333] text-[#333]`}>Details</span>
              <span className={`${BTN} bg-(--cs-pink) text-white`}>Enroll for Free</span>
            </div>
            <p className="text-[13px] leading-[1.55] text-muted">
              One primary action per card. Secondary actions use the outline style.
            </p>
          </Reveal>

          <Reveal delay={240} className={`${CARD} gap-5`}>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ffebea] px-2.5 py-1 font-mono text-[13px] leading-[normal] text-[#bb180f]">
              <X size={13} strokeWidth={1.5} absoluteStrokeWidth aria-hidden />
              Don’t
            </span>
            <div aria-hidden className="flex h-[150px] items-center justify-center gap-3 rounded-xl bg-[#f6f7f9]">
              <span className={`${BTN} bg-(--cs-pink) text-white`}>Details</span>
              <span className={`${BTN} bg-(--cs-pink) text-white`}>Enroll for Free</span>
            </div>
            <p className="text-[13px] leading-[1.55] text-muted">
              Two primary buttons compete, and the student can’t tell which one matters.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
