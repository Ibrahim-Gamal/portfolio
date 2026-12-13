import type { CSSProperties } from "react";
import { CatCompanion } from "@/components/CatCompanion";
import { Contact } from "@/components/Contact";
import { SiteHeader } from "@/components/SiteHeader";
import { fontVariables } from "./fonts";
import { NovastaxBrief } from "./NovastaxBrief";
import { NovastaxHero } from "./NovastaxHero";
import { NovastaxEveryScreen } from "./NovastaxEveryScreen";
import { NovastaxIdentity } from "./NovastaxIdentity";
import { NovastaxLanguages } from "./NovastaxLanguages";
import { NovastaxMeta } from "./NovastaxMeta";
import { NovastaxBooks } from "./NovastaxBooks";
import { NovastaxSnap } from "./NovastaxSnap";
import { NovastaxPayments } from "./NovastaxPayments";
import { NovastaxTurning } from "./NovastaxTurning";
import { NovastaxWall } from "./NovastaxWall";
import { NovastaxReflection } from "./NovastaxReflection";
import { CaseStudyNext } from "@/components/case-study/CaseStudyNext";

// NovaStax case study page. Its brand colours are CSS variables set on the
// page root only (so nothing leaks to the other pages), and its fonts are
// loaded by fonts.ts only for this page. Sections follow the Figma frame
// ("Case study · NovaStax").
const TOKENS = {
  "--nx-navy-950": "#101f38",
  "--nx-navy-900": "#182d50",
  "--nx-navy-800": "#1f3760",
  "--nx-gold": "#e8b84f",
  "--nx-gold-100": "#fcf0d6",
  "--nx-cream": "#fbf9f5",
  "--nx-cream-100": "#f5f2eb",
  "--nx-line": "#e8e3d9",
  "--nx-grey": "#5c6b85",
} as CSSProperties;

export function NovastaxLayout() {
  return (
    <div className={`${fontVariables} relative bg-(--nx-cream)`} style={TOKENS}>
      <SiteHeader base="/" />
      <main>
        <NovastaxHero />
        <NovastaxMeta />
        <NovastaxBrief />
        <NovastaxTurning />
        <NovastaxSnap />
        <NovastaxBooks />
        <NovastaxIdentity />
        <NovastaxEveryScreen />
        <NovastaxLanguages />
        <NovastaxPayments />
        <NovastaxWall />
        <NovastaxReflection />
        <CaseStudyNext
          study={{ next: { slug: "nagwa-design-system", client: "Nagwa" } }}
          className="px-5 pt-14 pb-[69px] md:px-10 md:py-24"
        />
      </main>
      <Contact base="/" />
      <CatCompanion />
    </div>
  );
}
