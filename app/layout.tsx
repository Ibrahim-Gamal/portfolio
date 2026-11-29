import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Sacramento,
} from "next/font/google";
import "./globals.css";

// Each font exposes a CSS variable. globals.css maps these to Tailwind
// classes: font-display, font-sans, font-mono, font-signature.

// Headings
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  // Optical size axis: the browser picks the right "opsz" for each text size
  // automatically (big headlines get tighter shapes), which matches Figma.
  axes: ["opsz"],
});

// Body text
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// Small labels and meta
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Placeholder for the signature. Swap for Delicate Journal via
// next/font/local once the font file is added.
const sacramento = Sacramento({
  variable: "--font-sacramento",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ibrahim Gamal — Senior UI/UX Designer",
  description:
    "Portfolio of Ibrahim Gamal, Senior UI/UX Designer and Design Engineer at Nagwa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${sacramento.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
