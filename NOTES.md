# Session notes

How the next session picks up. Newest session on top.

---

## 2026-12-04: Nagwa Design System case study (`/work/nagwa-design-system`)

Figma page "Case study · Nagwa Design System": desktop 114:23 (1440), mobile 196:14475 (390).
Same pattern as Remontada, but this page has its own sections, so it has its own type and layout:
`lib/nagwa-design-system.ts` (content), `components/case-study/system/*` (one file per section),
`SystemCaseStudyLayout.tsx` (order of sections). `lib/case-studies.ts` looks the slug up in both lists and
`app/work/[slug]/page.tsx` picks the layout from `layout: "system"`. The Nagwa card on Home already links here.

### Done (all 26 sections, in Figma order)
Hero (drifting clouds) → Statement → Meta → Context → The problem → Principles → Chapter 1 (pink) → Colour →
Typography → Layout, spacing and radius → Icons → Chapter 2 (blue) → System map → Anatomy → Components bento →
Button documentation → In the product (mobile: horizontal scroll-snap carousel) → On the website → Chapter 3
(green) → Migration → Code → Figma to code → What landed → Reflection → Next project (Remontada) → Contact (shared).
- Images: every `img / …` node exported from Figma (WebP in `public/images/work/nagwa/`). Sections that are live
  component instances in Figma (Anatomy card, bento stages, button variants, icon grids) are exported the same way.
- Reused: `Reveal`, `ProjectCard` (via `CaseStudyNext`), `SiteHeader`, `CatCompanion`, `Contact`, `hover-underline`.
- `CaseStudyMeta` got a `wideFirst` option (Role takes both mobile columns, label 14 / value 16);
  `CaseStudyNext` now needs only `{ next }`.
- Checks: `npm run build` and ESLint pass; no console errors or 404s at 1440 and 390; no sideways scroll at 390;
  one `h1`. Desktop section heights are within a few px of Figma (see "Not matched").

### Per-project tokens (decided with Ibrahim: not added to the global tokens)
Set once on the page wrapper (`SystemCaseStudyLayout.tsx`, values in `lib/nagwa-design-system.ts`):
`--cs-accent` / `--cs-pink` #E51D74, `--cs-blue` #026BB0, `--cs-green` #78B517, `--cs-divider` #CCD1DB, `--cs-meta-bg` #F6F8FB (mobile background of the Meta row, added on request).
Other values used by this page that are **not** global tokens (each is commented in its file):
- Greys / tints: #F6F7F9 (stage and some section grey), #E0E3E8 (card border in Figma to code), #EEF6FC and
  #F6F9FD tints, #B9C8DC (bar grey), #16243A (code window header), #85CEFF (code headings), #FCEDF5 / #FCF0F0 /
  #EDF7E3 (pink, red, green code tints), #CC2626, #4D800F, #598C14, #E8F5DB, #333 (outline button), #040404 (phone notch).
- Radii: 20 (cards in the documentation sections), 22 (journey phones), 24 (some cards), 17 (system-map phone),
  10 (anatomy callouts), 12 / 8 / 3 / 7 (small chips and swatches). Spacings such as 25px tile padding.
- Fonts used only for specimens: Noto Sans, and Droid Arabic Naskh from `app/fonts` via `next/font/local` (`system/fonts.ts`, not preloaded).

### Mobile update (Statement, Meta, System map, Principles) and the shadow rule
- Statement floats: `m-float-join-session`, `m-float-today`, `m-float-toast-developer` (Figma 220:73, 220:77, 220:98).
  They are the raw Figma images (transparent space around the art, so shadows and strokes are whole), filled into
  their Figma box and rotated in CSS (-6, 8, 2 degrees), placed by the rotated bounding box. The section does not
  clip them. The toast is anchored to the bottom so it can't touch the text on small phones. Mobile padding is
  56 top / 96 bottom, as in Figma. Desktop floats still use the earlier art (not changed on purpose).
- Meta on mobile: #F6F8FB (`--cs-meta-bg`), no top or bottom border, 32px padding. Desktop is unchanged.
- System map, Molecule: the stage is 180px high on mobile (it was 220), so the message image is centred
  (Figma: 158 x 72 at 95, 54). Desktop stays 220. Tablets use 3 columns (5 columns from 1280px), because five
  columns are narrower than the 150px phone.
- Principles, "One colour per product": on mobile there is no card, the phones sit on the page like in Figma, so
  their shadows (0 11 27.5) show in full. The card with the cropped phones is kept from the md breakpoint.
- **Rule for this page:** anything with a shadow or a stroke must not have a parent that cuts it with
  `overflow: hidden`. I checked every element with a shadow or border against every clipping parent (390, 768, 1024,
  1280, 1440). Fixed: Principles card (mobile), Hero stage (now only the bottom is cropped, by clip-path with 80px
  open on the other sides), the duplicate clip inside the chapter bands. Left on purpose, because the phone itself
  is cropped there and only the shadow below the crop is lost: the Hero stage bottom, the Principles card bottom on
  desktop, the System map "Page" stage (its shadow tail also loses 8px at the very top on phones), and the phone
  in the "Next project" card. Chapter band circles are cut by the section itself, which is allowed.

- Colour, token table on mobile (Figma 197:319): the three columns now stack inside each row (name with swatch, value,
  use), header 76px, rows 82px, card 570px. Before, the cells sat side by side in one row.

### Font Awesome on this page (exception to "Lucide only")
Nagwa uses Font Awesome 7 Pro, so this case study shows the real glyphs, as **SVG paths exported from Figma**
(the glyphs are text layers in Figma; "export as SVG" outlines them). No package or kit was added.
- `lib/fa-icons.ts`: 24 regular, 24 solid and 24 duotone glyphs (50 x 50 box each), used by
  `system/FaIcon.tsx` in the Icons section (grids, Scale and Padding rows are all live SVG now).
