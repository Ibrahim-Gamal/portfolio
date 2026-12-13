# Ibrahim Gamal — Portfolio

Personal portfolio for Ibrahim Gamal, Senior UI/UX Designer / Design Engineer at Nagwa (Cairo).
The site should feel **calm and quietly playful** (sky, blue, a small cat) while staying
**professional** for recruiters and senior people who visit. Personality lives in the atmosphere
and small details, never in loud copy.

This is a personal portfolio only (no freelance services, no pricing, no "book a call").
It will not go live until the first case studies are done. Do not connect a custom domain
or share preview links unless Ibrahim asks.

## Working with Ibrahim

- He has a CS background and writes HTML/CSS/JS at work, but is new to Next.js and React.
  Explain decisions briefly in plain words as you go, so he learns while building.
- Build one section at a time. After each section: run the dev server, compare with the
  Figma design, and stop for his review before moving on.
- Do not add libraries beyond the stack below without asking first.
- Commit after each finished step with a clear message.
- At the end of every session, update `NOTES.md` with: what was done, what's next, and any
  open questions. He works from more than one computer, and this file is how the next
  session picks up.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4, with design tokens defined as CSS variables (see Tokens) and mapped in `@theme`
- Fonts via `next/font`: Bricolage Grotesque, Geist, Geist Mono (Google); the signature font
  via `next/font/local` (see Typography)
- `lucide-react` for all icons (see Icons)
- Motion is plain CSS transitions/keyframes + `IntersectionObserver` (see `components/Reveal.tsx`);
  no animation library
- `@lottiefiles/dotlottie-react` later, for the cat (dotLottie file to be chosen)
- `next/image` for all images; deploy on Vercel

## Figma (source of truth for the design)

- File: https://www.figma.com/design/rF4XQpdoQ2ozkQR0U4jsJK/Portfolio
- Page "Home":
  - `Home — Desktop` (node 12:2): the approved Home page, 1440px wide
  - `Project cover` (node 33:2238): component for project cards (Browser / Phone / Illustration variants, "Show hover" state)
  - `Cat companion` (node 19:28): cat states and how the cat moves through the page
- Page "Drafts": old explorations. Ignore unless asked.
- Use the Figma MCP (`get_design_context`, `get_screenshot`) on these nodes. Figma output is a
  reference: adapt it to our tokens and components instead of pasting absolute positions.
- The Figma "Tokens" variable collection is older than the final design. Use the values below.

## Tokens

```
--color-brand:        #176FD0   /* Ibrahim's brand blue */
--color-brand-strong: #0F4F99
--color-ink:          #0E1A2B   /* main text, dark borders */
--color-muted:        #55657D   /* secondary text */
--color-line:         #DCE6F3   /* dividers, light borders */
--color-bg:           #F6F9FD   /* page background */
--color-surface:      #FFFFFF
--color-accent:       #D4FF3A   /* small accent (the project card hover arrow is white, not accent) */

/* Sky (hero, afternoon) */
--sky-top: #AFD5FA;  --sky-mid: #E1EEFC;  --sky-bottom: #F6F9FD;
/* Night (contact/footer) */
--night-1: #1B3F7A;  --night-2: #0E1F45;  --night-3: #0A1530;
```

Radii: cards 28px, pills 999px, browser frame 14px. Pill buttons have a 1.5px ink border.

## Typography

- Headings: Bricolage Grotesque (SemiBold), tight letter spacing (about -2% to -4%)
- Body: Geist (Regular / Medium)
- Small labels and meta: Geist Mono, **sentence case** (no all-caps text anywhere on the site)
- Signature in the header ("ibrahim gamal"): **Delicate Journal**, loaded with `next/font/local`
  once Ibrahim adds the font file to `/public/fonts` or `/app/fonts`. Until then use Sacramento
  (Google) as a placeholder.

## Icons

- Every icon comes from Lucide (`lucide-react`). Never type arrow characters like "↗" as text,
  because each font draws them differently.
- Use `absoluteStrokeWidth` with `strokeWidth={1.5}`, so the stroke is 1.5px at every size and
  matches the 1.5px pill borders.
