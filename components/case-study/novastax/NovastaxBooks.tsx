import { Reveal } from "@/components/Reveal";
import { Browser } from "./Browser";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// The books (Figma 256:110373 desktop, 327:662 mobile): the web book reader
// and two app screens, all the same height on desktop, then three captions.
// Mobile: browser full width, two phones side by side, captions stacked.
const CAPTIONS = [
  ["Book reader · Web", "Tap a segment to hear it. Listened segments turn green, so you know where you stopped."],
  ["Stax · App", "Your books, photos and chats, all in one place."],
  ["Explore · App", "Books by grade and subject, for each country's curriculum."],
];

export function NovastaxBooks() {
  return (
    <section aria-labelledby="nx-books" className="bg-white py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-grey)`}>The books</p>
          <h2 id="nx-books" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:max-w-[820px] md:text-5xl`}>
            Your own school book,{" "}
            <span className="md:block">explained segment by segment.</span>
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:max-w-[820px] md:text-lg`}>
            Stax keeps your books, photos and chats in one place. Explore
            finds books by grade and subject. And inside a book, every
            segment can be explained out loud.
          </p>
        </Reveal>

        <Reveal className="flex flex-col items-center gap-5 md:flex-row md:items-end md:gap-8">
          <Browser
            src="/images/work/novastax/books-web.webp"
            width={3600}
            height={1684}
            alt="The book reader on the NovaStax website: a school book page on the left, its explanation with an audio player on the right"
            sizes="(min-width: 1120px) 728px, (min-width: 768px) 65vw, 100vw"
            className="w-full md:flex-[728]"
          />
          <div className="flex w-full gap-5 md:flex-[360]">
            <Phone
              src="/images/work/novastax/app-stax.webp"
              width={1170}
              height={2532}
              alt="The Stax screen of the app: My books and My photos"
              sizes="(min-width: 1120px) 170px, 45vw"
              border={1.875}
              rounded={11.87}
              shadow={[12.5, 25]}
              className="min-w-0 flex-1"
            />
            <Phone
              src="/images/work/novastax/app-explore.webp"
              width={1170}
              height={2532}
              alt="The Explore screen of the app: books by grade and subject"
              sizes="(min-width: 1120px) 170px, 45vw"
              border={1.875}
              rounded={11.87}
              shadow={[12.5, 25]}
              className="min-w-0 flex-1"
            />
          </div>
        </Reveal>

        <ul className="flex flex-col gap-5 md:flex-row md:gap-8">
          {CAPTIONS.map(([title, text], i) => (
            <Reveal key={title} delay={i * 120} className="md:flex-1">
              <li className="flex flex-col gap-1.5">
                <h3 className={`${T.text} text-[15px] leading-normal font-semibold text-(--nx-navy-900)`}>{title}</h3>
                <p className={`${T.text} text-sm leading-normal text-(--nx-grey)`}>{text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
