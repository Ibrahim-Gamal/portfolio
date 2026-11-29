// Home page ("/"). In the App Router, app/page.tsx is the route for "/".
// Each section moves into its own component in components/ as we build it.
import { Hero } from "@/components/Hero";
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
        <section id="logos" aria-labelledby="logos-title">
          <h2 id="logos-title">Logos marquee</h2>
        </section>

        {/* 4. Selected work */}
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
        </section>

        {/* 5. About */}
        <section id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
        </section>

        {/* 6. Experience */}
        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
        </section>

        {/* 7. Know more about me */}
        <section id="more" aria-labelledby="more-title">
          <h2 id="more-title">Know more about me</h2>
        </section>
      </main>

      {/* 8. Contact (night sky) + footer */}
      <footer id="contact">
        <section aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
        </section>
      </footer>
    </div>
  );
}
