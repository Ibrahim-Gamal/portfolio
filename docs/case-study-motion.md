# Case study page: motion spec (Remontada first, then Nagwa)

> Nagwa Design System follows the same rules. Its extras are listed at the bottom (hero clouds, journey carousel).

Goal: the case study pages move exactly like the Home page. **Reuse what already exists, add no new libraries,
and create only one new animation (the screen wall).** Figma: page "Case study · Remontada", frame 94:23.

## Reuse from Home (don't rebuild)

| What | Where | Behaviour |
| --- | --- | --- |
| `Reveal` | `components/Reveal.tsx` | Fade in + slide up 24px, 700ms ease-out, once, when entering the screen (-10% root margin). Content already on screen at load is never hidden. Reduced motion: nothing. Stagger rows with `delay={index * 120}`. |
| `pressable` | `globals.css` | All pills / round buttons: lift 2px + hard ink shadow on hover, sink 1px when pressed, 160ms. |
| `hover-underline` | `globals.css` | Text links: 1.5px line grows left → right on hover/focus, slides out right on leave. |
| Arrow nudge | `Pill.tsx`, `KnowMore.tsx` | `ArrowUpRight` moves 2px up-right on hover, `motion-safe` only. |
| `ProjectCard` | `components/ProjectCard.tsx` | Next project card: lift, mockup scale 1.03, gradient + meta/title on hover and focus. |
| `SiteHeader`, `ResumeWithCat`, `CatCompanion`, `Contact` | components | Same header (sleeping cat wakes on hover), same peeking cat, same night footer. Nav links become `/#work`, `/#about`, `/#experience` on this page. `CatCompanion` needs `#site-header` and `#contact` to exist on the page. |

## Section by section

1. **Hero.** No entrance animation, same as the Home hero (it's on screen at load).
   - "All work" back link: `hover-underline` on the text; the Lucide `ArrowLeft` (16px, `absoluteStrokeWidth`, 1.5) nudges
     **2px left** on hover (`motion-safe:group-hover:-translate-x-0.5`), the mirror of the ↗ nudge. Links to `/#work`.
   - The three phones are static.
2. **Meta row.** One `Reveal` around the row.
3. **Context / The problem.** `Reveal` on each block (label + text). The four problem rows: one `Reveal` each, `delay={i * 120}`.
   The "Before" image: its own `Reveal`.
4. **Key decisions.** Each decision card is its own `Reveal` (they appear one by one as you scroll).
   - Decision 01 roles diagram: core card first, then the four role cards with `delay={(i + 1) * 120}`.
   - Cards are not links, so **no hover lift** on them.
5. **Process.** Header `Reveal`; the four phase cards `delay={i * 120}`; the slides strip one `Reveal`.
6. **Visual language.** Swatches `delay={i * 120}`; the two type cards `delay={i * 120}`.
7. **Key screens.** Each phone + caption: `Reveal` with `delay={(i % 3) * 120}` (per column, so each row staggers left to right).
8. **All screens wall: the only new animation.** Like the logos marquee, but vertical:
   - Each column is a CSS loop: the column's screens are rendered twice and the column slides by half its height, `linear infinite`.
     Odd columns move **up**, even columns move **down**, both very slow (~60s), so it feels like a calm drifting wall.
   - Pure CSS: add `--animate-drift-up` / `--animate-drift-down` + `@keyframes` in `globals.css` next to `marquee`.
   - Hovering a **screen** pauses the whole wall; the gaps between screens don't
     (`group-has-[img:hover]` on the columns, only on devices that can hover).
   - Top and bottom fade with `mask-image` (like the marquee edges), 220px.
   - Decorative: the wall is `aria-hidden="true"`, images `alt=""`; the section heading carries the meaning.
   - Reduced motion: no movement, duplicate copies hidden, static staggered columns (as in Figma).
   - Only animate while on screen if it's cheap to add (IntersectionObserver toggling a class), otherwise skip.
9. **What got hard / What I'd do differently.** Two columns, `Reveal` each, second `delay={120}`.
10. **What landed.** One `Reveal` (big statement).
11. **Next project.** `Reveal` around the `ProjectCard` row; card hover comes from `ProjectCard`.
12. **Contact + footer.** The shared `Contact` component, unchanged.

## Pause control (screen wall only)

Anything that moves on its own for more than 5s needs a way to pause it (WCAG 2.2.2), including on touch screens.

- `components/PauseButton.tsx`: 36px round button in the menu button's style (1.5px ink border, white, `pressable`),
  Lucide `Pause` / `Play` 16px (`absoluteStrokeWidth`, 1.5). `aria-label` switches between "Pause animation" and
  "Play animation". Normal focus ring.
- Placement: top right of the section, on the "All screens" heading line.
- The Home logos marquee has **no** button (Ibrahim's call): it pauses on hover and focus-within only.
  Known gap: touch users can't pause it (WCAG 2.2.2); reduced motion stops it.
- State lives in `lib/animation-pause.ts` (shared by every case study wall). Saved in
  `localStorage` (`animations-paused`), wrapped in `try/catch`.
- Hidden with reduced motion (nothing moves then).
- The wall also pauses on hovering a screen and on focus-within. The button sits outside that area, so a
  focused "Play" button doesn't hold the animation still. (The wall has no focusable items today.)

## Rules

- Timings stay in the Home family: 160ms (buttons), 300ms (underline, card), 700ms (reveal), 120ms stagger.
- Only `opacity` and `translate` (and `scale` on the card) animate. No parallax, no scroll-linked effects.
- Every effect must be off with `prefers-reduced-motion` (Reveal already handles it).
- App screens, slides and the Before image are images (`img / …` layers in Figma), shown with `next/image`.
  They are not UI to rebuild.
- Build one section at a time and stop for review, as in CLAUDE.md.

## Nagwa Design System: what is different

Page: `/work/nagwa-design-system`, layout `components/case-study/system/SystemCaseStudyLayout.tsx`
(Figma "Case study · Nagwa Design System", desktop 114:23, mobile 196:14475).

- **Hero clouds** (the one new animation): white clouds along the bottom of the hero drift right → left, forever.
  Two copies side by side in a `w-max` row, `translate: 0 → -50%`, **60s linear infinite** (`--animate-clouds` +
  `@keyframes clouds` in `globals.css`). Only `motion-safe:` animates, so reduced motion is static.
  Decorative: `aria-hidden`, `alt=""`.
  Known gap: it moves for more than 5s, so WCAG 2.2.2 wants a pause control. Figma has none; not added (ask Ibrahim).
- **Chapter bands** (pink, blue, green): the background shapes are decoration only (`aria-hidden`,
  `pointer-events-none`, low opacity), static.
- **In the product (mobile)**: the five phones are a horizontal carousel with `scroll-snap` (`snap-x snap-mandatory`,
  `snap-start`). The scroller is a focusable `ol` (`tabIndex=0`, `aria-label`) so the keyboard can scroll it, and the
  page itself never scrolls sideways. On desktop it is a plain row with chevrons between the steps.
- **Icons "Scale" row** scrolls sideways inside its card on phones (same focusable-scroller pattern).
- Stagger as elsewhere: cards `delay={i * 120}`; wider grids use `(i % columns) * 120`.
- Everything else reuses `Reveal`, `ProjectCard` (next project: Remontada), `SiteHeader`, `CatCompanion`, `Contact`.