- The arrow used on buttons and links is `ArrowUpRight`. Size it close to the text it sits next
  to (about 16px next to 15–16px text, about 30px next to the large "Know more" links).
- In Figma, icons are layers named `Icon / <name> (Lucide)`.

## Home page sections (in order)

1. **Nav**: signature on the left; Work, About, Experience; "Resume ↗" pill on the right with the
   sleeping cat sitting on it (64px wide).
2. **Hero** (centered, sky gradient with soft blurred clouds): round photo with white ring,
   tag "Senior UI/UX Designer · Design Engineer at Nagwa", headline
   "Designing is how I spend my days, and most of my nights." ("nights." in brand blue),
   subline, two pills: "View my work" (primary) and "Get in touch".
3. **Logos marquee**: "Places I've designed for", one slow row of company logos.
4. **Selected work**: two Project cover cards side by side (one column on mobile), then
   "More case studies are on the way."
5. **About**: two columns, short professional paragraph.
6. **Experience**: simple list with dividers (company, role, years).
7. **Know more about me**: LinkedIn, Behance, Resume, Email in large type with ↗.
8. **Contact** (night sky, stars, moon): "Let's talk.", one line, email pill + "Download resume";
   columns Navigate / Elsewhere / Based in (Cairo, Egypt + live local time); divider with the
   sleeping cat; footer: small cloud-cat logo, © 2026 Ibrahim Gamal,
   "Designed and built by me, mostly at night."

Mobile is not designed in Figma yet: design it in code, keep it calm, check with Ibrahim.

## Behaviour and motion

- **Sky by time of day**: the hero sky follows the current time in Africa/Cairo
  (morning, afternoon, sunset, night palettes). Subtle, never distracting.
- **"nights."** may hint at the night sky on hover (small, optional).
- **Logos marquee**: very slow loop (about 40s), logos in full colour, pauses on hover,
  edges fade out.
- **Project cards**: mockup only by default. On hover the card lifts slightly, the mockup scales
  up a touch, and a gradient with meta, title and "View project ↗" (white arrow) fades in. Keyboard focus
  shows the same state.
- **Cat companion**:
  - While the hero is in view, the cat sleeps on the Resume button (64px).
  - After scrolling past the hero, that cat leaves and the same cat peeks in from the bottom
    right edge of the screen (84px) and stays there. There is no close button.
  - It must never cover content or block clicks on anything else, stays smaller on mobile,
    and is decorative (`aria-hidden`).
  - Stroke widths scale with the cat; eye strokes never go below 1px.
  - Final art will be a dotLottie file; until then use the SVG states from Figma.

## Accessibility (non-negotiable)

- WCAG AA contrast for all text, including text on the sky and night backgrounds
- Semantic HTML, one `h1`, logical heading order, visible focus styles, full keyboard support
- `prefers-reduced-motion`: no marquee movement, no cat animation, no parallax; everything static
- Meaningful `alt` text for real images; decorative art hidden from screen readers

## Content rules

- Only real facts. Never invent metrics, research, testimonials, clients or dates.
- Experience (source: LinkedIn): Nagwa, Senior UI/UX Designer, 2025 to present;
  Coduture, Product Designer (part-time), 2024 to 2025; Senior Code, Mid-Senior Product Designer,
  2024 to 2025; FoxForces, Product Designer (part-time), 2024; Graviton Ventures, Product Designer,
  2023 to 2024; Sequel Solutions, UI/UX Designer (part-time), 2022 to 2023.

## Links

- Email: ibrahimgamaluiux@gmail.com
- LinkedIn: https://www.linkedin.com/in/ibrahim--gamal/
- Behance: https://www.behance.net/ibrahim-gamal
- Dribbble: https://dribbble.com/1IbrahimGamal
- Resume (permanent link): https://drive.google.com/file/d/1wqu3NFR_PLTC8j8Tnt5pTHGXXKqV4b9q/view?usp=drive_link

## Routes

- `/` Home
- `/work/nagwa-design-system` (case study, first to be designed)
- `/work/remontada` (case study, second)
- Until a case study is designed, its page is a simple, calm placeholder.
- Case studies share one layout (hero, meta, problem, decisions, what got hard, what landed,
  what I'd do differently, next project), with a few per-project tokens (accent, hero background).
