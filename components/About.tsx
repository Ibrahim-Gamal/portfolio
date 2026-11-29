// About (Figma node 12:74): white band, heading on the left, two
// paragraphs on the right. Stacks on small screens.
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 bg-surface px-5 py-20 md:px-10 md:py-[120px]"
    >
      <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-[240px_minmax(0,720px)] md:gap-[120px]">
        <h2
          id="about-title"
          className="font-display text-[34px] leading-tight font-semibold tracking-[-0.025em] text-ink md:text-[44px] md:leading-[1.2]"
        >
          About Me
        </h2>
        <div className="flex flex-col gap-5">
          <p className="text-[19px] leading-[1.55] text-ink md:text-[22px]">
            I’m Ibrahim, a designer with a computer science background, based in
            Cairo. I care about the quiet details that make a product feel
            effortless: clear flows, accessible interfaces and motion that feels
            natural.
          </p>
          <p className="text-[17px] leading-[1.6] text-muted md:text-lg">
            At Nagwa, I design for students and teachers, and help bring our
            design system to life in code. Outside of work, you’ll usually find
            me exploring a new tool, or looking up at the sky.
          </p>
        </div>
      </div>
    </section>
  );
}
