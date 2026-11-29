import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { Pill } from "@/components/ui/Pill";
import { links } from "@/lib/links";

// Nav. Desktop: Figma node 12:8. Mobile (below 768px): Figma node 50:17.
// Sits on top of the hero sky, so it's positioned absolutely over it
// instead of taking its own space.

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export function SiteHeader() {
  // Row starts 36px from the top on mobile, 28px on desktop (both Figma).
  // That leaves room above the pill, so the cat never gets cut off.
  return (
    <header className="absolute inset-x-0 top-9 z-10 md:top-7">
      <div className="relative mx-auto flex max-w-[1120px] items-center justify-between px-5 md:px-10 xl:px-0">
        <Link
          href="/"
          // Thin same-colour stroke (0.6px at 40px) thickens the script a touch:
          // browsers draw it lighter than Figma, and Sacramento has one weight.
          // 30px at 390px wide (Figma), down to 26px on the narrowest phones
          // so it never touches the Resume pill.
          className="font-signature text-[clamp(1.625rem,7.7vw,1.875rem)] leading-[44px] text-ink [-webkit-text-stroke:0.015em_currentColor] md:text-[40px] md:leading-[58px]"
        >
          ibrahim gamal
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 md:gap-8">
          {/* Desktop links. On mobile they live in the menu instead. */}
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

          {/* "group" lets the cat react when anything inside is hovered:
              the pill OR the cat itself. Keyboard focus wakes it too. */}
          <div className="group relative">
            <Pill href={links.resume} size="nav" external>
              Resume
            </Pill>
            {/* Cat on the Resume pill (decorative). Sleeps by default, wakes
                up on hover. Figma: sleeping 48:12 (64px) and 50:40 (48px,
                mobile), awake 19:51. Moves to the cat companion component in
                a later step. */}
            <div
              aria-hidden="true"
              className="absolute top-[-24.3px] left-[27px] w-12 select-none md:top-[-33.4px] md:left-[24px] md:w-16"
            >
              <div className="transition-opacity duration-200 group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none">
                {/* Mobile has its own 48px drawing: strokes are scaled by
                    hand so the closed eyes stay 1px (CLAUDE.md). */}
                <Image
                  src="/images/hero/cat-sleeping-48.svg"
                  alt=""
                  width={48}
                  height={28.8}
                  className="h-auto w-full md:hidden"
                />
                <Image
                  src="/images/hero/cat-sleeping.svg"
                  alt=""
                  width={64}
                  height={38.4}
                  className="hidden h-auto w-full md:block"
                />
              </div>
              <Image
                src="/images/hero/cat-awake.svg"
                alt=""
                width={64}
                height={38.4}
                className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
              />
            </div>
          </div>

          <MobileMenu links={navLinks} />
        </nav>
      </div>
    </header>
  );
}
