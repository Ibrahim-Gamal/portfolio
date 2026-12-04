import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { SystemCaseStudy } from "@/lib/nagwa-design-system";

// Statement (Figma 125:22 desktop, 196:18031 mobile): the Nagwa logo and one
// big sentence on white, with small pieces of the system floating around it
// (a button, a status tag, a toast, subject icons, "Designer" / "Developer"
// tags). The floating pieces are decoration only (aria-hidden).
//
// Mobile: the exported art "img / m-float-join-session", "m-float-today" and
// "m-float-toast-developer" (already rotated). Desktop has no image layers for
// them, so it keeps the earlier art (m-float-button / status-tag / toast),
// bigger. Desktop-only: the subject icons and role tags.
// Below 1024px the desktop floats are hidden (they would sit on the text).
// Motion: one Reveal on the sentence.

const N = "/images/work/nagwa/";

// Position helpers: desktop floats sit in % of the 1120px stage (left) and px
// (top), as in Figma.
const pct = (px: number) => `${(px / 1120) * 100}%`;

export function SystemStatement({ study }: { study: SystemCaseStudy }) {
  return (
    <section
      aria-label="About the system"
      className="relative bg-surface px-5 pt-14 pb-24 md:px-10 md:pt-12 md:pb-[72px]"
    >
      <div className="relative mx-auto flex max-w-[1120px] flex-col items-center gap-5 md:h-[560px] md:gap-0">
        <Image
          src={N + "nagwa-logo.svg"}
          alt=""
          width={73}
          height={63}
          className="h-10 w-[46.35px] md:mt-[54px] md:h-[63px] md:w-[73px]"
        />
        <Reveal className="md:mt-7">
          <p className="max-w-[860px] text-center font-display text-[22px] leading-[1.3] font-semibold tracking-[-0.025em] text-ink md:text-[46px] md:leading-[1.18]">
            {study.statement}
          </p>
        </Reveal>

        {/* Desktop floats (from 1024px) */}
        <div aria-hidden="true" className="hidden lg:block">
          <Image
            src={N + "m-float-button.webp"}
            alt=""
            width={412}
            height={162}
            className="absolute h-auto w-[142.22px] max-w-none"
            style={{ left: pct(-60), top: 8.15 }}
          />
          <Image
            src={N + "m-float-status-tag.webp"}
            alt=""
            width={267}
            height={147}
            className="absolute h-auto w-[94.9px] max-w-none"
            style={{ left: pct(973.33), top: 20 }}
          />
          <Image
            src={N + "m-float-toast.webp"}
            alt=""
            width={1163}
            height={246}
            className="absolute h-auto w-[376px] max-w-none"
            style={{ left: pct(696.9), top: 470 }}
          />
          {[
            { file: "subject-1.png", left: -28.04, top: 426.5, rotate: 12 },
            { file: "subject-2.png", left: 1045.5, top: 323.4, rotate: -10 },
            { file: "subject-3.png", left: 63.47, top: 246.15, rotate: -6 },
          ].map(({ file, left, top, rotate }) => (
            <Image
              key={file}
              src={N + file}
              alt=""
              width={200}
              height={200}
              className="absolute size-[70px] rounded-full"
              style={{ left: pct(left), top, rotate: `${rotate}deg` }}
            />
          ))}
          <span
            className="absolute flex items-start gap-1"
            style={{ left: pct(150), top: 120 }}
          >
            <Image src={N + "cursor-designer.svg"} alt="" width={18} height={18} />
            <span className="rounded-md bg-(--cs-pink) px-2 py-1 text-[13px] leading-[normal] font-medium text-white">
              Designer
            </span>
          </span>
          <span
            className="absolute flex items-start gap-1"
            style={{ left: pct(900), top: 470 }}
          >
            <Image src={N + "cursor-developer.svg"} alt="" width={18} height={18} />
            <span className="rounded-md bg-(--cs-blue) px-2 py-1 text-[13px] leading-[normal] font-medium text-white">
              Developer
            </span>
          </span>
        </div>
      </div>

      {/* Mobile floats (below 768px): "img / m-float-join-session", "m-float-today"
          and "m-float-toast-developer" (Figma 220:73, 220:77, 220:98). The art
          is exported already rotated (-6, 8 and 2 degrees), so each image sits
          in its rotated box from Figma: width and position as designed. The
          sides are anchored left / right, and the toast to the bottom (it sits
          in the bottom padding), so a longer sentence on a small phone never
          runs into them. */}
      <div aria-hidden="true" className="md:hidden">
        <Image
          src={N + "m-float-join-session.webp"}
          alt=""
          width={237}
          height={118}
          className="pointer-events-none absolute top-[6.08px] left-4 h-auto w-[118.29px] max-w-none"
        />
        <Image
          src={N + "m-float-today.webp"}
          alt=""
          width={163}
          height={107}
          className="pointer-events-none absolute top-[22px] right-[22.74px] h-auto w-[81.25px] max-w-none"
        />
        <Image
          src={N + "m-float-toast-developer.webp"}
          alt=""
          width={546}
          height={121}
          className="pointer-events-none absolute right-[39.17px] bottom-[18.57px] h-auto w-[272.62px] max-w-none"
        />
      </div>
    </section>
  );
}
