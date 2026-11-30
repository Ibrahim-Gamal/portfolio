import { MobileMenu } from "@/components/MobileMenu";
import { ResumeWithCat } from "@/components/ResumeWithCat";
import { Signature } from "@/components/Signature";

// Nav. Desktop: Figma node 12:8. Mobile (below 768px): Figma node 50:17.
// Sits on top of the hero sky, so it's positioned absolutely over it
// instead of taking its own space.

const sections = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

// base: "" on Home (in-page links like #work), "/" on other pages, so the
// links go back to the Home sections (/#work).
export function SiteHeader({ base = "" }: { base?: string }) {
  const navLinks = sections.map((link) => ({
    ...link,
    href: base + link.href,
  }));
  // Row starts 36px from the top on mobile, 28px on desktop (both Figma).
  // That leaves room above the pill, so the cat never gets cut off.
  return (
    <header id="site-header" className="absolute inset-x-0 top-9 z-10 md:top-7">
      <div className="relative mx-auto flex max-w-[1120px] items-center justify-between px-5 md:px-10 xl:px-0">
        <Signature />

        <nav aria-label="Main" className="flex items-center gap-2 md:gap-8">
          {/* Desktop links. On mobile they live in the menu instead. */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                {/* hover-underline: shared animated underline, see globals.css */}
                <a
                  href={link.href}
                  className="hover-underline text-[15px] leading-5 font-medium text-ink"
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
