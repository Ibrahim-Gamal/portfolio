// Case study content. Each case study uses the same layout
// (components/case-study/CaseStudyLayout.tsx) with its own accent colour and
// copy. Only real facts here: text comes from the Figma case study pages.
//
// Remontada: Figma page "Case study · Remontada" (desktop 94:23, mobile 104:607).
// Nagwa Design System has its own file (different sections): lib/nagwa-design-system.ts.

import {
  nagwaDesignSystem,
  type SystemCaseStudy,
} from "@/lib/nagwa-design-system";

export type CaseImage = {
  src: string;
  width: number; // intrinsic size of the file (2x the desktop layer)
  height: number;
  alt: string;
};

// The visual on the right of a decision card
export type DecisionVisual =
  | {
      kind: "roles";
      core: { label: string; title: string; chips: string[] };
      roles: { label: string; title: string; text: string }[];
    }
  | { kind: "phone"; image: CaseImage }
  | { kind: "phones"; items: { label: string; image: CaseImage }[] };

export type ReflectionColumn = {
  statement: string;
  items: { title: string; body: string }[];
};

export type CaseStudy = {
  layout: "product"; // the product layout (CaseStudyLayout.tsx)
  slug: string;
  accent: string; // per-project accent (tag dot, numbers, core card)
  tint: string; // light accent background (every other decision card)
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
  decisions: {
    statement: string;
    items: { title: string; body: string; visual: DecisionVisual }[];
  };
  process: {
    statement: string;
    phases: { title: string; body: string }[];
    // Screenshots of the original working documents
    slides: CaseImage[];
    slidesNote: string;
  };
  visual: {
    statement: string;
    intro: string;
    // lightText: white text on the swatch (otherwise ink)
    swatches: { name: string; hex: string; lightText: boolean }[];
    typefaces: {
      name: string;
      note: string;
      sample: string;
      // Which loaded font draws the sample (see CaseStudyVisual.tsx)
      sampleFont: "lexend" | "display";
      dark?: string; // background colour for a dark card
    }[];
  };
  screens: {
    statement: string;
    items: {
      title: string;
      caption: string;
      shortCaption?: string; // shorter text for the narrow mobile columns
      image: CaseImage;
    }[];
  };
  // Decorative wall of screens: image paths, one list per column
  wall: { statement: string; columns: string[][] };
  reflection: { hard: ReflectionColumn; differently: ReflectionColumn };
  landed: string; // the outcome, in one statement
  // The card at the end of the page (slug from lib/projects.ts)
  next: { slug: string; client: string };
};

const R = "/images/work/remontada/";

// A Key screens phone (all exported at the same size)
const screen = (name: string, alt: string): CaseImage => ({
  src: `${R}remontada-${name}.webp`,
  width: 560,
  height: 1245,
  alt,
});

