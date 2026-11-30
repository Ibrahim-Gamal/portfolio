// Case study content. Each case study uses the same layout
// (components/case-study/CaseStudyLayout.tsx) with its own accent colour and
// copy. Only real facts here: text comes from the Figma case study pages.
//
// Remontada: Figma page "Case study · Remontada" (desktop 94:23, mobile 104:607).

export type CaseImage = {
  src: string;
  width: number; // intrinsic size of the file (2x the desktop layer)
  height: number;
  alt: string;
};

export type CaseStudy = {
  slug: string;
  accent: string; // per-project accent (tag dot, etc.)
  hero: {
    tag: string;
    title: string;
    intro: string;
    // Three phones: left, centre (bigger, in front on mobile), right
    phones: [CaseImage, CaseImage, CaseImage];
  };
  // Facts row under the hero: label + value
  meta: { label: string; value: string }[];
};

const R = "/images/work/remontada/";

export const caseStudies: CaseStudy[] = [
  {
    slug: "remontada",
    accent: "#3478f5",
    hero: {
      tag: "Remontada FC · Mobile app",
      title: "The comeback starts with the next generation.",
      intro:
        "Remontada tried to be a football app for everyone. I helped refocus it on young players, and redesigned it around one goal: helping them train, get seen and grow.",
      phones: [
        {
          src: R + "remontada-videos.webp",
          width: 520,
          height: 1156,
          alt: "Remontada video feed with Teams, Explore and Skills tabs",
        },
        {
          src: R + "remontada-young-player-homepage.webp",
          width: 600,
          height: 1334,
          alt: "Remontada home screen for a young player: upload a video, request an evaluation, join an academy",
        },
        {
          src: R + "remontada-young-player-profile-videos.webp",
          width: 520,
          height: 1156,
          alt: "A young player’s Remontada profile with followers, stats and videos",
        },
      ],
    },
    meta: [
      { label: "Role", value: "Product & UX/UI Designer" },
      { label: "Client", value: "Remontada FC, Saudi Arabia" },
      { label: "With", value: "Dubisign · 2025" },
      { label: "Platform", value: "iOS & Android · English & Arabic" },
      { label: "Status", value: "Shipped on iOS" },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
