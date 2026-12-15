"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, GalleryHorizontal, LayoutGrid } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { cardIn, EASE_CINE, stagger } from "@/animations/variants";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { cn } from "@/utils";

function Carousel({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  const [index, setIndex] = useState(0);
  const { reducedMotion } = useExperience();
  const start = useRef<number | null>(null);
  const i = Math.min(index, items.length - 1);
  const go = useCallback((d: number) => setIndex((v) => (Math.min(v, items.length - 1) + d + items.length) % items.length), [items.length]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        className="relative mx-auto h-[600px] touch-pan-y [perspective:1600px] sm:h-[620px]"
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        {items.map((p, k) => {
          let off = k - i;
          if (off > items.length / 2) off -= items.length;
          if (off < -items.length / 2) off += items.length;
          const abs = Math.abs(off);
          return (
            <motion.div
              key={p.slug}
              className="absolute left-1/2 top-0 w-[min(84vw,380px)]"
              style={{ zIndex: 20 - abs, x: "-50%", transformStyle: "preserve-3d" }}
              animate={{
                translateX: `${off * 62}%`,
                rotateY: off * -32,
                z: -abs * 180,
                opacity: abs > 2 ? 0 : 1 - abs * 0.25,
                filter: abs ? "brightness(0.55) saturate(0.7)" : "brightness(1)",
              }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.8, ease: EASE_CINE }}
              aria-hidden={abs !== 0}
              onClick={() => abs !== 0 && setIndex(k)}
            >
              <ProjectCard project={p} onOpen={onOpen} interactive={abs === 0} tabIndex={abs === 0 ? 0 : -1} />
            </motion.div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center border border-line text-ink hover:border-cyan hover:text-cyan" aria-label="Previous project">
          <ChevronLeft size={18} />
        </button>
        <p className="min-w-24 text-center font-mono text-xs text-muted" aria-live="polite">
          <span className="text-cyan">{String(i + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
          <span className="sr-only">: {items[i]?.title}</span>
        </p>
        <button type="button" onClick={() => go(1)} className="grid h-11 w-11 place-items-center border border-line text-ink hover:border-cyan hover:text-cyan" aria-label="Next project">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [view, setView] = useState<"carousel" | "grid">("carousel");
  const [open, setOpen] = useState<Project | null>(null);
  const items = useMemo(() => projects.filter((p) => filter === "All" || p.category === filter), [filter]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          index="04"
          kicker="Archive // Builds"
          title="Projects that"
          accent="defend & decide."
          description="Security platforms and AI systems built end to end. Every repository link is verified; nothing here is a mock-up, and projects without public source say so."
        />

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  "border px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors",
                  filter === c ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-muted hover:text-ink",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex border border-line" role="group" aria-label="Layout">
            {(["carousel", "grid"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={cn("grid h-9 w-10 place-items-center", view === v ? "bg-cyan/15 text-cyan" : "text-muted")}
                aria-label={v === "carousel" ? "3D carousel view" : "Grid view"}
              >
                {v === "carousel" ? <GalleryHorizontal size={16} /> : <LayoutGrid size={16} />}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "carousel" ? (
            <motion.div key={`c-${filter}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Carousel items={items} onOpen={setOpen} />
            </motion.div>
          ) : (
            <motion.ul
              key={`g-${filter}`}
              variants={stagger(0.06)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="grid gap-6 [perspective:1400px] sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((p) => (
                <motion.li key={p.slug} variants={cardIn}>
                  <ProjectCard project={p} onOpen={setOpen} />
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <ProjectModal project={open} onClose={close} />
    </section>
  );
}
