import { ExternalLink, GitCommitHorizontal, Info, Lock, Tag } from "lucide-react";
import type { Project } from "@/types";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { accentHex, formatDate } from "@/utils";

export function StatusBadge({ project }: { project: Project }) {
  return project.status === "public" ? (
    <span className="chip !text-ok" title="Public repository verified">
      <span className="h-1.5 w-1.5 rounded-full bg-ok" /> Public repo
    </span>
  ) : (
    <span className="chip !text-alert" title="No public repository found">
      <Lock size={11} aria-hidden /> Repo not public
    </span>
  );
}

/** Full project dossier — shared by the modal and the /projects/[slug] page. */
export function ProjectDetail({ project, headingLevel = 2 }: { project: Project; headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  const accent = accentHex[project.accent];
  return (
    <article className="flex flex-col gap-8">
      <div className="relative aspect-[5/3] overflow-hidden rounded-lg border border-line bg-void sm:aspect-[2/1]">
        <ProjectVisual project={project} sizes="(min-width: 768px) 768px, 100vw" />
        <div className="scanlines pointer-events-none absolute inset-0" />
      </div>

      <header>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="chip" style={{ color: accent, borderColor: `${accent}55` }}>
            <Tag size={11} aria-hidden /> {project.category}
          </span>
          <StatusBadge project={project} />
          {project.release && <span className="chip">{project.release}</span>}
          {project.lastCommit && (
            <span className="chip" title="Latest commit on main at time of verification">
              <GitCommitHorizontal size={12} aria-hidden /> {formatDate(project.lastCommit)}
            </span>
          )}
        </div>
        <H className="font-head text-3xl font-bold uppercase tracking-tight sm:text-4xl">{project.title}</H>
        <p className="mt-1 font-head text-lg tracking-wide" style={{ color: accent }}>
          {project.tagline}
        </p>
      </header>

      <p className="text-base leading-relaxed text-ink/90 sm:text-lg">{project.description}</p>

      {project.highlights.length > 0 && (
        <section aria-label="Key capabilities">
          <h3 className="label-mono mb-4">{"// Key capabilities"}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-md border border-line/70 bg-panel/50 p-3 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: accent }} />
                {h}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="Technology stack">
        <h3 className="label-mono mb-4">{"// Stack"}</h3>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="chip !text-ink">
              {s}
            </li>
          ))}
        </ul>
      </section>

      {project.notes?.length ? (
        <p className="flex gap-3 rounded-md border border-purple/30 bg-purple/5 p-4 text-sm text-muted">
          <Info size={16} className="mt-0.5 shrink-0 text-purple" aria-hidden />
          <span>{project.notes.join(" ")}</span>
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-cursor-label="Repo">
            <GithubIcon size={16} /> View repository
          </a>
        ) : (
          <span className="btn btn-ghost pointer-events-none opacity-60">
            <Lock size={15} aria-hidden /> Source not public yet
          </span>
        )}
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <ExternalLink size={16} aria-hidden /> Live demo
          </a>
        ) : (
          <span className="self-center font-mono text-xs text-faint">No public deployment</span>
        )}
      </div>
    </article>
  );
}
