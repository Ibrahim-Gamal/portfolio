import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { CairoTime } from "@/components/CairoTime";
import { Pill } from "@/components/ui/Pill";
import { emailAddress, links } from "@/lib/links";

// Contact + footer (Figma node 12:129): night sky with stars and a moon.
// "Let's talk.", one line, email pill + Download resume; columns Navigate /
// Elsewhere / Based in (Cairo, Egypt + live local time); a divider with the
// sleeping cat; then the footer row.
//
// .on-night switches the keyboard focus ring to light sky blue so it stays
// visible on the dark background (globals.css).

// Stars from Figma: [left px of 1440, top px of 643, size px]. Positions are
// turned into % so they spread the same way at any size. White, ~80%.
const stars: [number, number, number][] = [
  [86, 428, 3], [717, 114, 2], [1277, 116, 4], [1418, 507, 3],
  [1268, 338, 2], [907, 472, 4], [926, 158, 3], [1104, 503, 3],
  [950, 322, 3], [1075, 111, 2], [1091, 356, 3], [64, 158, 2],
  [1419, 280, 3], [574, 277, 2], [228, 494, 3], [253, 133, 2],
];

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
    <p className="text-sm leading-normal text-night-muted">{children}</p>
  );
}

export function Contact() {
  return (
    <footer
      id="contact"
      className="on-night relative overflow-hidden bg-[linear-gradient(180deg,#fff_0%,var(--night-1)_14%,var(--night-2)_62%,var(--night-3)_100%)] px-5 pt-32 pb-10 md:px-10 md:pt-[170px] md:pb-11"
    >
      {/* Stars and moon: decorative, behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map(([left, top, size]) => (
          <span
            key={`${left}-${top}`}
            // On small screens the text fills the width from the left edge,
            // so only the stars along the right edge stay there (no star on
            // top of text). Desktop shows all, as in Figma.
            className={`absolute rounded-full bg-white/80 ${
              left < 1260 ? "hidden md:block" : ""
            }`}
            style={{
              left: `${(left / 1440) * 100}%`,
              top: `${(top / 643) * 100}%`,
              width: size,
              height: size,
            }}
          />
        ))}
        {/* Moon SVG includes its soft glow, so it's larger than the 48px moon */}
        <Image
          src="/images/contact/moon.svg"
          alt=""
          width={120}
          height={120}
          className="absolute top-[52px] right-[-16px] w-[96px] md:top-[114px] md:right-auto md:left-[80.83%] md:w-[120px]"
        />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-14 md:flex-row md:items-start md:justify-between md:gap-10">
          {/* Left: heading, line, buttons */}
          <div className="flex flex-col gap-5 md:gap-[22px]">
            <h2 className="font-display text-[56px] leading-[1.05] font-semibold tracking-[-0.04em] text-white md:text-[88px] md:leading-[1.2]">
              Let’s talk.
            </h2>
            <p className="max-w-[520px] text-[17px] leading-normal text-night-text md:text-[19px]">
              Open to conversations about design, products, and building things
              that feel calm to use.
            </p>
            <div className="flex flex-wrap gap-3 pt-2.5">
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

          {/* Right: three columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 md:flex md:gap-[72px] md:pt-6">
            <nav aria-label="Footer" className="flex flex-col gap-3.5">
              <ColumnLabel>Navigate</ColumnLabel>
              {navigate.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover-underline w-fit text-base leading-normal font-medium text-white"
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
                  className="hover-underline flex w-fit items-center gap-1 text-base leading-normal font-medium text-white"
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
              <p className="text-base leading-normal font-medium text-white">
                Cairo, Egypt
              </p>
              <CairoTime className="font-mono text-[13px] leading-normal text-night-text" />
            </div>
          </div>
        </div>

        {/* Divider with the sleeping cat lying on it (decorative) */}
        <div className="relative mt-20 h-px bg-white/14 md:mt-[110px]">
          <Image
            src="/images/contact/cat-divider.svg"
            alt=""
            aria-hidden="true"
            width={100}
            height={60}
            className="absolute top-[-43px] right-2 w-[72px] md:top-[-54px] md:right-9 md:w-[100px]"
          />
        </div>

        <div className="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/contact/logo-footer.svg"
              alt=""
              aria-hidden="true"
              width={32}
              height={24}
            />
            <p className="font-mono text-xs leading-normal text-night-muted">
              © 2026 Ibrahim Gamal
            </p>
          </div>
          <p className="font-mono text-xs leading-normal text-night-muted">
            Designed and built by me, mostly at night.
          </p>
        </div>
      </div>
    </footer>
  );
}
