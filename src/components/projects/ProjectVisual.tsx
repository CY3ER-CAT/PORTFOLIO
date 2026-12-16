import Image from "next/image";
import type { Project } from "@/types";
import { ProjectEmblem } from "./ProjectEmblem";

/** Real screenshot when the repository publishes one; otherwise the procedural emblem. */
export function ProjectVisual({ project, sizes = "(min-width: 1024px) 33vw, 100vw", priority = false }: { project: Project; sizes?: string; priority?: boolean }) {
  if (!project.image) return <ProjectEmblem project={project} />;
  return (
    <>
      <Image
        src={project.image}
        alt={project.imageAlt ?? `Screenshot of ${project.title}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-void/20" />
    </>
  );
}
