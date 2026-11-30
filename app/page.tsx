// Home page ("/"). In the App Router, app/page.tsx is the route for "/".
// Each section is its own component in components/, in the order from
// CLAUDE.md.
import { About } from "@/components/About";
import { CatCompanion } from "@/components/CatCompanion";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { KnowMore } from "@/components/KnowMore";
import { LogosMarquee } from "@/components/LogosMarquee";
import { SelectedWork } from "@/components/SelectedWork";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="relative">
      {/* 1. Nav (floats over the hero sky) */}
      <SiteHeader />

      <main>
        {/* 2. Hero: holds the page's only h1 */}
        <Hero />
        {/* 3. Logos marquee */}
        <LogosMarquee />
        {/* 4. Selected work */}
        <SelectedWork />
        {/* 5. About */}
        <About />
        {/* 6. Experience */}
        <Experience />
        {/* 7. Know more about me */}
        <KnowMore />
      </main>

      {/* 8. Contact (night sky) + footer */}
      <Contact />

      {/* Peeks in from the bottom right after the hero */}
      <CatCompanion />
    </div>
  );
}
