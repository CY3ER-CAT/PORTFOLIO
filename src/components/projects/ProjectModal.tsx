"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import type { Project } from "@/types";
import { ProjectDetail } from "./ProjectDetail";
import { EASE_CINE } from "@/animations/variants";

/** Accessible dialog: focus moves in, Tab is trapped, Escape closes, focus returns. */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
        >
          <button
            type="button"
            aria-label="Close project details"
            tabIndex={-1}
            className="absolute inset-0 bg-void/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} — project details`}
            className="glass relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-2xl p-6 sm:rounded-2xl sm:p-10"
            initial={{ y: 60, opacity: 0, rotateX: 12, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE_CINE }}
            style={{ transformPerspective: 1200 }}
          >
            <div className="sticky top-0 z-10 -mx-2 -mt-2 mb-4 flex justify-end gap-2">
              <a
                href={`/projects/${project.slug}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-void/80 text-muted hover:text-cyan"
                aria-label="Open full project page"
                title="Open full page"
              >
                <Maximize2 size={16} />
              </a>
              <button
                ref={closeBtn}
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-void/80 text-ink hover:border-cyan hover:text-cyan"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <ProjectDetail project={project} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
