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
  // Composed card artwork (Figma "Project thumbnail", 726 x 578 at 2x).
  // small: any card up to about 400px wide (Home, /work below 1024px, mobile).
  // large: only the 640px row on /work desktop (1024px and up).
  thumbnail: Thumbnail;
  // No case study page yet: the card is not a link (no hover arrow, default
  // cursor) and the /work/[slug] page is not built.
  soon?: boolean;
};

type Thumbnail = {
  small: string;
  large: string;
  width: number; // intrinsic size of both files
  height: number;
  alt: string;
};

const THUMB = { width: 1452, height: 1156 } as const;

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
    thumbnail: {
      small: "/images/work/thumbs/nagwa-design-system-small.webp",
      large: "/images/work/thumbs/nagwa-design-system-large.webp",
      ...THUMB,
      alt: "Nagwa: website and app preview",
    },
  },
  {
    // Case study: components/case-study/novastax/NovastaxLayout.tsx
    slug: "novastax",
    name: "NovaStax",
    title: "From explaining the book to explaining anything you snap",
    meta: "Website & app · 2026",
    listMeta: "NovaStax · Website & app · 2026",
    description:
      "Sole designer of an AI study companion, from brand and design system to app, iPad and website.",
    tags: ["Brand", "Product", "iOS · Android · Web", "Arabic & English"],
    thumbnail: {
      small: "/images/work/thumbs/novastax-small.webp",
      large: "/images/work/thumbs/novastax-large.webp",
      ...THUMB,
      alt: "NovaStax: website and app preview",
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
    thumbnail: {
      small: "/images/work/thumbs/remontada-small.webp",
      large: "/images/work/thumbs/remontada-large.webp",
      ...THUMB,
      alt: "Remontada: app preview",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
