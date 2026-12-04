import { Noto_Naskh_Arabic, Noto_Sans } from "next/font/google";

// Fonts only used for Nagwa's specimens and screens-in-code (the type scale,
// the button in the system map), so they aren't preloaded on other pages.
export const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  preload: false,
});
// Droid Arabic Naskh (the font Nagwa uses) is not on Google Fonts; Noto Naskh
// Arabic is its closest sibling.
export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: "700",
  preload: false,
});