- `lib/fa-deco.ts`: the 11 glyphs behind the chapter bands (palette, ruler, star, puzzle, cubes, shapes, layers,
  code, graduation cap, pencil, rocket), turned upright and rotated again in CSS per chapter and screen size.
- The five exported PNGs of the Icons section were removed.
- Only the Nagwa case study uses them; the rest of the site stays on Lucide. Licence: check that Font Awesome Pro
  allows these SVG paths in a public repo before this goes live.
- Icons, Scale and Padding card: no scroll bar any more. Mobile follows Figma 199:127: 28px padding, pink glyphs,
  six scale steps (.75x to 3x), rows spread over the full width, smaller labels (10px, 11.5px). From 1024px all nine
  steps show, with dark glyphs as on desktop.
- Icon style cards (Regular / Solid / Duotone): 28px padding on every size and the grid fills the inner width as six
  equal columns (up to 304px), so the margins are equal on both sides (Figma 197:724: 29px, cells 48.66px). The
  three cards sit side by side from 1024px and stack below.
- Value not in the tokens: the dashed box in the Padding row is `#b9c8dc` (from Figma, inline).

### Known sideways overflow between the two designed sizes (not fixed, outside the Figma sizes)
Found while checking the Scale row: the page is wider than the screen at 320px (the product chips in Principles,
3px), at 768px (the Meta row, nowrap values) and at 1024px (the five phones in "In the products").
390px and 1440px are fine. Needs a decision on the tablet layout.

### Not matched with the design (also in the message to Ibrahim)
- **Button documentation**: the property list uses Lucide icons instead of the typed glyphs (◇ ◉ ●), and the
  Do / Don't chips use Lucide Check / X instead of ✓ ✕. (Those glyphs are plain text in Figma, not Font Awesome.)
- **Mobile heights** that differ from Figma: Layout (mine 1548, Figma 1269: Figma shrinks the desktop cards to
  about 7px text; I kept it readable), Icons, System map, Components bento, Button documentation, Colour,
  Typography, Principles (the rest within about 35px of Figma). The mobile art is otherwise the Figma export.
- **Hero**: the phone image is 375×812 (1.5x of the layer, no bigger source). Desktop "statement" floats reuse the
  mobile art (no desktop image layers). The browser export in Figma was broken, so the raw 1760px image is used.
- **Clouds**: two copies translate -50% (60s). The seam is invisible in my test, but check on a very wide screen.
- **Guessed values** (the Figma value was not read): Don't chip colours (taken from the red scale), window dots in
  the SKILL.md card, anatomy callout radius, anatomy dot-grid colour (ink at 20%).
- **Contrast (design values, not changed)**: white on green #78B517 is 2.49:1 (Chapter 3 band, "Enroll now" Reports
  button); white on pink #E51D74 and pink text on white are 4.41:1; pink on its tint 3.9:1; Do chip 3.57:1;
  "+ Now" label 4.31:1. Mobile labels in the motion curves are 10px.
- **Pause control**: the clouds move for more than 5s, so WCAG 2.2.2 wants one (the logos marquee and the screen
  wall have `PauseButton`). Figma has none for the clouds, so I did not add one.

### Next
- Ibrahim reviews the page on desktop and phone; decide on the contrast values and the clouds pause button.
- Replace the mobile-only approximations above if the Figma mobile art for them is exported.
- Real company logos for the Home marquee are still open (see older notes).

