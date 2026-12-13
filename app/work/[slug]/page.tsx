import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";
import { NovastaxLayout } from "@/components/case-study/novastax/NovastaxLayout";
import { SystemCaseStudyLayout } from "@/components/case-study/system/SystemCaseStudyLayout";
import { Signature } from "@/components/Signature";
import { Pill } from "@/components/ui/Pill";
import { getCaseStudy } from "@/lib/case-studies";
import { getProject, projects, type Project } from "@/lib/projects";

// /work/[slug]: one case study per project. In the App Router a folder
// named [slug] is a dynamic route: /work/remontada gives slug "remontada".
//
// A project with case study content (lib/case-studies.ts) gets the shared
// case study layout. One without it yet gets a simple, calm placeholder
// (CLAUDE.md). generateStaticParams builds every page ahead of time.

export function generateStaticParams() {
  return projects
    .filter((project) => !project.soon)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  // Description comes from the hero intro (real copy), falling back to the
  // short project description. One 1200x630 image per project in /public/og.
  const description = getCaseStudy(slug)?.hero.intro ?? project.description;
  const title = `${project.name} · Ibrahim Gamal`;
  const image = {
    url: `/og/${project.slug}.png`,
    width: 1200,
    height: 630,
    alt: `${project.name} case study preview`,
  };
  return {
    title,
    description,
    openGraph: { title, description, type: "article", images: [image] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

// Reading `params` happens inside <Suspense>, as Next.js 16 asks (Cache
// Components). For the prebuilt slugs the full page is already in the HTML.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={null}>
      <CaseStudyRoute params={params} />
    </Suspense>
  );
}

async function CaseStudyRoute({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.soon) notFound();

  if (slug === "novastax") return <NovastaxLayout />;

  const study = getCaseStudy(slug);
  if (study?.layout === "system") return <SystemCaseStudyLayout study={study} />;
  if (study) return <CaseStudyLayout study={study} />;

  return <Placeholder project={project} />;
}

function Placeholder({ project }: { project: Project }) {
  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-sky-top via-sky-mid via-40% to-sky-bottom">
      <header className="mx-auto w-full max-w-[1120px] px-5 pt-9 md:px-10 md:pt-7 xl:px-0">
        <Signature />
      </header>

      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-5 py-20 md:px-10 xl:px-0">
        <p className="font-mono text-[13px] leading-normal text-muted">
          {project.meta}
        </p>
        <h1 className="mt-3 max-w-[800px] font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
          {project.name}
        </h1>
        <p className="mt-5 max-w-[560px] text-lg leading-normal text-muted md:text-xl">
          This case study is still being written. Come back soon, or say hello
          in the meantime.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Pill href="/work" variant="primary">
            Back to work
          </Pill>
          <Pill href="/#contact">Get in touch</Pill>
        </div>
      </main>
    </div>
  );
}
