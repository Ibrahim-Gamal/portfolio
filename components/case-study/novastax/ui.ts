// Shared class strings for the NovaStax page (all colours are the page's own
// tokens, set as CSS variables on the page root in NovastaxLayout.tsx).
export const T = {
  title: "font-[family-name:var(--font-gloock)] font-normal",
  text: "font-[family-name:var(--font-hanken)]",
  ar: "font-[family-name:var(--font-alexandria)]",
  arTitle: "font-[family-name:var(--font-arabic-title)]",
  eyebrow: "font-mono text-[13px] leading-[normal]",
} as const;
// Same column as the rest of the site: 1120px, 20px / 40px side padding.
export const WRAP = "mx-auto w-full max-w-[1120px] px-5 md:px-10 xl:px-0";
