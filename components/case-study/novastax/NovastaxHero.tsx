import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Browser } from "./Browser";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// Hero (Figma 253:2464 desktop, 327:372 mobile). On screen at load, so no
// entrance animation. The browser and phone positions are % of the visual's
// width, so they scale from 350px (mobile) up to 1120px.
export function NovastaxHero() {
  return (
    <section
      aria-labelledby="nx-title"
      className="overflow-hidden bg-(--nx-cream) pt-[148px] pb-12 md:pt-[156px] md:pb-0"
    >
      <div className={WRAP}>
        <div className="flex flex-col gap-4 pb-20 md:gap-6 md:pb-14">
          <Link
            href="/work"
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

          <p className="flex items-center gap-2.5 font-mono text-[13px] leading-normal text-(--nx-navy-900)">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--nx-gold)" />
            NovaStax · Website &amp; app · 2026
          </p>

          <h1
            id="nx-title"
            className={`${T.title} max-w-[1100px] text-[40px] leading-[1.05] text-(--nx-navy-900) md:text-[72px]`}
          >
            From explaining the book{" "}
            <span className="md:block">to explaining anything you snap.</span>
          </h1>

          <p className={`${T.text} max-w-[760px] text-base leading-normal text-(--nx-grey) md:text-xl`}>
            NovaStax started as AI explanations for school books. My market
            research turned it into a study companion: snap any question, get
            it explained, then go back to your own book. I was the only
            designer, from the brand to the app, iPad and website, in Arabic
            and English.
          </p>
        </div>

        {/* Visual: 350×226 on mobile, 1120×600 on desktop */}
        <div className="relative aspect-[350/226] w-full md:aspect-[1120/600]">
          <Browser
            src="/images/work/novastax/hero-landing.webp"
            width={1800}
            height={2730}
            alt="The NovaStax website landing page, in English: “Your textbooks now talk back!”"
            sizes="(min-width: 1120px) 880px, (min-width: 768px) 79vw, 86vw"
            preload
            ratio="880 / 573.023"
            className="absolute top-0 left-0 w-[85.71%] md:top-[12%] md:w-[78.57%]"
          />
          {/* Mobile shows the camera screen, desktop the explanation */}
          <Phone
            src="/images/work/novastax/snap-camera.webp"
            width={780}
            height={1688}
            alt="The NovaStax app on a phone, on the Snap camera screen, ready to photograph a question"
            sizes="30vw"
            border={2}
            preload
            className="absolute top-0 left-[70.29%] w-[29.71%] md:hidden"
          />
          <Phone
            src="/images/work/novastax/snap-chat.webp"
            width={780}
            height={1688}
            alt="The NovaStax app on a phone: a photographed triangle question, explained step by step"
            sizes="(min-width: 1120px) 250px, 22vw"
            border={2}
            preload
            className="absolute top-[25%] left-[76.79%] hidden w-[22.32%] md:block"
          />
        </div>
      </div>
    </section>
  );
}
