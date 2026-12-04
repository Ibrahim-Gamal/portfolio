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

// One mobile float: the rotated bounding box from Figma (outer), the unrotated
// image box turned by `inner` (rotation), the picture filling it like Figma's
// "fill" mode (object-cover).
function FloatBox({
  className,
  src,
  size,
  inner,
}: {
  className: string;
  src: string;
  size: [number, number];
  inner: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute flex items-center justify-center ${className}`}
    >
      <div className={`relative flex-none ${inner}`}>
        <Image
          src={N + src}
          alt="" aria-hidden="true"
          width={size[0]}
          height={size[1]}
          sizes="300px"
          className="absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
    </div>
  );
}

export function SystemStatement({ study }: { study: SystemCaseStudy }) {
  return (
    <section
      aria-label="About the system"
      className="relative bg-surface px-5 pt-14 pb-24 md:px-10 md:pt-12 md:pb-[72px]"
    >
      <div className="relative mx-auto flex max-w-[1120px] flex-col items-center gap-5 md:h-[560px] md:gap-0">
        <Image
          src={N + "nagwa-logo.svg"}
          alt="" aria-hidden="true"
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
            alt="" aria-hidden="true"
            width={412}
            height={162}
            className="absolute h-auto w-[142.22px] max-w-none"
            style={{ left: pct(-60), top: 8.15 }}
          />
          <Image
            src={N + "m-float-status-tag.webp"}
            alt="" aria-hidden="true"
            width={267}
            height={147}
            className="absolute h-auto w-[94.9px] max-w-none"
            style={{ left: pct(973.33), top: 20 }}
          />
          <Image
            src={N + "m-float-toast.webp"}
            alt="" aria-hidden="true"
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
              alt="" aria-hidden="true"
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
            <Image src={N + "cursor-designer.svg"} alt="" aria-hidden="true" width={18} height={18} />
            <span className="rounded-md bg-(--cs-pink) px-2 py-1 text-[13px] leading-[normal] font-medium text-white">
              Designer
            </span>
          </span>
          <span
            className="absolute flex items-start gap-1"
            style={{ left: pct(900), top: 470 }}
          >
            <Image src={N + "cursor-developer.svg"} alt="" aria-hidden="true" width={18} height={18} />
            <span className="rounded-md bg-(--cs-blue) px-2 py-1 text-[13px] leading-[normal] font-medium text-white">
              Developer
            </span>
          </span>
        </div>
      </div>

      {/* Mobile floats (below 768px): "img / m-float-join-session", "m-float-today"
          and "m-float-toast-developer" (Figma 220:73, 220:77, 220:98). Each
          image has transparent space around the art, so its shadow and
          strokes are whole; it fills its Figma box and is rotated in CSS
          (-6, 8 and 2 degrees). The outer box is the rotated bounding box
          from Figma. Nothing between the images and the section clips them
          (no overflow-hidden here), and they are decoration only. The sides
          are anchored left / right, and the toast to the bottom (it sits in
          the bottom padding), so a longer sentence on a small phone never
          runs into them. */}
      <div aria-hidden="true" className="md:hidden">
        <FloatBox
          className="top-[-9.53px] left-1 h-[87.13px] w-[145.87px]"
          src="m-float-join-session.webp"
          size={[523, 283]}
          inner="h-[73px] w-[139px] -rotate-6"
        />
        <FloatBox
          className="top-[10px] right-[9.99px] h-[81.53px] w-[110.47px]"
          src="m-float-today.webp"
          size={[381, 257]}
          inner="h-[68px] w-[102px] rotate-8"
        />
        <FloatBox
          className="right-[27.18px] bottom-[5.79px] h-[84.22px] w-[296.4px]"
          src="m-float-toast-developer.webp"
          size={[1232, 308]}
          inner="h-[74px] w-[294px] rotate-2"
        />
      </div>
    </section>
  );
}
