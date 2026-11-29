import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Signature } from "@/components/Signature";
import { Pill } from "@/components/ui/Pill";
import { getProject, projects } from "@/lib/projects";

// /work/[slug]: one case study per project. In the App Router a folder
// named [slug] is a dynamic route: /work/remontada gives slug "remontada".
//
// Until a case study is designed, its page is a simple, calm placeholder
// (CLAUDE.md). generateStaticParams builds both pages ahead of time.

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? `${project.name} — Ibrahim Gamal` : "Not found" };
}

// The page itself doesn't read the URL, so its shell (sky + signature)
// shows instantly. The part that needs `params` is wrapped in <Suspense>,
// as Next.js 16 asks (Cache Components): it streams in right after, and for
// the two prebuilt slugs it's already in the HTML.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-sky-top via-sky-mid via-40% to-sky-bottom">
      <header className="mx-auto w-full max-w-[1120px] px-5 pt-9 md:px-10 md:pt-7 xl:px-0">
        <Signature />
      </header>

      <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-5 py-20 md:px-10 xl:px-0">
        <Suspense fallback={null}>
          <CaseStudyContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <p className="font-mono text-[13px] leading-normal text-muted">
          {project.meta}
        </p>
        <h1 className="mt-3 max-w-[800px] font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
          {project.name}
        </h1>
        <p className="mt-5 max-w-[560px] text-lg leading-normal text-muted md:text-xl">
          This case study is still being written. Come back soon, or say hello in
          the meantime.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Pill href="/#work" variant="primary">
            Back to work
          </Pill>
          <Pill href="/#contact">Get in touch</Pill>
        </div>
    </>
  );
}
