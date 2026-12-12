import { Alexandria, Gloock, Hanken_Grotesk, Noto_Naskh_Arabic } from "next/font/google";

// Fonts for the NovaStax case study only. Loaded here (and imported only by
// the NovaStax layout) so no other page downloads them.
//
// Gloock: titles. Hanken Grotesk: text. Alexandria: Arabic text.
// Thmanyah Serif Display (Arabic titles) is not on Google Fonts and the font
// file is not in the repo yet. Until it is added to app/fonts (and loaded with
// next/font/local), Noto Naskh Arabic stands in for it.
export const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
});
export const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
export const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  preload: false,
});
export const arabicTitle = Noto_Naskh_Arabic({
  variable: "--font-arabic-title",
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  preload: false,
});

export const fontVariables = `${gloock.variable} ${hanken.variable} ${alexandria.variable} ${arabicTitle.variable}`;
