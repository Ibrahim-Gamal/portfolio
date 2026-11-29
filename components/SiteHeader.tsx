import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/ui/Pill";
import { links } from "@/lib/links";

// Nav (Figma node 12:8). Sits on top of the hero sky, so it's positioned
// absolutely over it instead of taking its own space.

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-5 z-10 md:top-7">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 md:px-10 xl:px-0">
        <Link
          href="/"
          className="font-signature text-[32px] leading-[58px] text-ink md:text-[40px]"
        >
          ibrahim gamal
        </Link>

        <nav aria-label="Main" className="flex items-center gap-8">
          {/* Text links hide on small screens: they only jump down the page */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] leading-5 font-medium text-ink transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="relative">
            <Pill href={links.resume} external>
              Resume
            </Pill>
            {/* Sleeping cat on the Resume pill (decorative). Moves to the
                cat companion component in a later step. */}
            <Image
              src="/images/hero/cat-sleeping.svg"
              alt=""
              aria-hidden="true"
              width={64}
              height={38.4}
              className="pointer-events-none absolute top-[-24px] left-[22px] h-auto w-12 select-none md:top-[-32.5px] md:left-[29px] md:w-16"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
