import type { CSSProperties } from "react";
import { CaseStudyMeta } from "@/components/case-study/CaseStudyMeta";
import { ChapterBand } from "@/components/case-study/system/ChapterBand";
import {
  SystemContext,
  SystemPrinciples,
  SystemProblem,
} from "@/components/case-study/system/SystemIntro";
import { SystemAnatomy } from "@/components/case-study/system/SystemAnatomy";
import { SystemBento } from "@/components/case-study/system/SystemBento";
import { SystemButtonDocs } from "@/components/case-study/system/SystemButtonDocs";
import { SystemColour } from "@/components/case-study/system/SystemColour";
import { SystemHero } from "@/components/case-study/system/SystemHero";
import { SystemFigmaToCode } from "@/components/case-study/system/SystemFigmaToCode";
import { SystemIcons } from "@/components/case-study/system/SystemIcons";
import { SystemLayoutScale } from "@/components/case-study/system/SystemLayoutScale";
import { SystemMap } from "@/components/case-study/system/SystemMap";
import { SystemProducts } from "@/components/case-study/system/SystemProducts";
import { SystemWebsite } from "@/components/case-study/system/SystemWebsite";
import { SystemCode } from "@/components/case-study/system/SystemCode";
import { SystemMigration } from "@/components/case-study/system/SystemMigration";
import { SystemLanded, SystemReflection } from "@/components/case-study/system/SystemReflection";
import { SystemStatement } from "@/components/case-study/system/SystemStatement";
import { SystemTypography } from "@/components/case-study/system/SystemTypography";
import { CaseStudyNext } from "@/components/case-study/CaseStudyNext";
import { CatCompanion } from "@/components/CatCompanion";
import { Contact } from "@/components/Contact";
import { SiteHeader } from "@/components/SiteHeader";
import type { SystemCaseStudy } from "@/lib/nagwa-design-system";

// Case study page for a design system (Nagwa Design System). Same shell as the
// product layout (CaseStudyLayout.tsx): the shared header, the night-sky
// Contact and the peeking cat. The project's colours are set once here as CSS
// variables (--cs-accent, --cs-pink, --cs-blue, --cs-green, ...), so every
// section can use them (bg-(--cs-pink), ...).
//
// Sections are in the same order as the Figma case study page.
export function SystemCaseStudyLayout({ study }: { study: SystemCaseStudy }) {
  return (
    <div
      className="relative"
      style={
        { "--cs-accent": study.accent, ...study.tokens } as CSSProperties
      }
    >
      <SiteHeader base="/" />

      <main>
        <SystemHero study={study} />
        <SystemStatement study={study} />
        <CaseStudyMeta study={study} wideFirst />
        <SystemContext study={study} />
        <SystemProblem study={study} />
        <SystemPrinciples study={study} />
        <ChapterBand chapter={1} />
        <SystemColour study={study} />
        <SystemTypography study={study} />
        <SystemLayoutScale />
        <SystemIcons />
        <ChapterBand chapter={2} />
        <SystemMap />
        <SystemAnatomy />
        <SystemBento />
        <SystemButtonDocs />
        <SystemProducts />
        <SystemWebsite />
        <ChapterBand chapter={3} />
        <SystemMigration />
        <SystemCode />
        <SystemFigmaToCode />
        <SystemLanded />
        <SystemReflection />
        <CaseStudyNext study={study} />
      </main>

      <Contact base="/" />
      <CatCompanion />
    </div>
  );
}
