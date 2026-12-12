// Nagwa Design System case study content. Same idea as the Remontada entry in
// lib/case-studies.ts, but this page has its own set of sections (a system
// case study: principles, chapters, tokens, components), so it has its own
// type, `SystemCaseStudy`, and its own layout
// (components/case-study/system/SystemCaseStudyLayout.tsx).
//
// Only real facts here: text comes from the Figma page
// "Case study · Nagwa Design System" (desktop 114:23, mobile 196:14475).

import type { CaseImage } from "@/lib/case-studies";

const N = "/images/work/nagwa/";

// One colour scale of the Nagwa palette (shown as content in the Colour
// section): label, which step is the primary, and the nine hex values.
export type PaletteScale = {
  name: string;
  primary?: number; // the step that is marked "primary"
  hexes: string[]; // steps 50, 100, 200 ... 800
};

export const PALETTE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800];

export type SystemCaseStudy = {
  layout: "system";
  slug: string;
  // Per-project tokens, set once on the page wrapper as CSS variables
  // (--cs-accent, --cs-pink, ...). Not part of the global site tokens.
  accent: string;
  tokens: Record<string, string>;
  hero: {
    client: string; // alt text of the logo
    tag: string;
    title: string;
    intro: string;
    browser: CaseImage;
    phone: CaseImage;
    mobileVisual: CaseImage;
  };
  statement: string;
  next: { slug: string; client: string };
  meta: { label: string; value: string }[];
  context: string;
  problem: { statement: string; intro: string; points: string[] };
  principles: {
    statement: string;
    items: { title: string; body: string; products?: string[] }[];
    practice: {
      label: string;
      title: string;
      body: string;
      phones: { product: string; dot: string; image: CaseImage }[];
    };
  };
  colour: {
    statement: string;
    intro: string;
    scales: PaletteScale[];
    tokens: { name: string; hex: string; use: string }[];
  };
  typography: {
    statement: string;
    intro: string;
    scale: {
      name: string;
      size: string; // "48 / 65"
      sample: string;
      weight: "semibold" | "regular";
      px: number;
      mobilePx: number; // size on phones
    }[];
    arabic: { name: string; font: string; sample: string; mobilePx: number };
  };
};

const phone = (
  src: string,
  alt: string,
  size: [number, number] = [600, 1300],
): CaseImage => ({
  src: N + src,
  width: size[0],
  height: size[1],
  alt,
});

