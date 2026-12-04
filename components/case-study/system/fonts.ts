import { Noto_Sans } from "next/font/google";
import localFont from "next/font/local";

// Fonts only used for Nagwa's specimens and screens-in-code (the type scale,
// the button in the system map), so they aren't preloaded on other pages.
export const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  preload: false,
});
// Droid Arabic Naskh, the Arabic font Nagwa uses. It is not on Google Fonts,
// so the files live in app/fonts and load with next/font/local.
export const naskh = localFont({
  src: [
    { path: "../../../app/fonts/DroidArabicNaskh-Regular.ttf", weight: "400" },
    { path: "../../../app/fonts/DroidArabicNaskh-Bold.ttf", weight: "700" },
  ],
  preload: false,
});
