import { AboutText } from "@/components/AboutText";
import { Reveal } from "@/components/Reveal";

// About (Figma node 12:74): white band, heading on the left, two
// paragraphs on the right. Stacks on small screens. The heading reveals on
// scroll; the text types itself out (AboutText).
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 border-t border-line bg-surface px-5 py-[72px] md:border-t-0 md:px-10 md:py-[120px]"
    >
      <div className="mx-auto grid max-w-[1120px] gap-5 md:grid-cols-[240px_minmax(0,720px)] md:gap-[120px]">
        <Reveal>
          <h2
            id="about-title"
            className="font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] md:tracking-[-0.025em] text-ink md:text-[44px] md:leading-[1.2]"
          >
            About Me
          </h2>
        </Reveal>
        <AboutText />
      </div>
    </section>
  );
}
