import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { SystemCaseStudy } from "@/lib/nagwa-design-system";

// Nagwa case study hero (Figma 114:24 desktop, 196:18006 mobile).
// No entrance animation: it's on screen at load (docs/case-study-motion.md).
//
// The white clouds at the bottom (Figma frame "Clouds") drift right to left
// forever: the track holds two copies of the art (the second is only there
// to make the loop seamless, so each copy is aria-hidden) and moves by half its width
// (`animate-clouds`, 60s linear infinite, globals.css). Decorative
// (aria-hidden). With reduced motion nothing moves (`motion-safe:`).
//
// Desktop: the browser and the phone are placed in % of the 1120 × 560 Figma
// stage, and radii / notch in container units (cqw), so it all scales
// together. Mobile (below 768px) uses the single exported image
// "img / m-hero-visual" instead.

export function SystemHero({ study }: { study: SystemCaseStudy }) {
  const { tag, title, intro, browser, phone, mobileVisual } = study.hero;

  return (
    <section
      aria-labelledby="case-title"
      className="relative overflow-hidden bg-linear-to-b from-sky-mid to-bg px-5 pt-32 pb-5 md:px-10 md:pt-[158px] md:pb-10"
    >
      <div className="relative mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-4 pb-10 md:gap-6 md:pb-0">
          {/* Back link: the arrow nudges 2px left on hover (mirror of ↗) */}
          <Link
            href="/#work"
            className="group flex w-fit items-center gap-1.5 text-[15px] leading-5 font-medium text-muted"
          >
            <ArrowLeft
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              absoluteStrokeWidth
              className="shrink-0 transition-[translate] duration-160 ease-out motion-safe:group-hover:-translate-x-0.5"
            />
            <span className="hover-underline">All work</span>
          </Link>

          {/* Client: logo, thin divider, project tag */}
          <div className="flex items-center gap-4">
            <Image
              src="/images/work/nagwa/nagwa-logo.svg"
              alt="" aria-hidden="true"
              width={37}
              height={32}
              className="h-8 w-[37.08px] shrink-0"
            />
            <span
              aria-hidden="true"
              className="h-6 w-px shrink-0 bg-(--cs-divider)"
            />
            <p className="flex items-center gap-2 font-mono text-sm leading-[18px] font-medium text-ink">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-(--cs-accent)"
              />
              {tag}
            </p>
          </div>

          <h1
            id="case-title"
            className="max-w-[900px] font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.04em] text-ink md:text-[76px] md:leading-none"
          >
            {title}
          </h1>

          <p className="max-w-[720px] text-base leading-normal text-muted md:text-xl">
            {intro}
          </p>
        </div>

        {/* Mobile: one exported image */}
        <Image
          src={mobileVisual.src}
          alt={mobileVisual.alt}
          width={mobileVisual.width}
          height={mobileVisual.height}
          sizes="(max-width: 767px) 90vw, 1px"
          loading="eager"
          className="block h-auto w-full md:hidden"
        />

        {/* Desktop: browser + phone on a 1120 × 560 stage. Both rise out of the
            clouds, so only the bottom edge crops them (clip-path). The sides
            and top are left open (80px), so their shadows show in full. */}
        <div className="@container relative hidden aspect-[1120/560] w-full [clip-path:inset(-80px_-80px_0_-80px)] md:block">
          <div className="absolute top-[12.857%] left-0 aspect-[880/620] w-[78.571%] overflow-hidden rounded-frame border-[1.5px] border-ink bg-surface shadow-[0_18px_44px_0_rgb(13_38_89/0.16)]">
            <Image
              src={browser.src}
              alt={browser.alt}
              width={browser.width}
              height={browser.height}
              sizes="(min-width: 1200px) 880px, 78vw"
              loading="eager"
              className="absolute -top-[1.5px] -left-[1.5px] h-[calc(100%+3px)] w-[calc(100%+3px)] max-w-none object-cover"
            />
          </div>
          <div className="absolute top-[26.786%] left-[76.786%] aspect-[250/541.33] w-[22.321%] overflow-hidden rounded-[2.5cqw] border-[1.5px] border-ink bg-surface shadow-[0_20px_48px_0_rgb(13_38_89/0.22)]">
            <Image
              src={phone.src}
              alt={phone.alt}
              width={phone.width}
              height={phone.height}
              sizes="(min-width: 1200px) 250px, 22vw"
              loading="eager"
              className="absolute -top-[1.5px] -left-[1.5px] h-[calc(100%+3px)] w-[calc(100%+3px)] max-w-none object-cover"
            />
            {/* Notch and camera, drawn over the screenshot as in Figma */}
            <span
              aria-hidden="true"
              className="absolute top-[0.714cqw] left-[7.768cqw] h-[1.771cqw] w-[6.071cqw] rounded-[1.563cqw] bg-[#040404]"
            />
            <Image
              src="/images/work/nagwa/phone-camera.svg"
              alt="" aria-hidden="true"
              width={8}
              height={8}
              className="absolute top-[1.271cqw] left-[12.625cqw] size-[0.658cqw]"
            />
          </div>
        </div>
      </div>

      {/* Clouds: drift right to left, forever (decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-18px] h-[59px] overflow-hidden md:bottom-0 md:h-[140px]"
      >
        <div className="flex w-max motion-safe:animate-clouds md:-ml-10">
          {[0, 1].map((copy) => (
            <div key={copy} className="shrink-0" aria-hidden="true">
              <Image
                src="/images/work/nagwa/m-clouds.webp"
                alt="" aria-hidden="true"
                width={1125}
                height={110}
                className="block h-[59px] w-[600px] max-w-none md:hidden"
              />
              <Image
                src="/images/work/nagwa/clouds.svg"
                alt="" aria-hidden="true"
                width={1632}
                height={204}
                className="hidden h-auto w-[max(1632px,100vw)] max-w-none md:block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
