import { MobileMenu } from "@/components/MobileMenu";
import { ResumeWithCat } from "@/components/ResumeWithCat";
import { Signature } from "@/components/Signature";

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
        <Signature />

        <nav aria-label="Main" className="flex items-center gap-2 md:gap-8">
          {/* Desktop links. On mobile they live in the menu instead. */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                {/* Hover underline: a 1.5px ink line (same as the pill
                    borders) drawn with ::after. It starts at 0 width and
                    grows from the left on hover / keyboard focus. On leave
                    the origin flips to the right, so it slides out to the
                    right instead of reversing. Instant with reduced motion. */}
                <a
                  href={link.href}
                  className="relative text-[15px] leading-5 font-medium text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-out hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ResumeWithCat />

          <MobileMenu links={navLinks} />
        </nav>
      </div>
    </header>
  );
}
