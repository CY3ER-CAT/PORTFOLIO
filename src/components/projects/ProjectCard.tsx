"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "./ProjectVisual";
import { StatusBadge } from "./ProjectDetail";
import { accentHex, cn } from "@/utils";

type Props = {
  project: Project;
  onOpen: (p: Project) => void;
  interactive?: boolean;
  className?: string;
  tabIndex?: number;
};

/** Perspective card with magnetic tilt, pointer-tracked glare and neon border. */
export function ProjectCard({ project, onOpen, interactive = true, className, tabIndex }: Props) {
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.09), transparent 45%)`;
  const accent = accentHex[project.accent];

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!interactive || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 14);
    rx.set(-(py - 0.5) * 14);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", ["--accent" as string]: accent }}
      className={cn("neon-border group relative flex h-full flex-col overflow-hidden rounded-xl bg-panel/80", className)}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ background: glare }} />
      <div className="relative aspect-[5/3] overflow-hidden border-b border-line/60 bg-void">
        <div className="relative h-full w-full transition-transform duration-700 group-hover:scale-110">
          <ProjectVisual project={project} />
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          <StatusBadge project={project} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5" style={{ transform: "translateZ(40px)" }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: accent }}>
          {project.category}
        </p>
        <h3 className="font-head text-xl font-bold uppercase leading-tight tracking-tight">
          {project.title}
          <span className="mt-0.5 block text-sm font-medium normal-case tracking-normal text-muted">{project.tagline}</span>
        </h3>
        <p className="line-clamp-3 text-sm text-muted">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Stack">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded border border-line/70 px-1.5 py-0.5 font-mono text-[10px] text-muted">
              {s}
            </li>
          ))}
          {project.stack.length > 4 && <li className="px-1 font-mono text-[10px] text-faint">+{project.stack.length - 4}</li>}
        </ul>
        <div className="flex items-center justify-between border-t border-line/60 pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            tabIndex={tabIndex}
            className="inline-flex items-center gap-1.5 font-head text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:text-cyan"
            data-cursor-label="Open"
            aria-label={`Open details for ${project.title}`}
          >
            Details <ArrowUpRight size={14} aria-hidden />
          </button>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={tabIndex}
              className="text-muted hover:text-cyan"
              aria-label={`${project.title} repository on GitHub`}
            >
              <GithubIcon size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
