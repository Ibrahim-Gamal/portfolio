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

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === "production"
      ? "https://ibrahim-gamal.vercel.app"
      : "http://localhost:3000");

export const metadata: Metadata = {
  // Needed so og:image URLs become absolute https URLs. Order: an explicit
  // NEXT_PUBLIC_SITE_URL, then the Vercel production host (no scheme, so we
  // add https://), then the known production URL, and localhost in dev.
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "Ibrahim Gamal",
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.png"] },
  title: "Ibrahim Gamal — Senior UI/UX Designer",
  description:
    "Portfolio of Ibrahim Gamal, Senior UI/UX Designer and Design Engineer at Nagwa.",
};

// Refreshing starts at the top of the page. By default the browser jumps back
// to where you were; on a reload only, this turns that off and drops any
// "#section" from the address (which would jump there too). Back/forward and
// normal links keep their usual behaviour, so "back" still returns you to
// your place. It is an inline script so it runs before the browser scrolls;
// "auto" is put back once the page has loaded.
const startAtTopOnReload = `(function () {
  var nav = performance.getEntriesByType("navigation")[0];
  if (!nav || nav.type !== "reload") return;
  history.scrollRestoration = "manual";
  var hadHash = !!location.hash;
  if (hadHash) {
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  addEventListener("load", function () {
    setTimeout(function () {
      // The browser may already have picked up the "#section" to jump to
      if (hadHash) scrollTo({ top: 0, behavior: "instant" });
      history.scrollRestoration = "auto";
    }, 0);
  });
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${sacramento.variable} antialiased`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: startAtTopOnReload }} />
        {children}
      </body>
    </html>
  );
}
