// The case studies. Used by the project cards on Home and by the
// /work/[slug] pages. Text comes from Figma (Project cover instances
// 33:2239 and 33:2253); only real facts here.

export type Project = {
  slug: string;
  name: string; // short name, used on the case study page
  title: string; // card title
  meta: string; // "Category · Year"
  coverBg: string; // card background (per-project token)
  device: "browser" | "phone";
  screen: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    slug: "nagwa-design-system",
    name: "Nagwa Design System",
    title: "One source of truth for design and code",
    meta: "Design system · 2025",
    coverBg: "#fce6f0",
    device: "browser",
    screen: {
      src: "/images/work/nagwa-screen.png",
      width: 1305,
      height: 4096,
      alt: "Screenshot of the Nagwa Classes website",
    },
  },
  {
    slug: "remontada",
    name: "Remontada",
    title: "The comeback starts with the next generation",
    meta: "Mobile app · 2023",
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
