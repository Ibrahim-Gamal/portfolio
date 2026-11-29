# Session notes

How the next session picks up. Newest session on top.

---

## 2026-11-29: Step 2, Nav and Hero

### Done
- Replaced the starter README with a short project README.
- Font decision: **keep Sacramento** for the signature for now (Delicate Journal skipped until Ibrahim decides).
- Built from Figma `Home — Desktop` (node 12:2, Hero frame 12:3):
  - `components/SiteHeader.tsx`: signature (links home), Work / About / Experience anchors, "Resume ↗" pill
    (opens the Drive link in a new tab) with the sleeping cat SVG sitting on it (64px, decorative).
    The header floats over the hero sky (absolute), so the sky runs behind it like in Figma.
  - `components/Hero.tsx`: afternoon sky gradient (sky-top → sky-mid at 60% → sky-bottom), 4 blurred clouds,
    photo with ring and shadow, tag, h1 with "nights." in brand blue, subline, two pills.
  - `components/ui/Pill.tsx`: shared pill (primary / secondary, optional external ↗ with a screen-reader hint).
  - `lib/links.ts`: all external links in one place.
  - Assets downloaded from Figma into `public/images/hero/` (photo.png, cloud-1..4.svg, cat-sleeping.svg).
- `globals.css`: one site-wide `:focus-visible` outline (brand blue), smooth scroll for anchors (off with reduced motion).
- Bricolage loads its optical-size axis so big headlines match Figma's letter shapes and width.
- Checked at 1440px against Figma: headline on 2 lines, hero 876px tall (Figma 878px), cat sits on the pill.
  Checked mobile at 375px, keyboard focus, one h1, lint and types pass.

### Mobile decisions (not in Figma, please review)
- Below 768px the nav shows only the signature and the Resume pill (Work / About / Experience are hidden;
  they're only in-page jumps). (Cat no longer shrinks: see review changes below.)
- The tag breaks into two lines at the "·" on small screens.
- Headline scales down smoothly (44px min, 84px max).

### Not done yet (later steps)
- Sky following Cairo time of day (morning / afternoon / sunset / night). Hero uses the afternoon palette for now.
- "nights." hover hint (optional).
- Cat companion behaviour (leaves the pill after the hero, peeks from bottom right). The pill cat is static for now.
- Hover states for nav links and pills are my own small choice (links turn brand blue, secondary pill gets a
  light sky fill, primary pill darkens). Figma has no hover state for these.

### Review changes (same session)
- Figma spacer under the nav (node 12:16) reduced 96 → 48px: hero content now starts at 134px (desktop),
  108px on mobile. Hero is now ~830px tall, matching Figma.
- White (secondary) pills now darken to `line` (#DCE6F3) on hover instead of the light sky blue.
- Cat on the Resume pill wakes up (Figma node 19:51, `public/images/hero/cat-awake.svg`) when hovering the pill
  or the cat itself, and on keyboard focus. 200ms crossfade, instant with reduced motion. The cat now receives
  hover (it overlaps the pill's top edge by ~3px; clicking the cat does nothing).
- Signature looked thinner than Figma (same font, size and width; browsers just draw it lighter). Added a
  same-colour `-webkit-text-stroke` of 0.015em (0.6px at 40px). Remove it when Delicate Journal arrives.
- Cat placement on small screens: the cat was shrunk to 48px on mobile while the pill stayed full size, so it
  looked off. Now the pill cat is 64px at the Figma offsets on every width, and the header sits 28px from the
  top everywhere (at 20px the cat's ears were cut off). Mobile hero top padding 108 → 120px to keep space
  under the header. Checked at 320, 375, 768, 1440px: identical cat placement, no sideways scroll.
  (The "smaller on mobile" rule in CLAUDE.md still applies to the peeking companion cat, built later.)
- Re-pulled the cat images after Ibrahim updated them in Figma. Hero cat is now node **48:12** (26:2189 was
  deleted). Both exported SVGs (48:12 sleeping, 19:51 awake) came back byte-identical to what we had; only the
  position changed (24px into the pill, top -33.4px), now applied. Open question: which node holds the
  updated artwork? (Companion sheet sleeping cat 19:34 only differs by a small white dot.)
- Icons: CLAUDE.md now has an Icons section (all icons from `lucide-react`, no typed arrow characters).
  Installed `lucide-react`. `Pill` now uses `ArrowUpRight` (16px, `strokeWidth={1.5}` + `absoluteStrokeWidth`,
  so it renders at exactly 1.5px), 6px gap as in Figma (node 49:12 in the Resume pill). Any future ↗ must
  use the same component, including "Know more" links (~30px) and project cards.

### Next
- Ibrahim reviews Nav + Hero, then **Logos marquee** (Figma node 13:2). Needs the real logo files.

### Open questions
- Logos for the marquee: Figma only has text placeholders (Nagwa, Orange Digital Center, Coduture, Senior Code,
  FoxForces, Graviton Ventures, Sequel Solutions, Dubisign). Real SVG logos needed.

---

## 2026-11-29: Step 1, project setup

### Done
- Installed Node.js 26.13.1 (LTS) and Git 2.56.1 on this computer with `winget`.
- Scaffolded Next.js 16.4.6 (App Router, Turbopack) + TypeScript + Tailwind CSS 4.3 with `create-next-app`.
  - Tailwind is wired through the `@tailwindcss/turbopack` loader in `next.config.ts`
    (no `postcss.config` file in this version).
  - The starter enabled `cacheComponents` and `partialPrefetching` in `next.config.ts`; left as is.
- `app/globals.css`: all tokens from CLAUDE.md.
  - Colours, radii in `@theme` → utilities like `bg-brand`, `text-ink`, `border-line`, `rounded-card`, `rounded-pill`, `rounded-frame`.
  - Sky and night palettes as raw `--sky-*` / `--night-*` variables (for gradients), also mapped to
    `bg-sky-top`, `bg-night-1`, etc.
  - Fonts mapped to `font-display` (Bricolage Grotesque), `font-sans` (Geist, default body),
    `font-mono` (Geist Mono), `font-signature` (Sacramento placeholder).
  - Removed the starter's dark-mode colours: the site has its own sky/night logic instead.
- `app/layout.tsx`: loads the four fonts with `next/font/google`, sets the page title and description.
- `app/page.tsx`: Home section shells in order (Nav, Hero with the only `h1`, Logos marquee, Selected work,
  About, Experience, Know more about me, Contact/footer). No styling yet.
- Removed the starter's sample SVGs from `public/`.
- `.claude/launch.json`: "dev" config so Claude can start the dev server in the browser pane.
- Checks: `npm run lint` passes, `npx tsc --noEmit` passes, dev server renders all shells at http://localhost:3000.

### Next
- Ibrahim reviews Step 1.
- Then build section by section, starting with **Nav** (signature, links, Resume pill with the sleeping cat),
  comparing against Figma `Home — Desktop` (node 12:2).

### Open questions
- (Answered in Step 2: keep Sacramento for now; README replaced.)

### Setup on another computer
1. Install Node.js LTS and Git (`winget install --id OpenJS.NodeJS.LTS -e`, `winget install --id Git.Git -e`).
2. Clone or copy the repo, then run `npm install` in the project folder.
3. `npm run dev` and open http://localhost:3000.
- Note: `LayoutProps` type errors before the first `npm run dev` are normal; Next generates those types when it runs.
