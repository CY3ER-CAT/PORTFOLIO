import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.title} — ${p.tagline}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} | ${siteConfig.brand}`, description: p.summary, url: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main id="main" className="section min-h-screen">
      <div className="mx-auto max-w-3xl">
        <Link href="/#projects" className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-cyan">
          <ArrowLeft size={14} aria-hidden /> Back to all projects
        </Link>
        <ProjectDetail project={project} headingLevel={1} />
        <Link href={`/projects/${next.slug}`} className="glass hud mt-16 flex items-center justify-between p-6 hover:text-cyan">
          <span className="label-mono">Next project</span>
          <span className="font-head text-xl font-bold">{next.title} →</span>
        </Link>
      </div>
    </main>
  );
}
