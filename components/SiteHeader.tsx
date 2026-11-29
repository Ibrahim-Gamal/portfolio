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
  // 28px from the top (Figma) on every screen, so the cat never gets cut off.
  return (
    <header className="absolute inset-x-0 top-7 z-10">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 md:px-10 xl:px-0">
        <Link
          href="/"
          // Thin same-colour stroke (0.6px at 40px) thickens the script a touch:
          // browsers draw it lighter than Figma, and Sacramento has one weight.
          className="font-signature text-[32px] leading-[58px] text-ink [-webkit-text-stroke:0.015em_currentColor] md:text-[40px]"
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

          {/* "group" lets the cat react when anything inside is hovered:
              the pill OR the cat itself. Keyboard focus wakes it too. */}
          <div className="group relative">
            <Pill href={links.resume} external>
              Resume
            </Pill>
            {/* Cat on the Resume pill (decorative). Sleeps by default, wakes
                up on hover (Figma: sleeping 48:12, awake 19:51). Moves to the cat companion
                component in a later step. */}
            <div
              aria-hidden="true"
              // Same size and spot on every screen: the pill doesn't shrink on
              // mobile, so the cat keeps its Figma relationship to it.
              className="absolute top-[-33.4px] left-[24px] w-16 select-none"
            >
              <Image
                src="/images/hero/cat-sleeping.svg"
                alt=""
                width={64}
                height={38.4}
                className="h-auto w-full transition-opacity duration-200 group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none"
              />
              <Image
                src="/images/hero/cat-awake.svg"
                alt=""
                width={64}
                height={38.4}
                className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
              />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