### Open questions
- Add the pause button to the hero clouds (same one as the marquee)?
- OK to leave the contrast values as designed, or should I propose AA-safe versions (e.g. green 700 #518203 for text)?

---

## 2026-12-01: Remontada case study, section by section

Spec: `docs/case-study-motion.md`. Figma page "Case study · Remontada": desktop 94:23, mobile 104:607.

### Done
- CLAUDE.md fixed: motion is plain CSS + IntersectionObserver (no motion library), logos full colour,
  project card arrow white.
- Shared layout: `components/case-study/CaseStudyLayout.tsx` (sets `--cs-accent` per project),
  content in `lib/case-studies.ts`. `/work/[slug]` shows the layout when a case study exists, else the
  placeholder (Nagwa still uses the placeholder).
- **Section 1, Hero** (`CaseStudyHero.tsx`): back link (ArrowLeft nudges 2px left), accent dot tag, h1,
  intro, three static phones cropped by the section. Matches Figma within 3px (desktop and 390px).
- `SiteHeader` takes `base="/"` so its links go to `/#work` etc.; `MobileMenu` lets such links navigate.
- Images: Figma fills are exactly 2x the desktop layer. Saved as WebP in `public/images/work/remontada/`.

- **Section 2, Meta row** (`CaseStudyMeta.tsx`): a `<dl>`; one row on desktop, 2 columns on mobile; one Reveal.
  Matches Figma within 1px. While it is the last section the page is too short for it to reveal
  (fine once the next sections exist).

- **Section 3, Context + The problem** (`CaseStudyProblem.tsx`): label column + content, accent bullets,
  rows revealed one by one, Before image (2048×862 WebP) in a white card with caption.
  Desktop within 4px of Figma, mobile within 3px.

- **Section 4, Key decisions** (`CaseStudyDecisions.tsx`): five cards, tinted/white alternating (`tint`
  per project), visuals are data-driven (roles diagram, one phone, three phones in container units).
  Mobile within 2px of Figma; desktop card 01 is 15px taller (role texts wrap to 2 lines).
  `remontada-videos-2` in Figma is the same file as `remontada-videos`, so it is reused.

- **Section 5, Process** (`CaseStudyProcess.tsx`): four phase cards (1 column mobile, 2 tablet, 4 desktop)
  and the four strategy slides (536×311 WebP; 2×2 on mobile). Matches Figma within 1px on both sizes.

  Ibrahim's change: cards are equal height in the wide layouts, and the slides caption is centred.
- **Section 6, Visual language** (`CaseStudyVisual.tsx`): swatches and two type cards, all from data.
  Lexend is loaded with `next/font/google` for the "Aa" sample only. "90+4" is drawn in Bricolage, as in
  Figma (Proxima Nova is paid). White text on the blue swatch is ~4.1:1. Matches Figma within 2px.

- **Section 7, Key screens** (`CaseStudyScreens.tsx`): six phones (560×1245 WebP) with captions,
  2 columns on mobile, 3 from tablet up. Mobile uses Figma's shorter captions (`shortCaption`).
  Within 1px of Figma on both sizes.

- **Section 8, All screens wall** (`CaseStudyWall.tsx` + `ScreenWall.tsx`): 24 screens in 8 columns of 3
  (mobile: first 4 columns). `drift-up` / `drift-down` keyframes in `globals.css`, 60s; pauses on hover
  and off screen; images load shortly before the wall appears. Reduced motion: static, no duplicates
  (checked in the CSS rules, not by emulating it). Above 1440px the columns grow to keep both edges
  filled. Heights match Figma exactly (1198 / 803). Restart the dev server if new animations don't show.
- **Pause control** (agreed with Ibrahim, not in Figma): `PauseButton.tsx` on the logos marquee and the
  screen wall, one shared state in `lib/animation-pause.ts`, saved in localStorage. Pause also on hover and
  focus-within of the moving area. Hidden with reduced motion (CSS rule checked, not emulated).
  `MarqueeTrack.tsx` is the small client part of the marquee. See `docs/case-study-motion.md`.

- **Section 9, Reflection** (`CaseStudyReflection.tsx`): "What got hard" and "What I'd do differently",
  two columns (stacked on mobile), one Reveal per column. Desktop within 1px of Figma, mobile within 2px.

- **Section 10, What landed** (`CaseStudyLanded.tsx`): one big statement, one Reveal. Same line breaks as
  Figma, within 2px. The facts in it (shipped on iOS in 2025, 61 screens) come from Figma.

- **Section 11, Next project** (`CaseStudyNext.tsx`): reuses `ProjectCard`, with text beside it on
  desktop. The side "View project" link is mouse-only (hidden from keyboard and screen readers; the card
  is the real link). Matches Figma exactly (602 / 468).
- Card years confirmed by Ibrahim: Nagwa 2026, Remontada 2025 (`lib/projects.ts`).

- **Section 12, Contact + footer:** the shared `Contact`, now with `base="/"` so Navigate links go to the
  Home sections. The peeking cat hides there. **The Remontada page is complete.** Full height 12863px vs
  Figma 12862 (desktop); mobile sections within 3px. `npm run build` passes.

- **Later change:** Ibrahim had the pause button removed from the Home logos marquee (it no longer follows
  the shared pause state; `MarqueeTrack.tsx` deleted). It still pauses on hover. Accepted gap: no way to
  pause it on touch screens (WCAG 2.2.2). The screen wall keeps its button, and now pauses on hovering a
  screen only, not the gaps.

- Refreshing a page now starts at the top (inline script in `app/layout.tsx`, reload only; also drops a
  `#section` from the address). Back/forward still restore the scroll position.

### Next
- Ibrahim reviews the whole Remontada page (real phone and tablet too; tablet widths were not checked).
- Reduced motion has only been checked in the CSS rules, not with the setting turned on.
- Push to GitHub when Ibrahim asks (the case study commits are local only).
- Later: Nagwa case study on the same layout (add an entry to `lib/case-studies.ts`).

### Notes for Ibrahim
- The motion doc says the text-link underline is 1.5px; the site uses 1px (your earlier call). Kept 1px.
- Figma lists "With: Dubisign · 2025": so Dubisign is real (open question from the logos is answered).
- Contrast (from Figma, kept as designed for now): white 12.5px text on #3478F5 is ~4.1:1 and the
  chips on white/18 are lower (AA needs 4.5:1); the accent "01" on the tint is ~3.6:1. A darker accent
  (around #2563d9) would pass.

---

## 2026-11-30: Peeking cat companion

- `components/CatCompanion.tsx` (Home only): once the header (`#site-header`) has scrolled off screen the cat peeks in from the
  bottom right (art: Figma 5:11, SVG pieces in `public/images/cat/`). 84px desktop, 56px below 768px.
  Rises straight into place (ease-out, no bounce: Ibrahim's call); no slide with reduced motion (not testable in the browser pane).
  `aria-hidden`, `pointer-events: none`, no close button.
- It tucks away while the header is visible **and at the night-sky Contact section** (my call: it covered footer text on
  phones, was hard to see on dark blue, and the divider already has a cat). CLAUDE.md says it "stays":
  confirm, then update CLAUDE.md.
- On phones it can pass over content at the right edge while scrolling (clicks go through it).
- Not built: breathing / tail flick, eyes following the cursor, night state (dotLottie later).
- HRSD logo replaced with the new transparent PNG (Figma 79:22, `logos/hrsd-logo.png`).

---

## GitHub and working on another computer

**On GitHub (private)** since 2026-11-30: https://github.com/Ibrahim-Gamal/portfolio
Branch `main`, remote `origin`.

### Set up the other computer (once)
1. `winget install --id Git.Git -e`, `winget install --id OpenJS.NodeJS.LTS -e`,
   `winget install --id GitHub.cli -e`, then open a new terminal.
2. `gh auth login`
3. `gh repo clone Ibrahim-Gamal/portfolio`, then `cd portfolio`
4. Set your name and email for commits: `git config user.name "..."` and `git config user.email "..."`
5. `npm install`, then `npm run dev` (http://localhost:3000)

### Every day
- Before starting: `git pull`
- When done: `git add -A`, `git commit -m "What changed"`, `git push`

---

## 2026-11-30: Mobile matched to Figma "Home — Mobile" (52:12), real logos

### Done
- Marquee uses the **real logos** (Figma 13:2 desktop, 52:13 mobile) in `public/images/logos/`; mobile is the
  same art scaled to 0.72. Full colour as in Figma (CLAUDE.md still says muted grey, colour on hover: update it).
- Mobile cards (caption + arrow, 22px radius, frame scales with card), Selected work, About (top line),
  Experience (years top right), Know more (one column) and Contact spacing now follow the Figma frame.
- Section heights at 390px (site / Figma): hero 735/738, logos 151/151, work 998/997, about 495/500,
  experience 693/694, know more 422/422, contact 882/883. Desktop: logos 207, work 796, about 449,
  experience 807 (809), know more 296, contact 640 (643). No sideways scroll.
- Menu button stays 37px (Figma 39) by Ibrahim's earlier request.
- Mobile menu and the other items under "Next" in older entries are unaffected.

### Open questions
- Confirm all logos are places Ibrahim really designed for. They differ from the experience list
  (Orange Digital Center and Dubisign are gone from the design).
- "Gold S" is only the Figma layer name: the company's real name is needed for its alt text.
- Check the alt names: NovaStax, Nagwa, Ministry of Culture, Ministry of Human Resources and Social
  Development (layer "HRSD"), Accor, Al-Eyada, Ideoz, Modern Skills, Legacy Properties, ROIA.

---

## 2026-11-29: Step 5, review changes on the full page

### Done
- Know more links: ↗ nudges 2px up-right on hover, like the pills.
- Removed "More case studies are on the way." (Ibrahim's call; CLAUDE.md still mentions it, so update it).
- Project card hover arrow is now white, not lime (Ibrahim's call; CLAUDE.md still says accent, so update it).
- **Reveal on scroll** (`components/Reveal.tsx`, IntersectionObserver, no library): sections fade in and slide
  up 24px the first time they enter the screen; project cards stagger by 120ms. Content on screen at load is
  never hidden; reduced motion: no effect. Tested in a visible browser: works.
- **About typing effect** (`components/AboutText.tsx`): first paragraph types out (~18ms per letter) when it
  comes into view, with a blinking cursor; then the second paragraph fades in. No layout jump (untyped letters
  are transparent); screen readers get the full text. Tested: works.
- **Mobile Contact now follows Figma "Home — Mobile" (52:12, Contact 52:122)**: moon in the heading row,
  centred with "Let's talk." (measured: exact), 60px heading, stacked buttons, its own stars, 72px cat drawing,
  stacked footer. Section is 904px vs Figma 883 (columns a bit taller); not fixed yet.
- Lesson: the browser pane must be **visible** to test animations. When hidden it draws 0 frames, so
  IntersectionObserver and requestAnimationFrame never run.

### Not verified in the browser
- The Know more arrow nudge and the white card arrow (lint and types pass).

### Next
- **"Home — Mobile" (Figma 52:12) exists for the whole page.** The other mobile sections were built from my
  guesses; match them to that frame.
- Contact mobile height: 21px taller than Figma.
- Cat companion, sky by time of day (unchanged from before).

---

## 2026-11-29: Step 4, rest of the Home page

Ibrahim asked to build all remaining sections in one go. All from Figma `Home — Desktop` (12:2).

### Done
- **Selected work** (`components/SelectedWork.tsx`, `components/ProjectCard.tsx`, data in `lib/projects.ts`):
  - Two cards (Nagwa: browser mockup on pink; Remontada: phone mockup on light blue), screenshots from Figma
    in `public/images/work/`. Card text from the hidden Figma hover layers: "Design system · 2025 / One source
    of truth for design and code" and "Mobile app · 2023 / The comeback starts with the next generation".
  - Hover and keyboard focus: card lifts 4px, mockup scales 1.03, gradient with meta, title, "View project ↗"
    (arrow in the lime accent) fades in. Reduced motion: no lift/scale, instant fade.
  - Mockups placed in % of the 552 × 440 card (phone radii use container units), so cards scale cleanly.
  - Mobile (not in Figma): one column; meta + title shown under each card, because touch has no hover.
  - "More case studies are on the way." under the cards (CLAUDE.md; not in the Figma frame).
- **Case study placeholders**: `app/work/[slug]/page.tsx` for `nagwa-design-system` and `remontada`
  (prebuilt with `generateStaticParams`). Calm sky page: meta, name, "still being written", two pills.
  The part that reads `params` is inside `<Suspense>` (Next 16 Cache Components requires it).
- **About** (`components/About.tsx`): copy exactly as Figma ("About Me" heading).
- **Experience** (`components/Experience.tsx`): six roles, dates as in CLAUDE.md / Figma; years move under the
  role on mobile.
- **Know more about me** (`components/KnowMore.tsx`): LinkedIn, Behance, Resume, Email in 40px type, brand-blue
  30px ↗ (22px on mobile), black hover underline. 2 × 2 grid on mobile.
- **Contact + footer** (`components/Contact.tsx`): night gradient, 16 stars (CSS dots, positions from Figma),
  moon with glow (SVG), "Let's talk.", email pill + Download resume (new `Pill` variants `nightSolid` /
  `nightOutline`, size `large`, hover/press from the Button states sheet with a night-3 shadow), columns
  Navigate / Elsewhere / Based in (live Cairo time), divider with the sleeping cat, footer row with the
  cloud-cat logo. On mobile only the right-edge stars show, so none sit on text.
  - New tokens: `--color-night-text` (#BFD6F6) and `--color-night-muted` (#8FA8CC) from Figma. Both pass AA
    on the night blues (~10:1 and ~6.6:1).
  - `.on-night` makes the focus ring light sky blue on the dark section.
- Desktop heights measured against Figma (1440px): marquee 159, Selected work 796 (+ the note line), About
  449, Experience 809, Know more 296, Contact 640 (Figma 643). Needed explicit line heights because the
  browser's "normal" line height for Bricolage is taller than Figma's.
- Mobile (390px) checked section by section; no sideways scroll.

### Lesson (important)
- **If a new Tailwind class or token doesn't show up, restart the dev server first.** The night text tokens
  were missing until a restart (Turbopack served stale CSS). Some earlier "Tailwind dropped my CSS" moments
  (`@layer components`, keyframes inside `@theme`, `@utility ride-on-pill`) may have been the same thing.
  The workarounds in place all work; no need to undo them.

### Not done yet
- **Cat companion**: after the hero, the cat should leave the Resume pill and peek from the bottom-right (84px,
  Figma 5:11). Needs a small client component (scroll observer). Next step.
- **Sky by time of day** (Cairo morning / afternoon / sunset / night) and the optional "nights." hover.
- Night-sky cat state ("After sunset it curls up with a tiny z z").

### Open questions
- Logo files for the marquee; confirm Orange Digital Center and Dubisign.
- Mobile project-card captions and other mobile layouts are my call; please review.

---

## 2026-11-29: Step 3, Logos marquee

Nav, Hero and mobile menu were **approved** by Ibrahim before this step.

### Done
- `components/LogosMarquee.tsx` from Figma node 13:2. Pure CSS, no JavaScript:
  - Label "Places I've designed for" (an `h2`, styled small: 15px muted on desktop, 14px mobile).
  - The list is rendered twice in one track; the track slides left by half its width (exactly one copy)
    every 40s, so the loop restarts invisibly (`animate-marquee` in `@theme`, `@keyframes marquee` in
    `globals.css`). Measured: 45px/s, one copy = half the track.
  - Hover pauses the row; the hovered name goes from 40% ink to full ink.
  - Edges fade with a CSS `mask-image` (200px desktop as in Figma, 48px mobile).
  - Duplicate copy is `aria-hidden`, so screen readers hear the list once.
  - Reduced motion: no animation, duplicate hidden, names wrap centred, no fade. (CSS is in place but
    not checked in a browser with reduced motion turned on: the browser pane can't emulate it.)
  - Desktop matches Figma: 26px Bricolage SemiBold, -0.39px tracking, 72px spacing, 28px under the label,
    8px top / 72px bottom padding. Mobile (not designed): 20px names, 48px spacing, 24px under the label.
- Tailwind lesson: `@keyframes` nested inside `@theme` were silently dropped here; keep them at the top level
  and only `--animate-*` inside `@theme`.
- Cat images now use whole-pixel `height` (38 / 29 instead of 38.4 / 28.8). Fractional values made Next.js
  warn that "width or height was modified" in the console. Looks identical (CSS keeps the real proportions).

### Open questions
- **Real logo files** for each company (SVG preferred). Until then the names are text, as in Figma.
- **Orange Digital Center and Dubisign** are in the Figma marquee but not in the experience list in
  CLAUDE.md. Confirm both are real places Ibrahim designed for (content rule: only real facts), or remove.
- Contrast: the placeholder names are 40% ink (~2.4:1), below WCAG AA for text. Real logos are exempt
  (logotypes), so this goes away once the files are in; if names stay as text, they'd need to be darker.

### Next
- Ibrahim reviews the marquee, then **Selected work** (Figma 12:28 + `Project cover` component 33:2238).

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
- **Mobile Nav + Hero from Figma** (`Home — Mobile · Hero`, node 50:12, 390px; applies below 768px):
  - Nav: row 36px from top, 30px signature (shrinks to 26px on 320px phones so it never touches the pill),
    smaller Resume pill (`Pill size="nav"`: 14px text, 15px icon), round 39px menu button (Lucide `Menu`/`X`).
  - New `components/MobileMenu.tsx` (client component). The open panel is **not in Figma**: white card under
    the header with Work / About / Experience; closes on link tap, Escape (focus back to button), or tap outside.
  - Cat: own 48px drawing (`cat-sleeping-48.svg`, node 50:40) with 1px eye strokes. Awake state on mobile
    reuses the 64px awake art scaled to 48px (no 48px awake drawing in Figma; hover rarely happens on phones).
  - Hero: 104px photo with its own export (`photo-mobile.png`), loaded with `<picture>` + `getImageProps` so
    only one photo downloads. Tag drops "at Nagwa" on mobile. Headline 44px (36px min on 320px phones),
    subline 17px, CTAs `Pill size="hero"` (20px × 13px), 4 mobile clouds (`cloud-m1..4.svg`).
  - Measured at 390px against Figma: positions within 1–2px; hero 734px tall (Figma 738px). Desktop unchanged
    (hero 828px, desktop photo, clouds and tag). No sideways scroll at 320 / 390 / 768 / 1440px.

- **Mobile menu from Figma** (`Home — Mobile · Menu (open)`, node 54:22), replacing my placeholder card:
  - Full-screen native `<dialog>` (opened with `showModal()`: focus stays inside, Escape closes, focus returns
    to the menu button). Page scroll is locked while open. A native `close` listener keeps React state in sync
    (React's `onClose` on `<dialog>` didn't fire on Escape).
  - Sky gradient (via 55%) with 3 clouds (`menu-cloud-1..3.svg`), same nav row as the header with the Resume
    pill + 48px cat, and a dark ✕ close button (focused on open).
  - Numbered links (48px Bricolage, 01–03 in Geist Mono, thin dividers). Tapping one closes the menu, then
    scrolls to the section (scroll waits one frame so the focus return doesn't interrupt it).
  - Bottom: "Elsewhere" (LinkedIn, Behance, Dribbble ↗, new tab), full-width email pill (`mailto:`),
    "Cairo, Egypt" + live Cairo time (`components/CairoTime.tsx`, client, updates every 15s; reusable for
    the Contact section's "Based in" column).
  - Shared pieces split out: `components/Signature.tsx`, `components/ResumeWithCat.tsx`; `Pill` got an
    `arrow` prop (email pill shows ↗ without opening a new tab); `lib/links.ts` exports `emailAddress`.
  - Measured at 390 × 844 against Figma: every block within 1px. On a 600px-tall screen the menu content
    scrolls slightly instead of overlapping. Desktop unchanged.

- Cat on small screens is now **always awake** (eyes open), using Ibrahim's 48px awake drawing
  (Figma 55:22, `cat-awake-48.svg`), in the header and the open menu. No sleep/wake swap below 768px
  (phones have no hover anyway). Desktop unchanged: 64px sleeping cat that wakes on hover / focus.
  `cat-sleeping-48.svg` is no longer used; kept for now in case the night state needs it.
- Desktop nav links (Work / About / Experience): no more blue on hover. Instead a 1.5px ink underline
  (`::after`) grows left → right on hover and keyboard focus (300ms ease-out), and slides out to the right
  on leave. Instant with reduced motion.
- Same underline now on the mobile menu links (under the word only, 2px and 6px below for the 48px type)
  and the "Elsewhere" links. No text link on the site turns blue on hover anymore.
  It's one shared class: `hover-underline`, defined with Tailwind v4's `@utility` in `globals.css`
  (a plain `@layer components` block was silently dropped from the build, so use `@utility` for custom
  classes). Works on a link, or on a span inside a link. Tweak per use with `--underline-offset` and
  `--underline-thickness`.
- Underline thickness fix: it used to animate `scale`, which the browser draws on the graphics card during
  the animation and redraws normally at the end, so the line visibly got thicker when the animation
  stopped. It now animates `width` (pinned left while growing, pinned right while leaving), so it's drawn
  the same way every frame and stays one thickness. Lesson: don't animate `scale` on hairlines.
- Underline is now **1px everywhere** (Ibrahim's call), including the big mobile menu links (the 2px
  override there was removed).
- **Button states from Figma** ("Button states", node 60:22) for pills and round icon buttons:
  - Shared `pressable` utility in `globals.css`: hover lifts 2px + hard ink shadow `0 3px 0`, pressed
    sinks 1px with no shadow, 160ms ease-out. Hover movement only on devices with a real pointer
    (`@media (hover: hover)`), so taps on phones don't leave buttons stuck lifted. Reduced motion: colours only.
  - Colours: primary → `brand-strong` on hover/press; white pills and the ☰ button → `sky-mid` (#E1EEFC, from
    the sheet; replaces the earlier `line` grey); dark ✕ button → `brand-strong`.
  - Arrow ↗ nudges 2px up-right on hover (`group/pill`, `motion-safe` only).
  - The cat moves with the Resume pill (`.ride-on-pill`, plain CSS: Tailwind's `@utility` silently dropped
    it because its selectors start with the parent).
  - Text links keep the black 1px underline (Ibrahim removed the blue text hover from the sheet).
  - Focus ring already matched (2px brand, 3px gap).
  - Not verified with a real mouse press (tools can't hold the button); the rule is in the CSS.
  - Desktop pills stay **47px tall** (Ibrahim's call; the sheet shows 49).
  - Round menu buttons (☰ and ✕) now **match the Resume pill next to them** (Ibrahim's call): 37px, built
    like the pill (18px icon + 8px padding + 1.5px border) instead of a fixed size, so screen pixel
    rounding hits both the same way. Measured identical top / bottom / height in header and open menu.
    Figma's mobile frames still show 39px; update them to 37px to match.
  - Night-sky button rows in the sheet are for the Contact section (not built yet).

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

## In the products carousel: no vertical scroll (mobile)
The phone row scrolls sideways only. `overflow-x: auto` makes the vertical axis scroll too, and the cards' slide-up reveal made the content 20px taller than the row. Fixed with `overflow-y-hidden` and `overscroll-x-contain` (no `touch-pan-x`: it blocks vertical swipes, so the page could not scroll with a finger on the row) below 768px (the phones have borders only, no shadows, so nothing is cut).

## Figma to code: motion tiles on mobile
The spec line ("240ms · ease-out") stays on one line, as in Figma: its size follows the tile width (`8.6cqw`, about 8px at 390, 7px at 360, 6px at 320). Open question for Ibrahim: this is very small text at 360 and below (AA does not set a minimum size, but legibility does); an option is to show one tile per row on the smallest phones.

## Fixes: text, a11y, time
- Figma to code: "Blue 600 Primary" / `--blue-600-primary`. Icons caption: "One component, 60 variants across padding modes and scale steps."
- Colour table: the visible " · primary" is `aria-hidden`; the screen reader text carries it once.
- Every image with `alt=""` (case study, contact, cat, menu, hero) also has `aria-hidden="true"`. Chapter shapes were already in an aria-hidden layer. The hero cloud loop: each copy is aria-hidden.
- `CairoTime`: before the browser fills in the time, the line is invisible and aria-hidden (no "--:--" in the HTML).
- "\## Foundations": the HTML already has plain "## Foundations", no backslash. Not changed; ask Ibrahim where he sees the backslash.

## Home: Nagwa card shows browser + phone
Figma "Project cover" variant Browser + Phone (235:22). New device type `"browser-phone"` in `lib/projects.ts` with a second image (`phoneScreen`); only Nagwa uses it, Remontada is still `phone`. Browser outer edge at 18, 65 (500 wide) as in the variant; phone at 396.54, 193, 135.46 × 287, radius 24.1, shadow 0 11.48 27.55 .22, Dynamic Island 40.18 × 11.48, all in % / cqw of the card so it scales and stays inside. The variant's phone screen in Figma is an empty placeholder (#eef3fa), so the screen is the existing `nagwa/nagwa-app-home.webp` (Classes home).

## Re-exported images (Figma update)
Replaced in place, same names: `public/images/work/nagwa-screen.png` (Home card website; the new Figma Screen image is a 1.46:1 page top, so it is now 976 × 692, the Screen layer's 488 × 346 at 2x, and the width / height in `lib/projects.ts` match), `nagwa/nagwa-website-browser.webp` (1760 × 1240) and `nagwa/m-hero-visual.webp` (700 × 350, transparent background). Made from the original images in Figma, scaled to the same pixel sizes the code already used.

## Cat at the bottom is now a "Back to top" button
`components/CatCompanion.tsx`: the peeking cat is a `<button aria-label="Back to top">` (click, tap, Enter or Space): smooth scroll to the top, instant with reduced motion. The drawing inside stays aria-hidden. Only the cat's own box takes clicks, so it still never covers other controls; while tucked away it is invisible, so it can't be clicked or tabbed to. This replaces the old "decorative, pointer-events-none" rule (Ibrahim's call). Works on Home and both case study layouts.

## Gold S logo: transparent background
Now from Figma (node 240:802 "Logo / Gold S", the image fill is a transparent PNG, 447 × 447): `public/images/logos/gold-s.png` replaced in place, and the marquee item width is 60 as in the new Figma frame (was 46). My earlier hand-made cutout is gone.

## Home "Selected work" rebuilt (Figma 12:28 desktop, 52:33 mobile)
- Cards: Nagwa, NovaStax, Remontada (363 × 289 at 1440, all in cqw / % of the card so they scale), then the Behance and All work link cards (`components/LinkCard.tsx`) centred under them. 3 per row from 1024px, 2 per row from 768px (the odd one centred), one column below.
- `lib/projects.ts`: NovaStax added (`browser-phone`, `soon: true`, images `novastax-screen.webp` 1024 × 726 and `novastax-phone.webp` 600 × 1298, from Figma). `soon` = not a link, no lift / arrow, `/work/novastax` is a 404 and not built. TODO there: link it when its case study exists (remove `soon`).
- Browser + phone card: browser now at left 24 / top 71 (new design); the phone is the same size and place as before. Card radius is 28 of 552 (5.07cqw) everywhere, so the mobile Remontada card is now 17.75px like Nagwa (Figma had 22 on that one).
- Card images use `preload`, so nothing renders blank when you scroll to them.
- `/work` is a temporary grid of the same cards (`app/work/page.tsx`).
- Route stays `/work/nagwa-design-system` (not `/work/nagwa`).
- Contrast flag (Figma values, not changed): on the blue Behance card the label (70% white) is 3.1:1 and the description (75% white) is 3.3:1, below AA 4.5:1. White at about 90% would pass. Decision needed from Ibrahim.

## NovaStax card website image re-exported
`public/images/work/novastax-screen.webp` replaced from the new Figma Screen layer (4096 × 2904, already the 488 × 346 shape), scaled to the same 1024 × 726. Phone image unchanged.

## /work is the real "All work" page (Figma 319:53 desktop, 315:114230 mobile)
- `app/work/page.tsx`: header (eyebrow from the data: count and years, h1, intro), one row per project from `lib/projects.ts` (new fields `listMeta`, `description`, `tags`), "Earlier work" with the wide Behance card (`LinkCard wide`), then `Contact` and the cat. Metadata title "All work · Ibrahim Gamal" + description.
- Rows: cover 57.14% of 1120 (640 at 1440) + info, gap 64, sides alternate from 1024px; below that they stack (cover max 640). Rows 96px apart (56 on mobile). The cover is `ProjectCover` (exported from `ProjectCard.tsx`), so hover, lift and the gradient are the same as Home. The whole row plays the cover hover.
- Links: the title (an h2 inside its link) is the keyboard / screen reader link; the cover and "Read case study" are mouse-only duplicates (`aria-hidden`, `tabIndex={-1}`), as in "Next project". NovaStax (`soon`) has no link and no "Read case study"; TODO in the page and in `lib/projects.ts`.
- Back links "All work" on both case study heroes now go to `/work` (and so does the "Back to work" pill on the unbuilt-case-study placeholder).
- Figma mobile (node 321:46 in the brief does not exist; 315:114230 is the mobile frame) puts the nav 12px from the top; the shared header keeps its 36px (room for the cat) and the content starts at the same y as Figma (eyebrow at 104).
- Tag pill border `#e0e5ed` is the Figma value (site token `line` is `#DCE6F3`).

## Cat goes back to sleep after clicking Resume
`components/ResumeWithCat.tsx` (now a client component): the cat wakes on hover and on real keyboard focus (`:focus-visible`), no longer on any focus. A click puts it to sleep until the pointer leaves the pill (or focus leaves), so coming back from the resume tab finds it asleep even though the pointer still rests on the pill. Mobile cat unchanged (always awake).

## NovaStax case study built: /work/novastax (Figma 253:2463 desktop, 327:371 mobile)
Everything lives in `components/case-study/novastax/` (own layout, not the shared Remontada/Nagwa data layout). Sections in order: Hero, Meta, Brief, Turning point (real `<table>` comparison), Snap end to end, Books, Identity (animated logo loader), Every screen, Two languages, Payment rules, All screens wall (reuses `ScreenWall` + `PauseButton`), Reflection, Next project (Nagwa, via `CaseStudyNext`, which now takes an optional `className`), then the shared Contact footer and cat.
- Brand colours are CSS variables (`--nx-*`) set on the page root only; fonts (Gloock, Hanken Grotesk, Alexandria, Arabic title placeholder) are loaded in `fonts.ts` for this page only.
- Reusable: `Browser.tsx` (Safari-dark frame, scales in cqw) and `Phone.tsx` (phone frame in cqw).
- `lib/projects.ts`: NovaStax no longer `soon`, so Home and /work link to it. `app/work/[slug]/page.tsx` renders it before the data lookup and has its own metadata.
- Images: `public/images/work/novastax/` (webp, exported at 2x or more). Wall: 24 screens `wall-01..24.webp`.
- Checked at 1440 and 390: no horizontal overflow, no console errors; section heights are within a few px of Figma (Figma uses `line-height: normal` on small text, so those lines are set the same).

### Open questions / flags for Ibrahim
- Thmanyah Serif Display is not on Google Fonts: Arabic titles use Noto Naskh Arabic for now. Add the font file to `app/fonts` and swap it in `fonts.ts`.
- Contrast: gold #E8B84F numbers and eyebrows on cream/white (Snap steps, payment rule numbers) are about 1.9:1, below AA. Kept as in Figma; needs a decision (a darker gold for text on light backgrounds?).
- The logo loader loops for longer than 5 seconds and has no pause button of its own (it follows the global pause state; with reduced motion it shows frame 1). WCAG 2.2.2 would want a control.
- Figma draws WEB / IPAD / PHONE and MIRRORS / STAYS / TYPE in capitals; they are sentence case here (no all-caps rule).
- Mobile "Two languages" captions are 11px (Figma has 8.25px, too small to read).
- The brief mentions "/work/nagwa"; the real route is `/work/nagwa-design-system` (the Next project link uses the real one).
- Mobile "Next project" is about 13px shorter than Figma, "Meta" about 15px taller on mobile (text wrapping); not chased.
- Still open from before: blue Behance card contrast, tablet overflow on the Nagwa page, hero clouds pause control, Font Awesome Pro licence, "\## Foundations" location, Gold S alt text.

### Next
Review NovaStax in the browser, add the Thmanyah font, then the remaining case study copy/images.

## NovaStax: image quality and spacing pass
- Hero phone (`snap-camera.webp`) is now 750 × 1623 (Figma source is only 390 × 844, so it is upscaled with Lanczos, same as Figma shows it). `Phone` and `Browser` images use `quality={90}`; `next.config.ts` allows qualities 75 and 90.
- Eyebrow lines and several small texts use `line-height: normal` like Figma (Tailwind's `leading-normal` is 1.5, not CSS normal). Desktop sections are within about 10px of Figma, mobile within about 10px per section (page is 28px taller on mobile overall).
- If images look stale in dev after replacing a file with the same name, delete `.next/dev/cache` (the image optimizer cache).


### NovaStax Every screen rebuild (latest)
- Desktop: web 660 wide, iPad/phone share one height (313.6), 40px gaps, bottom aligned, labels 24px below. Mobile unchanged layout. All devices: same corner radius (14 desktop, 10 mobile); iPad and phone have a navy bezel (4 / 3px) and the screen sits inside it with radius = device radius - bezel, so status bars are never clipped.
- `Browser.tsx` now has an outer size container and an inner frame (radius and border were being measured against the page, not the frame); new `radius` / `borderWidth` props.
- Phone screen image: Figma's own image is only 400x866, so the phone uses the 780x1688 Snap camera screen (same screen). Replace in Figma at 2x if you want the exact source.


### NovaStax full image re-export
- Every phone screen re-exported from Figma at 1170x2532 (ratio 390:844), WebP q85, no upscaling. Phone images use `object-fit: cover; object-position: top` inside a frame whose ratio comes from the file. Web screens/iPad use their own ratio. Hero landing is the Figma page raw (cap 4096px tall), cropped to the node with cover/top.
- Figma's pitch phone is now the camera screen, so `snap-answered.webp` was removed.
- Phone screen in 'Every screen' is only 400x866 in Figma; the 1170x2532 camera screen is used instead.

## Site review fixes (SEO + tablet)
Done: per-project description (hero intro) and `<Project> · Ibrahim Gamal` title on every case study; 1200x630 OG images in `public/og/` (home, work, nagwa-design-system, remontada, novastax) + twitter card + `metadataBase` (reads `NEXT_PUBLIC_SITE_URL`, falls back to localhost; no domain connected). New `tab` breakpoint (880px, in `globals.css`): text+phone blocks go two-column from 880px; phone grids are 3 columns from 640px; card rows are 2 columns until 1024px; shared Contact columns and meta rows no longer clip. No horizontal overflow at 390/768/1024/1440.
Next: OG images are page crops, regenerate if heroes change; Nagwa tablet is mostly stacked (long); (fixed: Nagwa floating icons now only from 1280px)
Open: OG image for /work is a crop of the page, may want a designed one.

Thmanyah Serif Display now loaded with next/font/local (Regular, Medium, Bold woff2 from app/fonts). The unused .otf and Light/Black files can be deleted.

## Project thumbnails (Figma "Project thumbnail" 412:5932)
Six flattened 2x WebP files (1452x1156, q85) in `public/images/work/thumbs/{nagwa-design-system,novastax,remontada}-{small,large}.webp`. `lib/projects.ts` has `thumbnail {small, large, width, height, alt}` per project (old `device`/`screen`/`coverBg` removed). `ProjectCover` renders a `<picture>`: Large only where `/work` passes `allowLarge` and the viewport is 1024px+, Small everywhere else (Home, CaseStudyNext, /work below 1024). Old cover images deleted. Hover: image scales 1.02 (off with reduced motion). Note: the Nagwa artwork contains "Saturday 16 December 2023" in a screenshot (it is part of the product UI, not a project date).

Nagwa app home re-exported from the 3x source (Figma raw image of 116:924/118:6883, 1125x2436, WebP q85): nagwa-hero-app-home.webp (hero phone) and nagwa-app-home.webp (Intro practice phone, System map). Nagwa thumbnails (small and large) re-exported at 2x from 412:5929/412:5926.
