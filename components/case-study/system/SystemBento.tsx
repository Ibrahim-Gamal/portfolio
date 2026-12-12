import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

// Components bento (Figma 132:22 desktop, 197:982 mobile): tiles that each
// show one component family, then "+ 90 more". The stages are images
// exported from Figma (live components there); titles, counts and
// descriptions are real text. Desktop: 730 + 374, 730 + 374, then three equal
// tiles. Mobile: one column.
// Per-project values (not site tokens): tile radius 28 (same as the site's
// card radius), the 25px tile padding, 11px / 12px chip text.
// Motion: one Reveal per tile.

const N = "/images/work/nagwa/";

type Img = { src: string; w: number; h: number; alt: string };

function Tile({
  title,
  count,
  text,
  className = "",
  delay = 0,
  children,
}: {
  title: string;
  count: string;
  text: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className={`flex flex-col gap-4 rounded-[28px] border border-line bg-bg p-6 md:p-[25px] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg leading-snug font-medium text-ink">{title}</h3>
        <span className="rounded-full border border-line px-[11px] py-[5px] font-mono text-xs leading-[normal] whitespace-nowrap text-muted">
          {count}
        </span>
      </div>
      <p className="text-[15px] leading-[1.4] text-muted">{text}</p>
      {children}
    </Reveal>
  );
}

function Stage({ img, mobile }: { img: Img; mobile?: Img }) {
  return (
    <>
      {mobile ? (
        <Image
          src={N + mobile.src}
          width={mobile.w}
          height={mobile.h}
          sizes="311px"
          alt={mobile.alt}
          className="h-auto w-full md:hidden"
        />
      ) : null}
      <Image
        src={N + img.src}
        width={img.w}
        height={img.h}
        sizes="(min-width: 768px) 680px, 311px"
        alt={img.alt}
        className={`h-auto w-full ${mobile ? "hidden md:block" : ""}`}
      />
    </>
  );
}

const MORE = [
  "Avatar", "Input field", "Dropdown list", "Radio button", "Checkbox", "Footer",
  "Chat card", "Chat header", "Input bar", "Reply preview", "Session card",
  "Tutor card", "Slide thumbnail", "Answer tag", "Controls bar", "Pen tool",
  "Info card", "Reports sidebar", "CRM sidebar", "Dark mode toggle",
  "Status bar", "Keyboard", "Studio session card", "Download status",
];

export function SystemBento() {
  return (
    <section
      aria-labelledby="bento-title"
      className="px-5 pt-6 pb-16 md:px-10 md:pb-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4">
        <h2 id="bento-title" className="sr-only">
          Components
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[730fr_374fr]">
          <Tile
            title="Messages"
            count="100 variants"
            text="One message component for the app and the website: sender and recipient, text, voice, photos, PDFs, polls and replies, each with loading, retry and deleted states."
          >
            <Stage
              img={{ src: "bento-messages.webp", w: 1360, h: 840, alt: "A chat screen built from the message component: a conversation list on the left and a thread with text, photo, voice and deleted messages on the right" }}
              mobile={{ src: "m-messages-stage.webp", w: 622, h: 384, alt: "A chat screen built from the message component: a conversation list and a thread with text, photo, voice and deleted messages" }}
            />
          </Tile>
          <Tile
            title="Inputs"
            count="14 variants"
            text="Text, price, phone and dropdown fields, empty or filled, plus the dropdown list they open."
            delay={120}
          >
            <Stage img={{ src: "bento-inputs.webp", w: 648, h: 840, alt: "An input field, a dropdown field with a school year selected, and the open list with three school years" }} />
          </Tile>

          <Tile
            title="Top bar"
            count="13 variants"
            text="One header for web, phone and iPad. On the homepage it shows points and profile; on internal pages, the subject and navigation."
          >
            <Stage
              img={{ src: "bento-topbar.webp", w: 1360, h: 520, alt: "Two pink top bars: the homepage one with Nagwa Classes, points and profile, and an internal one with a back arrow, the subject Mathematics and an info button" }}
              mobile={{ src: "m-top-bar-stage.webp", w: 622, h: 238, alt: "Two pink top bars: the homepage one with points and profile, and an internal one with the subject Mathematics" }}
            />
          </Tile>
          <Tile
            title="Toasts"
            count="3 states"
            text="Success, warning and error from the top of the screen, gone after five seconds."
            delay={120}
          >
            <Stage img={{ src: "bento-toasts.webp", w: 648, h: 520, alt: "Three toast messages: Success, Warning and Error" }} />
          </Tile>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Tile
            title="Mobile navbar"
            count="12 variants"
            text="3, 4 and 5 tabs. The active tab takes the product colour."
          >
            <Stage img={{ src: "bento-navbar.webp", w: 624, h: 600, alt: "Three mobile navbars with 3, 4 and 5 tabs; the active tab is pink in two and blue in one" }} />
          </Tile>
          <Tile
            title="Subject icons"
            count="One per subject"
            text="Every subject has its own icon, used in class lists and cards."
            delay={120}
          >
            <Stage img={{ src: "bento-subjects.webp", w: 624, h: 600, alt: "Twelve round subject icons in different colours, and below them an English class row" }} />
          </Tile>
          <Tile
            title="Date picker"
            count="2 variants"
            text="A single date or a range, for reports, sessions and deadlines."
            delay={240}
          >
            <Stage img={{ src: "bento-datepicker.webp", w: 624, h: 600, alt: "A calendar for January 2025 with the 24th selected, and Clear and Today actions" }} />
          </Tile>
        </div>

        <Reveal className="relative flex flex-col gap-5 overflow-hidden rounded-[28px] border border-line bg-bg p-6 lg:flex-row md:items-center md:gap-10 md:px-8 md:py-7">
          <div className="flex shrink-0 flex-col gap-1.5 md:w-[260px]">
            <p className="font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink md:text-[44px] md:leading-[53px]">
              + 90 more
            </p>
            <p className="text-base leading-[1.45] text-muted">
              components in the library, from inputs to live-session tools.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {MORE.map((name) => (
              <li
                key={name}
                className="rounded-full border border-line bg-surface px-[13px] py-2 text-sm leading-[17px] text-ink"
              >
                {name}
              </li>
            ))}
          </ul>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[140px] bg-linear-to-r from-transparent to-bg md:block"
          />
        </Reveal>
      </div>
    </section>
  );
}
