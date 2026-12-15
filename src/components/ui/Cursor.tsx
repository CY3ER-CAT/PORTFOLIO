"use client";

import { useEffect, useRef } from "react";
import { useExperience } from "@/components/providers/ExperienceProvider";

/**
 * Glowing trailing cursor. Only active on fine pointers without reduced motion;
 * touch devices keep the native behaviour. Writes transforms directly — no re-renders.
 */
export function Cursor() {
  const { ready, coarse, reducedMotion } = useExperience();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const enabled = ready && !coarse && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const trail = { ...pos };
    let mode: "default" | "hover" | "text" = "default";
    let scale = 1;
    let visible = false;
    let raf = 0;

    const setMode = (target: Element | null) => {
      const el = target as HTMLElement | null;
      const interactive = el?.closest?.("a, button, [role='button'], [data-cursor], summary, label") as HTMLElement | null;
      const textual = el?.closest?.("input, textarea, select, [contenteditable='true']");
      const next = textual ? "text" : interactive ? "hover" : "default";
      if (label.current) label.current.textContent = interactive?.dataset.cursorLabel ?? "";
      if (next !== mode) {
        mode = next;
        ring.current!.dataset.mode = mode;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        trail.x = pos.x;
        trail.y = pos.y;
        dot.current!.style.opacity = "1";
        ring.current!.style.opacity = "1";
      }
    };
    const onOver = (e: PointerEvent) => setMode(e.target as Element);
    const onLeave = () => {
      visible = false;
      dot.current!.style.opacity = "0";
      ring.current!.style.opacity = "0";
    };
    const onDown = () => (scale = 0.8);
    const onUp = () => (scale = 1);

    const loop = () => {
      trail.x += (pos.x - trail.x) * 0.16;
      trail.y += (pos.y - trail.y) * 0.16;
      const s = (mode === "hover" ? 1.9 : mode === "text" ? 0.6 : 1) * scale;
      dot.current!.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      ring.current!.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%) scale(${s})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[300]">
      <div
        ref={ring}
        data-mode="default"
        className="group absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-cyan/70 opacity-0 transition-[border-color,background-color,border-radius,width] duration-300 will-change-transform data-[mode=hover]:border-magenta/80 data-[mode=hover]:bg-magenta/10 data-[mode=text]:w-1 data-[mode=text]:rounded-sm data-[mode=text]:bg-cyan"
        style={{ boxShadow: "0 0 18px rgb(34 230 255 / 0.35), inset 0 0 10px rgb(34 230 255 / 0.2)" }}
      >
        <span
          ref={label}
          className="font-mono text-[5px] uppercase tracking-[0.2em] text-ink opacity-0 transition-opacity group-data-[mode=hover]:opacity-100"
        />
      </div>
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan opacity-0 will-change-transform"
        style={{ boxShadow: "0 0 10px #22e6ff, 0 0 20px #22e6ff" }}
      />
    </div>
  );
}