export const caseStudies: CaseStudy[] = [
  {
    layout: "product",
    slug: "remontada",
    accent: "#3478f5",
    tint: "#eaf1fe",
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
    decisions: {
      statement: "Five decisions that refocused the app.",
      items: [
        {
          title: "Serve one audience first: young players.",
          body: "Instead of serving everyone a little, the app is built around young players and their growth. Coaches, academies and clubs stay, but only in ways that help players move forward.",
          visual: {
            kind: "roles",
            core: {
              label: "Core audience",
              title: "Young player",
              chips: [
                "Skill videos",
                "Courses from coaches",
                "Join academies",
                "Evaluations",
                "Progress insights",
              ],
            },
            roles: [
              { label: "Supporting role", title: "Coach", text: "Evaluates players, runs courses" },
              { label: "Supporting role", title: "Academy", text: "Manages players, evaluations" },
              { label: "Supporting role", title: "Club", text: "Highlights, competitions" },
              { label: "Supporting role", title: "Fan", text: "Follows and shares talent" },
            ],
          },
        },
        {
          title: "A home screen built around the player’s next step.",
          body: "Upload a video, request an evaluation, join an academy: the actions that move a young player forward sit one thumb away.",
          visual: {
            kind: "phone",
            image: {
              src: R + "remontada-young-player-homepage-2.webp",
              width: 520,
              height: 1156,
              alt: "Remontada home screen with Upload video, Request evaluation and Join academy at the top",
            },
          },
        },
        {
          title: "A vertical video feed made for football clips.",
          body: "Teams, Explore and Skills tabs, so talent gets discovered instead of buried in a general feed.",
          visual: {
            kind: "phone",
            // Same image as the Figma layer "remontada-videos-2" (identical file)
            image: {
              src: R + "remontada-videos.webp",
              width: 520,
              height: 1156,
              alt: "Remontada full-screen video feed with Teams, Explore and Skills tabs",
            },
          },
        },
        {
          title: "One profile structure for every role.",
          body: "Player, coach and club profiles share the same layout, but each leads with what matters for that role: stats for players, ratings for coaches, competitions for clubs.",
          visual: {
            kind: "phones",
            items: [
              {
                label: "Player",
                image: {
                  src: R + "remontada-young-player-profile-videos-2.webp",
                  width: 272,
                  height: 605,
                  alt: "Player profile with followers, stats and videos",
                },
              },
              {
                label: "Coach",
                image: {
                  src: R + "remontada-coach-profile.webp",
                  width: 272,
                  height: 605,
                  alt: "Coach profile with ratings",
                },
              },
              {
                label: "Club",
                image: {
                  src: R + "remontada-club.webp",
                  width: 272,
                  height: 605,
                  alt: "Club profile with competitions",
                },
              },
            ],
          },
        },
        {
          title: "A Pro tier that helps players get seen.",
          body: "The client wanted a premium tier for every role. I designed it so paying helps a player get seen, with a verified badge and evaluation requests, not just get ahead.",
          visual: {
            kind: "phone",
            image: {
              src: R + "remontada-upgrade-to-pro.webp",
              width: 520,
              height: 1156,
              alt: "Remontada Upgrade to Pro screen listing the Pro benefits",
            },
          },
        },
      ],
    },
    process: {
      statement: "Four phases, from understanding the app to rebuilding it.",
      phases: [
        {
          title: "Understand the current state",
          body: "Audited every screen, flow and feature. Mapped each user type’s goals and pain points. Gathered insights from stakeholders.",
        },
        {
          title: "Define the core direction",
          body: "Chose the primary audience, young players, and what the app helps them achieve: training, exposure and development.",
        },
        {
          title: "Prioritize features",
          body: "Matched features to each user type and ranked them by value and effort.",
        },
        {
          title: "Rebuild the experience",
          body: "Redesigned the flows and the UI around each main user type.",
        },
      ],
      slides: [
        "Strategy slide: the problem statement",
        "Strategy slide: understanding the current state and defining the core direction",
        "Strategy slide: prioritizing features and rebuilding the app experience",
        "Strategy slide: recommended features for young players",
      ].map((alt, i) => ({
        src: `${R}remontada-strategy-slide-${i + 1}.webp`,
        width: 536,
        height: 311,
        alt,
      })),
      slidesNote: "From the original working documents, 2025.",
    },
    visual: {
      statement: "A light UI that lets players’ videos do the talking.",
      intro:
        "One confident blue, a night-match navy for depth, and a lime for big moments. Bilingual from the first screen, in English and Arabic.",
      swatches: [
        { name: "Primary blue", hex: "#3478F5", lightText: true },
        { name: "Night match", hex: "#070D1F", lightText: true },
        { name: "Pitch lime", hex: "#D4FF3A", lightText: false },
        { name: "Paper", hex: "#F3F5F9", lightText: false },
        { name: "Ink", hex: "#333333", lightText: true },
      ],
      typefaces: [
        {
          name: "Lexend",
          note: "App typeface · Light, Regular, Medium, SemiBold. Built for readability on small screens.",
          sample: "Aa",
          sampleFont: "lexend",
        },
        {
          name: "Proxima Nova",
          note: "Display · SemiBold. For scoreboards and big moments.",
          sample: "90+4",
          // As in Figma: Proxima Nova is a paid font, so the site's
          // display font draws this sample
          sampleFont: "display",
          dark: "#070d1f",
        },
      ],
    },
    screens: {
      statement: "Six moments from one young player’s journey.",
      items: [
        {
          title: "Onboarding",
          caption: "Language first, then log in with email, mobile or social.",
          shortCaption: "Language first, then log in.",
          image: screen("language", "Language choice between English and Arabic"),
        },
        {
          title: "Home",
          caption: "The player’s next steps first.",
          image: screen(
            "young-player-homepage-3",
            "Home screen with upload, evaluation and academy actions, verified coaches and courses",
          ),
        },
        {
          title: "Feed & create",
          caption: "Full-screen clips with Teams, Explore and Skills.",
          shortCaption: "Clips with Teams, Explore, Skills.",
          image: screen("videos-3", "Full-screen football video feed"),
        },
        {
          title: "Profiles",
          caption: "One structure; each role leads with what matters.",
          shortCaption: "Each role leads with what matters.",
          image: screen(
            "young-player-profile-videos-3",
            "Player profile with stats, Upgrade to Pro and videos",
          ),
        },
        {
          title: "Messages",
          caption: "Feedback from a coach is one message away.",
          shortCaption: "A coach is one message away.",
          image: screen("messages", "Chat in which a coach gives a player feedback on a video"),
        },
        {
          title: "Promote a video",
          caption: "Reach fans, coaches, academies or clubs by city.",
          shortCaption: "Reach the right audience by city.",
          image: screen(
            "promote-video",
            "Promote Video screen with target audience, city and duration",
          ),
        },
      ],
    },
    wall: {
      statement: "The whole app, at a glance.",
      // Eight columns of three, left to right, as in Figma
      columns: [
        ["young-player-homepage-4", "menu", "choose-skill"],
        ["coach-profile-3-dots", "young-player-profile-likes", "manage-video-comments-turned-on"],
        ["gallery", "edit-video", "notifications"],
        ["coach-profile-2", "upgrade-to-pro-2", "language-2"],
        ["messages-2", "choose-video-type", "video-trimmer"],
        ["young-player-profile-videos-4", "videos-4", "change-language"],
        ["promote-video-2", "messages-list", "comments"],
        ["search", "log-in-mobile", "club-2"],
      ].map((column) => column.map((name) => `${R}remontada-${name}.webp`)),
    },
    landed:
      "Shipped on iOS in 2025: a focused, bilingual app with 61 screens built around one young player’s journey.",
    next: { slug: "nagwa-design-system", client: "Nagwa" },
    reflection: {
      hard: {
        statement: "Three things made this project hard.",
        items: [
          {
            title: "Narrowing the audience",
            body: "Choosing one core user meant other roles would get less attention at first. The case had to be made through the problem statement and the plan, not opinion.",
          },
          {
            title: "One profile for many roles",
            body: "Players, coaches and clubs need very different things. The challenge was one structure that still feels made for each of them.",
          },
          {
            title: "Six feature lists, one clear app",
            body: "Fans, players, coaches, academies, clubs and journalists each had their own list. Each feature had to earn its place by helping young players grow.",
          },
        ],
      },
      differently: {
        statement: "Two things I’d change next time.",
        items: [
          {
            title: "Test with real young players before handoff",
            body: "Even five short sessions would have shown whether the home screen’s next steps were the right ones.",
          },
          {
            title: "Agree on success measures up front",
            body: "Such as videos uploaded or evaluations requested, so the impact could be measured after launch.",
          },
        ],
      },
    },
  },
];

// Every case study page: the product layout (Remontada) or the system
// layout (Nagwa Design System, content in lib/nagwa-design-system.ts).
export type CaseStudyEntry = CaseStudy | SystemCaseStudy;

const entries: CaseStudyEntry[] = [...caseStudies, nagwaDesignSystem];

export function getCaseStudy(slug: string) {
  return entries.find((study) => study.slug === slug);
}
