import { Alexandria, Gloock, Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";

// Fonts for the NovaStax case study only. Loaded here (and imported only by
// the NovaStax layout) so no other page downloads them.
//
// Gloock: titles. Hanken Grotesk: text. Alexandria: Arabic text.
// Thmanyah Serif Display (Arabic titles) is not on Google Fonts, so it is
// loaded from the files in app/fonts with next/font/local.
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
export const arabicTitle = localFont({
  variable: "--font-arabic-title",
  src: [
    { path: "../../../app/fonts/thmanyahserifdisplay-Regular.woff2", weight: "400" },
    { path: "../../../app/fonts/thmanyahserifdisplay-Medium.woff2", weight: "500" },
    { path: "../../../app/fonts/thmanyahserifdisplay-Bold.woff2", weight: "700" },
  ],
  preload: false,
});

export const fontVariables = `${gloock.variable} ${hanken.variable} ${alexandria.variable} ${arabicTitle.variable}`;
