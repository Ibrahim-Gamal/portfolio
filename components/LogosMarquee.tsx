// Logos marquee (Figma node 13:2): "Places I've designed for" and one slow,
// endless row of company names. Pure CSS, no JavaScript.
//
// - The list is rendered twice inside one track; the track slides left by
//   half its width (one copy) every 40s, then repeats. Screen readers only
//   get the first copy; the second is aria-hidden.
// - Hover pauses the row; each name goes from muted grey to full ink.
// - Edges fade out with a CSS mask, so the fade works on any background.
// - prefers-reduced-motion: no movement. The duplicate is hidden and the
//   names wrap, centred.
//
// Names are text placeholders, exactly as in Figma. When the real logo files
// arrive, each item becomes an image (alt = company name). Logos in their
// real colours replace the grey-to-ink hover.

const companies = [
  "Nagwa",
  "Orange Digital Center",
  "Coduture",
  "Senior Code",
  "FoxForces",
  "Graviton Ventures",
  "Sequel Solutions",
  "Dubisign",
];

function LogoList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 ${
        duplicate ? "motion-reduce:hidden" : ""
      }`}
    >
      {companies.map((name) => (
        <li
          key={name}
          // pr (not gap) so both copies end with the same space and the
          // 50% slide lines up exactly. 72px desktop (Figma), 48px mobile.
          className="pr-12 font-display text-xl leading-normal font-semibold md:leading-[31px] tracking-[-0.015em] whitespace-nowrap text-ink/40 transition-colors duration-200 hover:text-ink md:pr-[72px] md:text-[26px] motion-reduce:px-6 md:motion-reduce:px-9"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export function LogosMarquee() {
  return (
    <section
      id="logos"
      aria-labelledby="logos-title"
      className="pt-2 pb-14 md:pb-[72px]"
    >
      <h2
        id="logos-title"
        className="text-center text-sm leading-normal text-muted md:text-[15px] md:leading-5"
      >
        Places I’ve designed for
      </h2>

      {/* Viewport: clips the track and fades both edges (48px mobile,
          200px desktop as in Figma). "group" lets hover anywhere on the
          row pause the track. */}
      <div className="group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_48px,black_calc(100%-48px),transparent)] md:mt-7 md:[mask-image:linear-gradient(to_right,transparent,black_200px,black_calc(100%-200px),transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center">
          <LogoList />
          <LogoList duplicate />
        </div>
      </div>
    </section>
  );
}
