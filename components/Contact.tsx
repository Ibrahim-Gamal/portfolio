import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CairoTime } from "@/components/CairoTime";
import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/ui/Pill";
import { emailAddress, links } from "@/lib/links";

// Contact + footer. Desktop: Figma node 12:129. Mobile (below 768px):
// Figma node 52:122 in "Home — Mobile".
// Night sky with stars and a moon. "Let's talk.", one line, email pill +
// Download resume; columns Navigate / Elsewhere / Based in (Cairo, Egypt +
// live local time); a divider with the sleeping cat; then the footer.
//
// .on-night switches the keyboard focus ring to light sky blue so it stays
// visible on the dark background (globals.css).
//
// Also used on case study pages, which pass base="/" so the Navigate links
// point back to the Home sections (like SiteHeader).

// Stars from Figma: [left, top, size] in px of each frame. Positions become
// % so they spread the same way at any size. White, ~80%.
const desktopStars: [number, number, number][] = [
  [86, 428, 3], [717, 114, 2], [1277, 116, 4], [1418, 507, 3],
  [1268, 338, 2], [907, 472, 4], [926, 158, 3], [1104, 503, 3],
  [950, 322, 3], [1075, 111, 2], [1091, 356, 3], [64, 158, 2],
  [1419, 280, 3], [574, 277, 2], [228, 494, 3], [253, 133, 2],
];
const mobileStars: [number, number, number][] = [
  [279, 441, 2], [263, 508, 4], [267, 125, 3], [350, 621, 2],
  [350, 543, 3], [346, 688, 2], [318, 309, 2], [355, 457, 3],
  [217, 425, 3], [345, 126, 2], [255, 698, 3], [134, 440, 3],
  [344, 391, 4], [81, 727, 3],
];

function Stars({
  stars,
  frame,
  className,
}: {
  stars: [number, number, number][];
  frame: { width: number; height: number };
  className: string;
}) {
  return stars.map(([left, top, size]) => (
    <span
      key={`${left}-${top}`}
      className={`absolute rounded-full bg-white/80 ${className}`}
      style={{
        left: `${(left / frame.width) * 100}%`,
        top: `${(top / frame.height) * 100}%`,
        width: size,
        height: size,
      }}
    />
  ));
}

const navigate = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

const elsewhere = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "Behance", href: links.behance },
  { label: "Dribbble", href: links.dribbble },
];

function ColumnLabel({ children }: { children: string }) {
  return (
    <p className="text-sm leading-[18px] text-night-muted md:leading-normal">{children}</p>
  );
}

export function Contact({ base = "" }: { base?: string }) {
  return (
    <footer
      id="contact"
      className="on-night relative overflow-hidden bg-[linear-gradient(180deg,#fff_0%,var(--night-1)_14%,var(--night-2)_62%,var(--night-3)_100%)] px-5 pt-[104px] pb-9 md:px-10 md:pt-[170px] md:pb-11"
    >
      {/* Stars and the desktop moon: decorative, behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Stars
          stars={mobileStars}
          frame={{ width: 390, height: 883 }}
          className="md:hidden"
        />
        <Stars
          stars={desktopStars}
          frame={{ width: 1440, height: 643 }}
          className="hidden md:block"
        />
        {/* Moon SVG includes its soft glow, so it's larger than the 48px moon */}
        <Image
          src="/images/contact/moon.svg"
          alt="" aria-hidden="true"
          width={120}
          height={120}
          className="absolute top-[114px] left-[80.83%] hidden w-[120px] md:block"
        />
      </div>

      <Reveal className="relative mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          {/* Left: heading, line, buttons */}
          <div className="flex flex-col gap-4 md:gap-[22px]">
            {/* Mobile: the moon sits in the heading row, centred on the same
                line as "Let's talk." (Figma 52:122). Desktop moon is above. */}
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[60px] leading-[72px] font-semibold tracking-[-0.04em] text-white md:text-[88px] md:leading-[1.2]">
                Let’s talk.
              </h2>
              <span aria-hidden="true" className="relative mr-2 size-9 shrink-0 md:hidden">
                {/* 36px moon; the SVG adds 36px of glow on each side */}
                <Image
                  src="/images/contact/moon-mobile.svg"
                  alt="" aria-hidden="true"
                  width={108}
                  height={108}
                  className="absolute -inset-9 max-w-none"
                />
              </span>
            </div>
            <p className="max-w-[520px] text-[17px] leading-normal text-night-text md:text-[19px]">
              Open to conversations about design, products, and building things
              that feel calm to use.
            </p>
            <div className="flex flex-col items-start gap-2.5 pt-2 md:flex-row md:gap-3 md:pt-2.5">
              <Pill href={links.email} variant="nightSolid" size="large">
                {emailAddress}
              </Pill>
              <Pill
                href={links.resume}
                variant="nightOutline"
                size="large"
                external
                arrow={false}
              >
                Download resume
              </Pill>
            </div>
          </div>

          {/* Right: three columns (wrap on mobile, as in Figma) */}
          <div className="flex flex-wrap gap-x-10 gap-y-8 md:flex-nowrap md:gap-12 lg:gap-[72px] lg:pt-6">
            <nav aria-label="Footer" className="flex flex-col gap-3.5">
              <ColumnLabel>Navigate</ColumnLabel>
              {navigate.map((item) => (
                <a
                  key={item.href}
                  href={base + item.href}
                  className="hover-underline w-fit text-base leading-[21px] font-medium text-white md:leading-normal"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3.5">
              <ColumnLabel>Elsewhere</ColumnLabel>
              {elsewhere.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-underline flex w-fit items-center gap-1 text-base leading-[21px] font-medium text-white md:leading-normal"
                >
                  {item.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3.5">
              <ColumnLabel>Based in</ColumnLabel>
              <p className="text-base leading-[21px] font-medium text-white md:leading-normal">
                Cairo, Egypt
              </p>
              <CairoTime className="font-mono text-[13px] leading-[17px] text-night-text md:leading-normal" />
            </div>
          </div>
        </div>

        {/* Divider with the sleeping cat lying on it (decorative). Mobile has
            its own 72px drawing so the strokes stay crisp. */}
        <div className="relative mt-[72px] h-px bg-white/14 md:mt-[110px]">
          <Image
            src="/images/contact/cat-divider-mobile.svg"
            alt=""
            aria-hidden="true"
            width={72}
            height={43}
            className="absolute top-[-39px] right-2 h-auto w-[72px] md:hidden"
          />
          <Image
            src="/images/contact/cat-divider.svg"
            alt=""
            aria-hidden="true"
            width={100}
            height={60}
            className="absolute top-[-54px] right-9 hidden w-[100px] md:block"
          />
        </div>

        <div className="flex flex-col gap-2.5 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/contact/logo-footer.svg"
              alt=""
              aria-hidden="true"
              width={32}
              height={24}
            />
            <p className="font-mono text-xs leading-4 text-night-muted md:leading-normal">
              © 2026 Ibrahim Gamal
            </p>
          </div>
          <p className="font-mono text-xs leading-4 text-night-muted md:leading-normal">
            Designed and built by me, mostly at night.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
