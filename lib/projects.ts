// The case studies. Used by the project cards on Home and by the
// /work/[slug] pages. Text comes from Figma (Project cover instances
// 33:2239 and 33:2253); only real facts here.

export type Project = {
  slug: string;
  name: string; // short name, used on the case study page
  title: string; // card title
  meta: string; // "Category · Year"
  // The /work page (Figma 319:53): meta line with the client, one sentence,
  // and the tag pills.
  listMeta: string;
  description: string;
  tags: string[];
  coverBg: string; // card background (per-project token)
  // "browser-phone": the browser plus a phone overlapping its bottom right
  // corner (Figma "Project cover", Device = "Browser + Phone", 235:22)
  device: "browser" | "phone" | "browser-phone";
  screen: Screen;
  phoneScreen?: Screen; // the phone's screen, for "browser-phone"
  // No case study page yet: the card is not a link (no hover arrow, default
  // cursor) and the /work/[slug] page is not built.
  soon?: boolean;
};

type Screen = { src: string; width: number; height: number; alt: string };

export const projects: Project[] = [
  {
    slug: "nagwa-design-system",
    name: "Nagwa Design System",
    title: "One source of truth for design and code",
    meta: "Design system · 2026",
    listMeta: "Nagwa · Design system · 2026",
    description:
      "Rebuilt Nagwa's design system from Sketch to Figma and into code, for every product, in Arabic and English.",
    tags: ["Design system", "Web", "App", "Code"],
    coverBg: "#fce6f0",
    device: "browser-phone",
    screen: {
      src: "/images/work/nagwa-screen.png",
      width: 976,
      height: 692,
      alt: "Screenshot of the Nagwa Classes website",
    },
    phoneScreen: {
      src: "/images/work/nagwa/nagwa-app-home.webp",
      width: 600,
      height: 1300,
      alt: "Home screen of the Nagwa Classes mobile app",
    },
  },
  {
    // TODO: link /work/novastax once that case study page exists (remove
    // `soon`, add its case study in lib/case-studies.ts).
    slug: "novastax",
    name: "NovaStax",
    title: "From explaining the book to explaining anything you snap",
    meta: "Website & app · 2026",
    listMeta: "NovaStax · Website & app · 2026",
    description:
      "Sole designer of an AI study companion, from brand and design system to app, iPad and website.",
    tags: ["Brand", "Product", "iOS · Android · Web", "Arabic & English"],
    coverBg: "#f5f2eb",
    device: "browser-phone",
    soon: true,
    screen: {
      src: "/images/work/novastax-screen.webp",
      width: 1024,
      height: 726,
      alt: "The NovaStax website: “Your textbooks now talk back!”",
    },
    phoneScreen: {
      src: "/images/work/novastax-phone.webp",
      width: 600,
      height: 1298,
      alt: "The NovaStax app camera, pointed at a maths textbook page",
    },
  },
  {
    slug: "remontada",
    name: "Remontada",
    title: "The comeback starts with the next generation",
    meta: "Mobile app · 2025",
    listMeta: "Remontada FC · Mobile app · 2025",
    description:
      "A football academy app connecting young players with verified coaches, evaluations and courses.",
    tags: ["Mobile app", "Product", "UX research"],
    coverBg: "#e3edfd",
    device: "phone",
    screen: {
      src: "/images/work/remontada-screen.png",
      width: 360,
      height: 800,
      alt: "Home screen of the Remontada mobile app",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
