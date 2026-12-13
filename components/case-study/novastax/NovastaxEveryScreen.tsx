import { Reveal } from "@/components/Reveal";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Browser } from "./Browser";
import { T, WRAP } from "./ui";

// Every screen (Figma 258:102 desktop, 327:895 mobile): the same Snap screen
// on web, iPad and phone, all about the same height, with a label under each.
// Mobile: the web screen on top, then iPad and phone side by side.
// The labels are sentence case (the site has no all-caps text); Figma draws
// them as WEB / IPAD / PHONE.
const LABEL = `${T.text} text-[13px] leading-normal font-semibold tracking-[0.02em] text-(--nx-grey)`;

// One iPad or phone, drawn from the Figma numbers (px at the design width:
// `m` = mobile frame, `d` = desktop frame). Everything inside is `cqw` (a % of
// the device's own width), so it scales with the device.
//   corner radius 10 (mobile) / 14 (desktop); navy bezel 3 / 4; the screen sits
//   inside the bezel with radius = corner radius - bezel (7 / 10), so the
//   status bar is never clipped by the corners; the island sits 2.8px inside
//   the bezel, centred at the top.
const BEZEL = { m: 3, d: 4 };
const RADIUS = { m: 10, d: 14 };
const pc = (px: number, w: number) => `${((px / w) * 100).toFixed(4)}cqw`;

function Device({
  src, width, height, alt, sizes, size, aspect, deskAspect, island = false,
}: {
  src: string; width: number; height: number; alt: string; sizes: string;
  size: { m: number; d: number }; aspect: string; deskAspect: string; island?: boolean;
}) {
  const v = (k: "m" | "d") => ({
    b: pc(BEZEL[k], size[k]),
    r: pc(RADIUS[k], size[k]),
    sr: pc(RADIUS[k] - BEZEL[k], size[k]),
    // island: 30% x 8.5% of the width, 6.78px / 6px from the top
    it: pc(k === "d" ? 6.78 : 6, size[k]),
    ih: pc(size[k] * 0.085, size[k]),
    sh: `0 ${pc(size[k] * 0.118, size[k])} ${pc(size[k] * 0.26, size[k])} 0 #0f1f3824`,
  });
  const m = v("m");
  const d = v("d");
  return (
    <div
      className={`@container relative w-full [aspect-ratio:var(--dv-a)] md:[aspect-ratio:var(--dv-da)]`}
      style={{ "--dv-a": aspect, "--dv-da": deskAspect } as CSSProperties}
    >
      <div
        className="absolute inset-0 overflow-hidden bg-[#0e1a2b] [border-radius:var(--dv-r)] [box-shadow:var(--dv-sh)] md:[border-radius:var(--dv-rd)] md:[box-shadow:var(--dv-shd)]"
        style={{ "--dv-r": m.r, "--dv-rd": d.r, "--dv-sh": m.sh, "--dv-shd": d.sh } as CSSProperties}
      >
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          quality={90}
          className="absolute max-w-none object-cover object-top [top:var(--dv-b)] [left:var(--dv-b)] [width:calc(100%-2*var(--dv-b))] [height:calc(100%-2*var(--dv-b))] [border-radius:var(--dv-sr)] md:[top:var(--dv-bd)] md:[left:var(--dv-bd)] md:[width:calc(100%-2*var(--dv-bd))] md:[height:calc(100%-2*var(--dv-bd))] md:[border-radius:var(--dv-srd)]"
          style={{ "--dv-b": m.b, "--dv-bd": d.b, "--dv-sr": m.sr, "--dv-srd": d.sr } as CSSProperties}
        />
        {island && (
          <span
            aria-hidden="true"
            className="absolute left-[35%] w-[30%] rounded-full bg-black [height:var(--dv-ih)] [top:var(--dv-it)] md:[height:var(--dv-ihd)] md:[top:var(--dv-itd)]"
            style={{ "--dv-ih": m.ih, "--dv-it": m.it, "--dv-ihd": d.ih, "--dv-itd": d.it } as CSSProperties}
          />
        )}
      </div>
    </div>
  );
}

export function NovastaxEveryScreen() {
  return (
    <section aria-labelledby="nx-every" className="bg-(--nx-cream) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-grey)`}>One product, every screen</p>
          <h2 id="nx-every" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:text-5xl`}>
            The same Snap on phone, tablet and web.
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:max-w-[820px] md:text-lg`}>
            Students switch devices all day. I designed every flow for iPhone
            and Android, iPad, desktop web and mobile web, so nothing feels
            like a lesser version.
          </p>
        </Reveal>

        {/* Figma 258:107 (desktop, 1120 wide) and 327:895 (mobile, 350 wide).
            Desktop: web 660 wide, iPad and phone one shared height, 40px gaps,
            bottom-aligned, labels 24px below. Mobile: web on top, iPad and
            phone side by side. Widths are shares of the row, so the whole
            thing scales together below 1120. */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:gap-[3.5714%]">
          <Reveal className="flex flex-col items-center gap-3 md:basis-[58.9286%] md:gap-6">
            <Browser
              src="/images/work/novastax/screen-web.webp"
              width={1800}
              height={1074}
              alt="The Snap screen on the NovaStax website: “Snap it or type it. Get it explained.”"
              sizes="(min-width: 1120px) 660px, (min-width: 768px) 59vw, 100vw"
              ratio="var(--dev-ar)"
              radius="var(--dev-r)"
              borderWidth="var(--dev-bw)"
              className="w-full [--dev-bw:0.2857cqw] [--dev-r:2.857cqw] md:[--dev-bw:0.2273cqw] md:[--dev-r:2.1212cqw] [--dev-ar:350/221.227] md:[--dev-ar:660/417.171]"
            />
            <span className={LABEL}>Web</span>
          </Reveal>
          <div className="flex items-end gap-5 md:contents">
            <Reveal delay={120} className="flex flex-[204.226] flex-col items-center gap-3 md:flex-none md:basis-[20.9972%] md:gap-6">
              <Device
                src="/images/work/novastax/screen-ipad.webp"
                width={2048}
                height={2732}
                alt="The Snap camera screen on an iPad"
                sizes="(min-width: 1120px) 236px, (min-width: 768px) 21vw, 50vw"
                size={{ m: 204.226, d: 235.169 }}
                aspect="204.226 / 272.301"
                deskAspect="235.169 / 313.559"
              />
              <span className={LABEL}>iPad</span>
            </Reveal>
            <Reveal delay={240} className="flex flex-[125.774] flex-col items-center gap-3 md:flex-none md:basis-[12.9313%] md:gap-6">
              <Device
                src="/images/work/novastax/screen-phone.webp"
                width={1170}
                height={2532}
                alt="The Snap camera screen on a phone"
                sizes="(min-width: 1120px) 145px, (min-width: 768px) 13vw, 30vw"
                size={{ m: 125.774, d: 144.831 }}
                aspect="125.774 / 272.301"
                deskAspect="144.831 / 313.559"
                island
              />
              <span className={LABEL}>Phone</span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
