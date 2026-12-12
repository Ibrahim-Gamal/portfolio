import { Reveal } from "@/components/Reveal";
import { Phone } from "./Phone";
import { T, WRAP } from "./ui";

// Payment rules (Figma 259:34 desktop, 327:966 mobile): four rule cards, then
// five screens with captions. Mobile: cards stacked; phones two per row, the
// last one centred.
const RULES = [
  ["A plan stays where it started.", "Subscribed through Apple? You can't change it from Google Play or the web, and the other way round. The app says where to manage it."],
  ["Restore Purchases, always.", "Apple requires a clear way to restore a subscription on a new device."],
  ["Privacy and Terms in plain sight.", "Both must be easy to reach from the plan and payment screens."],
  ["Cancel in the store.", "Cancelling a subscription happens in the store, so the app sends you there."],
];
const SCREENS = [
  ["pay-1", "My plan · Free", "The My plan screen on the free plan, with the Starter plan below"],
  ["pay-2", "Change plan on Google Play", "A sheet saying the plan is on Google Play, with an Open Google Play button"],
  ["pay-3", "Restore Purchases", "The My account menu, with Restore Purchases in the list"],
  ["pay-4", "Apple · confirm", "Apple's in-app purchase sheet confirming the Pro plan"],
  ["pay-5", "Google Play · subscribe", "Google Play's subscribe sheet for NovaStax Pro"],
];

export function NovastaxPayments() {
  return (
    <section aria-labelledby="nx-pay" className="bg-(--nx-cream) py-[72px] md:py-[120px]">
      <div className={`${WRAP} flex flex-col gap-10 md:gap-14`}>
        <Reveal className="flex flex-col gap-4">
          <p className={`${T.eyebrow} text-(--nx-grey)`}>Payments</p>
          <h2 id="nx-pay" className={`${T.title} text-[30px] leading-[1.1] text-(--nx-navy-900) md:max-w-[820px] md:text-5xl`}>
            Three stores, three rule books.
          </h2>
          <p className={`${T.text} text-base leading-[1.55] text-(--nx-grey) md:max-w-[820px] md:text-lg`}>
            Before designing a single plan screen, I studied how Apple, Google
            Play and the web each handle subscriptions. Their rules shaped the
            screens more than any layout choice.
          </p>
        </Reveal>

        <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {RULES.map(([title, body], i) => (
            <Reveal key={title} delay={(i % 4) * 120} className="h-full">
              <li className="flex h-full flex-col gap-2.5 rounded-[20px] border border-(--nx-line) bg-white px-5 py-6 md:p-7">
                <span className="font-mono text-xs text-(--nx-gold)">0{i + 1}</span>
                <h3 className={`${T.title} text-base leading-[1.2] text-(--nx-navy-900) md:text-[22px]`}>{title}</h3>
                <p className={`${T.text} text-[15px] leading-normal text-(--nx-grey)`}>{body}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <ul className="grid grid-cols-2 justify-items-center gap-x-5 gap-y-7 sm:grid-cols-3 sm:gap-x-8 lg:flex lg:flex-nowrap lg:justify-between lg:gap-x-4">
          {SCREENS.map(([img, caption, alt], i) => (
            <Reveal key={img} delay={(i % 5) * 120} className="w-[165px] lg:w-[196px] lg:min-w-0 lg:shrink">
              <li className="flex flex-col items-center gap-2.5 md:gap-3">
                <Phone
                  src={`/images/work/novastax/${img}.webp`}
                  width={1170}
                  height={2532}
                  alt={alt}
                  sizes="(min-width: 768px) 196px, 165px"
                  border={2.04}
                  rounded={12.24}
                  shadow={[8.16, 18.4]}
                  className="w-full"
                />
                <span className="w-full text-center font-mono text-xs leading-normal text-(--nx-grey)">{caption}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
