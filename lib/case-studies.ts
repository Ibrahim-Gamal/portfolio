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
  context: string;
  problem: {
    statement: string;
    points: string[];
    before: CaseImage & { caption: string };
  };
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
    context:
      "Remontada is a football social app in Saudi Arabia. It started for fans and young players. Over time it added coaches, academies, clubs and even journalists, each with their own features.",
    problem: {
      statement: "The app was trying to do everything at once.",
      points: [
        "There was no clear vision for what the app was really for.",
        "Every user type saw the same interface, so no one got an experience made for them.",
        "The value was not strong for any one group.",
        "Growth and monetization had no clear direction.",
      ],
      before: {
        src: R + "remontada-before.webp",
        width: 2048,
        height: 862,
        alt: "The previous Remontada design: a row of old screens, with the old video feed on a phone in the middle",
        caption: "Before · the previous design",
      },
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
