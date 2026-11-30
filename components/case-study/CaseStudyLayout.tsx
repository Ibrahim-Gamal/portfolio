import type { CSSProperties } from "react";
import { CaseStudyDecisions } from "@/components/case-study/CaseStudyDecisions";
import { CaseStudyHero } from "@/components/case-study/CaseStudyHero";
import { CaseStudyLanded } from "@/components/case-study/CaseStudyLanded";
import { CaseStudyMeta } from "@/components/case-study/CaseStudyMeta";
import { CaseStudyNext } from "@/components/case-study/CaseStudyNext";
import { CaseStudyProblem } from "@/components/case-study/CaseStudyProblem";
import { CaseStudyProcess } from "@/components/case-study/CaseStudyProcess";
import { CatCompanion } from "@/components/CatCompanion";
import { Contact } from "@/components/Contact";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyReflection } from "@/components/case-study/CaseStudyReflection";
import { CaseStudyScreens } from "@/components/case-study/CaseStudyScreens";
import { CaseStudyWall } from "@/components/case-study/CaseStudyWall";
import { CaseStudyVisual } from "@/components/case-study/CaseStudyVisual";
import type { CaseStudy } from "@/lib/case-studies";

// Shared case study page layout (Remontada first, Nagwa later with its own
// accent). The project's accent is set once here as --cs-accent, so every
// section can use it (bg-(--cs-accent), text-(--cs-accent), ...).
//
// Sections are in the same order as the Figma case study page.
export function CaseStudyLayout({ study }: { study: CaseStudy }) {
  return (
    <div
      className="relative"
      style={{ "--cs-accent": study.accent } as CSSProperties}
    >
      {/* Same header as Home; its links point back to the Home sections */}
      <SiteHeader base="/" />

      <main>
        <CaseStudyHero study={study} />
        <CaseStudyMeta study={study} />
        <CaseStudyProblem study={study} />
        <CaseStudyDecisions study={study} />
        <CaseStudyProcess study={study} />
        <CaseStudyVisual study={study} />
        <CaseStudyScreens study={study} />
        <CaseStudyWall study={study} />
        <CaseStudyReflection study={study} />
        <CaseStudyLanded study={study} />
        <CaseStudyNext study={study} />
      </main>

      {/* Same night sky footer as Home */}
      <Contact base="/" />

      {/* Same peeking cat as Home (uses #site-header and #contact) */}
      <CatCompanion />
    </div>
  );
}