export const nagwaDesignSystem: SystemCaseStudy = {
  layout: "system",
  slug: "nagwa-design-system",
  accent: "#e51d74",
  tokens: {
    "--cs-pink": "#e51d74", // Nagwa Classes primary (Pink-500)
    "--cs-blue": "#026bb0", // Nagwa Tutors primary (Blue-600)
    "--cs-green": "#78b517", // Nagwa Reports primary (Green-600)
    "--cs-divider": "#ccd1db", // thin divider next to the logo in the hero
    "--cs-meta-bg": "#f6f8fb", // mobile background of the Meta row
  },
  hero: {
    client: "Nagwa",
    tag: "Nagwa · Design system",
    title: "One source of truth for design and code.",
    intro:
      "Nagwa’s products had grown screen by screen in Sketch for years. I built one design system in Figma, rebuilt our products on it, then brought it into the code, so design and production finally speak the same language.",
    browser: {
      src: N + "nagwa-website-browser.webp",
      width: 1760,
      height: 1240,
      alt: "The Nagwa Classes website: a pink hero, then a list of primary school years",
    },
    phone: {
      src: N + "nagwa-hero-app-home.webp",
      width: 1125,
      height: 2436,
      alt: "Nagwa Classes app home screen with upcoming sessions and a class list",
    },
    mobileVisual: {
      src: N + "m-hero-visual.webp",
      width: 700,
      height: 350,
      alt: "The Nagwa Classes website in a browser window and the Nagwa app on a phone",
    },
  },
  next: { slug: "remontada", client: "Remontada FC" },
  statement:
    "Nagwa System is one design system behind all our products. It gives designers and developers the same colours, the same components and the same names, from the first frame to production.",
  meta: [
    { label: "Role", value: "Senior UI/UX Designer · Design Engineer" },
    { label: "Company", value: "Nagwa" },
    { label: "Year", value: "2026" },
    { label: "Scope", value: "Figma system, all products, code" },
    { label: "Status", value: "In production" },
  ],
  context:
    "Nagwa has built learning products for students and teachers since 2015: websites, mobile and iPad apps, dashboards and tools for tutors. Over the years, many hands designed and built them, feature by feature.",
  problem: {
    statement: "Every new feature drifted a little further.",
    intro:
      "Nagwa’s products were designed in Sketch, feature by feature, with no shared system behind them. Each team solved the same problems again, and the code followed.",
    points: [
      "The same button, colour or spacing was drawn differently from one feature to the next.",
      "UI bugs kept coming back after each release.",
      "Developers rebuilt pieces that already existed somewhere else.",
    ],
  },
  principles: {
    statement: "Three rules the whole system follows.",
    items: [
      {
        title: "No hardcoded values.",
        body: "Every colour, size, space and radius comes from a variable in Figma and a token in code. If it isn’t in the system, it doesn’t ship.",
      },
      {
        title: "One shared component, every surface.",
        body: "A card, a message or a top bar is built once and adapts to web, mobile, iPad and dashboards through variants and modes.",
      },
      {
        title: "One colour per product.",
        body: "The same system wears a different primary colour for each product, so people always know where they are.",
        products: ["Classes", "Tutors", "Reports"],
      },
    ],
    practice: {
      label: "Principle 03 in practice",
      title: "Same components, a different primary.",
      body: "The student app and the tutor app share the top bar, session card, class list and navbar. Only the primary colour changes: pink for Nagwa Classes, blue for Nagwa Tutors.",
      phones: [
        {
          product: "Nagwa Classes",
          dot: "pink",
          image: phone(
            "nagwa-app-home.webp",
            "Nagwa Classes home screen with a pink top bar and upcoming sessions",
            [1125, 2436],
          ),
        },
        {
          product: "Nagwa Tutors",
          dot: "blue",
          image: phone(
            "nagwa-tutors-home.webp",
            "Nagwa Tutors home screen: the same layout with a blue top bar",
          ),
        },
      ],
    },
  },
  colour: {
    statement: "A palette built for three products.",
    intro:
      "Five primary scales of nine steps each, plus red for errors and soft dimmed tones for backgrounds. Each product leads with its own primary: pink for Classes, blue for Tutors, green for Reports.",
    scales: [
      {
        name: "Pink · Classes",
        primary: 500,
        hexes: ["#fff5f9", "#ffe8f2", "#ffb6d6", "#ff84ba", "#fc519c", "#e51d74", "#b20651", "#7f0037", "#4c0021"],
      },
      {
        name: "Blue · Tutors",
        primary: 600,
        hexes: ["#f0f9ff", "#e9f6ff", "#b7e2ff", "#85ceff", "#53bbff", "#1d95e3", "#026bb0", "#004b7d", "#002d4a"],
      },
      {
        name: "Green · Reports",
        primary: 600,
        hexes: ["#fefffd", "#f7ffeb", "#e6ffbf", "#d5ff93", "#c4ff66", "#a3e835", "#78b517", "#518203", "#314f00"],
      },
      {
        name: "Yellow",
        primary: 500,
        hexes: ["#fffcf4", "#fff7e5", "#ffe5ac", "#ffd473", "#ffc239", "#f5aa00", "#c28700", "#8f6300", "#5c4000"],
      },
      {
        name: "Grey",
        hexes: ["#fbfbfb", "#f3f3f3", "#e6e6e6", "#cccccc", "#b3b3b3", "#999999", "#808080", "#666666", "#4d4d4d"],
      },
      {
        name: "Red · Errors",
        primary: 400,
        hexes: ["#fff4f4", "#ffebea", "#ff938d", "#ff675e", "#ff3b30", "#dd281e", "#bb180f", "#990c04", "#770600"],
      },
    ],
    tokens: [
      { name: "Pink-500-Primary", hex: "#E51D74", use: "Nagwa Classes, primary actions" },
      { name: "Blue-600-Primary", hex: "#026BB0", use: "Nagwa Tutors, links and focus" },
      { name: "Green-600-Primary", hex: "#78B517", use: "Reports and success states" },
      { name: "Red-400-Primary", hex: "#FF3B30", use: "Errors and destructive actions" },
      { name: "Dimmed-blue", hex: "#F0F6FB", use: "Soft backgrounds and cards" },
      { name: "Dimmed-pink", hex: "#F7BBD5", use: "Soft backgrounds in Classes" },
    ],
  },
  typography: {
    statement: "Noto Sans and Droid Arabic Naskh, on one scale.",
    intro:
      "Display for heroes and banners, Heading for sections and cards, and Text for everything people read. Noto Sans sets English, and Droid Arabic Naskh sets Arabic on the same scale.",
    scale: [
      { name: "Display L", size: "48 / 65", sample: "Learn with Nagwa", weight: "semibold", px: 48, mobilePx: 24 },
      { name: "Display M", size: "40 / 54", sample: "Learn with Nagwa", weight: "semibold", px: 40, mobilePx: 24 },
      { name: "Display S", size: "32 / 44", sample: "Learn with Nagwa", weight: "semibold", px: 32, mobilePx: 24 },
      { name: "Heading XL", size: "28 / 38", sample: "Upcoming sessions", weight: "semibold", px: 28, mobilePx: 23 },
      { name: "Heading L", size: "24 / 33", sample: "Upcoming sessions", weight: "semibold", px: 24, mobilePx: 20 },
      { name: "Heading M", size: "20 / 27", sample: "Upcoming sessions", weight: "semibold", px: 20, mobilePx: 20 },
      { name: "Heading S", size: "18 / 24", sample: "Upcoming sessions", weight: "semibold", px: 18, mobilePx: 18 },
      { name: "Text Base", size: "16 / 22", sample: "First Year of Secondary School • Second Term", weight: "regular", px: 16, mobilePx: 16 },
      { name: "Text M", size: "14 / 20", sample: "First Year of Secondary School • Second Term", weight: "regular", px: 14, mobilePx: 14 },
      { name: "Text S", size: "12 / 16", sample: "First Year of Secondary School • Second Term", weight: "regular", px: 12, mobilePx: 12 },
      { name: "Text XS", size: "10 / 14", sample: "First Year of Secondary School • Second Term", weight: "regular", px: 10, mobilePx: 10 },
    ],
    arabic: {
      name: "Arabic",
      font: "Droid Arabic Naskh",
      sample: "تعلّم مع نجوى، في أي وقت",
      mobilePx: 26,
    },
  },
};
