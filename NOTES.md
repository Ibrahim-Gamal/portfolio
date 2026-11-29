# Session notes

How the next session picks up. Newest session on top.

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
- Delicate Journal font file: still needed in `/app/fonts` (or `/public/fonts`) to replace Sacramento.
- Should the old `README.md` from the starter be replaced with a short project README?

### Setup on another computer
1. Install Node.js LTS and Git (`winget install --id OpenJS.NodeJS.LTS -e`, `winget install --id Git.Git -e`).
2. Clone or copy the repo, then run `npm install` in the project folder.
3. `npm run dev` and open http://localhost:3000.
- Note: `LayoutProps` type errors before the first `npm run dev` are normal; Next generates those types when it runs.
