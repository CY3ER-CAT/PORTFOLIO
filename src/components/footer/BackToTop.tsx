"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  return (
    <button type="button" onClick={() => scrollTo(0)} className="group flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted hover:text-cyan" data-cursor-label="Up">
      Return to top
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden border border-line group-hover:border-cyan">
        <ArrowUp size={16} className="transition-transform duration-500 group-hover:-translate-y-10" aria-hidden />
        <ArrowUp size={16} className="absolute translate-y-10 transition-transform duration-500 group-hover:translate-y-0" aria-hidden />
      </span>
    </button>
  );
}
