import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { CaseStudy } from "@/lib/case-studies";

// Key screens (Figma 95:557 desktop, 105:77 mobile): six phones with a
// caption under each, on white. 2 columns on mobile, 3 from tablet up.
// Motion (docs/case-study-motion.md): one Reveal on the header, then each
// phone with its caption, staggered 120ms across a row of three.
export function CaseStudyScreens({ study }: { study: CaseStudy }) {
  const { statement, items } = study.screens;

  return (
    <section
      aria-labelledby="screens-title"
      className="bg-surface px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-7 md:gap-12">
        <Reveal className="flex flex-col gap-7 md:gap-4">
          <h2
            id="screens-title"
            className="font-mono text-[13px] leading-[17px] text-muted md:text-sm md:leading-[18px]"
          >
            Key screens
          </h2>
          <p className="max-w-[720px] font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[1.08]">
            {statement}
          </p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          {items.map(({ title, caption, shortCaption, image }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 120}>
                <figure className="flex flex-col items-center gap-2.5 text-center md:gap-4">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 768px) 280px, 150px"
                    className="aspect-[280/622] h-auto w-full max-w-[150px] object-cover rounded-[16.6px] border-[0.8px] border-ink md:max-w-[280px] md:rounded-[31px] md:border-[1.5px]"
                  />
                  <figcaption className="flex flex-col gap-2.5 md:gap-1">
                    <h3 className="text-[14.5px] leading-[19px] font-medium text-ink md:text-base md:leading-[21px]">
                      {title}
                    </h3>
                    <p className="text-[13px] leading-[1.4] text-muted md:text-[14.5px] md:leading-[1.45]">
                      {shortCaption ? (
                        <>
                          <span className="md:hidden">{shortCaption}</span>
                          <span className="hidden md:inline">{caption}</span>
                        </>
                      ) : (
                        caption
                      )}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
