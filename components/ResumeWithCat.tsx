import Image from "next/image";
import { Pill } from "@/components/ui/Pill";
import { links } from "@/lib/links";

// Resume pill with the sleeping cat on it. Used in the header and again in
// the open mobile menu (Figma shows the cat there too).
//
// "group" lets the cat react when anything inside is hovered: the pill OR
// the cat itself. Keyboard focus wakes it too.
// Figma: sleeping 48:12 (64px) and 50:40 (48px, mobile), awake 19:51.
// Moves to the cat companion component in a later step.
export function ResumeWithCat() {
  return (
    <div className="group relative">
      <Pill href={links.resume} size="nav" external>
        Resume
      </Pill>
      <div
        aria-hidden="true"
        className="absolute top-[-24.3px] left-[27px] w-12 select-none md:top-[-33.4px] md:left-[24px] md:w-16"
      >
        <div className="transition-opacity duration-200 group-focus-within:opacity-0 group-hover:opacity-0 motion-reduce:transition-none">
          {/* Mobile has its own 48px drawing: strokes are scaled by hand so
              the closed eyes stay 1px (CLAUDE.md). */}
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
  );
}
