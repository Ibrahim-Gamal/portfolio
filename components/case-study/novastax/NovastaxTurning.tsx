import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// The turning point (Figma 254:71 desktop, 327:504 mobile), on navy.
// The comparison is a real <table>, so screen readers can read it row by
// row. Ticks and dashes are drawn, with a hidden "Yes" / "No" for them.
const COLS = ["Gauth", "Solvely", "Photomath", "NovaStax"];
type Cell = boolean | string;
const ROWS: { label: string; cells: Cell[] }[] = [
  { label: "Snap a question, get it explained", cells: [true, true, "Maths only", true] },
  { label: "School books, by curriculum", cells: [false, false, false, true] },
  { label: "Upload a whole book as a PDF", cells: [false, false, false, true] },
  { label: "Arabic", cells: [false, false, false, true] },
  { label: "Listen to the explanation", cells: [true, false, false, true] },
  { label: "Free tier and trial", cells: [true, true, true, true] },
];
const INSIGHTS = [
  ["The camera is the front door.", "Every app that students love starts from a photo, not a menu of books."],
  ["Nobody starts from your book.", "None of them has the school book itself, by curriculum, or lets you upload a whole one."],
  ["Nobody speaks Arabic.", "Gauth and Solvely don't support it, and Photomath only covers maths."],
];

function Mark({ value }: { value: Cell }) {
  if (value === true)
    return (
      <>
        <Check aria-hidden="true" strokeWidth={1.5} absoluteStrokeWidth className="mx-auto size-3 text-(--nx-navy-900) md:size-[18px]" />
        <span className="sr-only">Yes</span>
      </>
    );
  if (value === false)
    return (
      <>
        <span aria-hidden="true" className="text-[#bfc4cc]">—</span>
        <span className="sr-only">No</span>
      </>
    );
  // "Maths only": two lines on mobile
  const [a, ...rest] = value.split(" ");
  return (
    <>
      {a} <br className="md:hidden" />
      {rest.join(" ")}
    </>
  );
}

export function NovastaxTurning() {
  return (
    <section aria-labelledby="nx-turning" className="bg-(--nx-navy-900) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-12`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-gold)`}>The turning point</p>
          <h2 id="nx-turning" className={`${T.title} text-[30px] leading-[1.1] text-white md:max-w-[820px] md:text-5xl`}>
            Then I looked at how students{" "}
            <span className="md:block">actually ask for help.</span>
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-white/78 md:max-w-[820px] md:text-lg`}>
            I studied the AI learning market on my own: Gauth, Solvely and
            Photomath. They all start in the same place, the camera.
          </p>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-[20px] bg-white">
            <table className={`${T.text} w-full table-fixed border-collapse text-xs leading-[normal] text-(--nx-navy-900) md:text-base`}>
              <caption className="sr-only">
                How NovaStax compares with Gauth, Solvely and Photomath
              </caption>
              <colgroup>
                <col className="w-[110px] md:w-[220px] lg:w-[400px]" />
                <col /><col /><col /><col />
              </colgroup>
              <thead>
                <tr>
                  <td className="h-[54px] md:h-16" />
                  {COLS.map((c) => (
                    <th
                      key={c}
                      scope="col"
                      className={`p-0 text-center text-[11px] md:px-2 md:text-[15px] lg:px-6 ${c === "NovaStax" ? `${T.title} bg-(--nx-gold-100) md:text-xl` : "font-semibold"}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="h-[53px] border-t border-(--nx-line) md:h-auto">
                    <th scope="row" className="py-2.5 pr-1.5 pl-3.5 text-left font-medium md:px-4 lg:px-6 md:py-[18px]">
                      {row.label}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className={`p-0 text-center md:px-2 lg:px-6 ${i === 3 ? "bg-(--nx-gold-100)" : ""}`}
                      >
                        <Mark value={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:flex lg:flex-row max-lg:sm:[&>:last-child:nth-child(odd)]:col-span-2">
          {INSIGHTS.map(([title, body], i) => (
            <Reveal key={title} delay={i * 120} className="lg:flex-1">
              <li className="flex h-full flex-col gap-2.5 rounded-[20px] bg-(--nx-navy-800) px-5 py-6 md:p-7">
                <span className={`${T.eyebrow} text-(--nx-gold)`}>0{i + 1}</span>
                <h3 className={`${T.title} text-[22px] leading-[1.2] text-white md:text-2xl`}>{title}</h3>
                <p className={`${T.text} text-base leading-normal text-white/75`}>{body}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-10 pt-10 tab:flex-row tab:gap-12 lg:gap-16">
          <Reveal className="flex flex-1 flex-col gap-5">
            <p className={`${T.eyebrow} text-(--nx-gold)`}>The pitch</p>
            <h3 className={`${T.title} text-[30px] leading-[1.15] text-white md:max-w-[620px] md:text-[40px]`}>
              I brought the idea to the company. The CEO backed it, and Snap became the core of NovaStax.
            </h3>
            <p className={`${T.text} text-base leading-[1.55] text-white/78 md:max-w-[560px] md:text-lg`}>
              Snap a question from any page, get it explained step by step,
              listen to it, and ask a follow-up. The books stayed, and Snap
              became the fastest way in.
            </p>
          </Reveal>
          <Reveal delay={120} className="w-full max-w-[260px] min-w-0 md:max-w-[280px] tab:w-[280px] tab:shrink-0">
            <Phone
              src="/images/work/novastax/snap-answered.webp"
              width={1170}
              height={2532}
              alt="The Snap answer screen of the NovaStax app: a photographed triangle question, explained step by step, with a Listen button"
              sizes="280px"
              border={1.786}
              rounded={12.14}
              className="w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
