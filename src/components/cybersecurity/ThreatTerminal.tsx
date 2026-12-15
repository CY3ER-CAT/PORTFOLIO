"use client";

import { useEffect, useRef, useState } from "react";
import { simulatedLogTemplates } from "@/data/security";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { seeded } from "@/utils";

function makeLine(rand: () => number) {
  const t = simulatedLogTemplates[Math.floor(rand() * simulatedLogTemplates.length)];
  return t.replace(/\{n\}/g, String(1 + Math.floor(rand() * 9))).replace(/\{k\}/g, String(10 + Math.floor(rand() * 89)));
}

/** Terminal panel streaming SIMULATED events. Deterministic seed keeps SSR stable. */
export function ThreatTerminal() {
  const { reducedMotion } = useExperience();
  const rand = useRef(seeded(42));
  const [lines, setLines] = useState<string[]>(() => {
    const r = seeded(7);
    return Array.from({ length: 7 }, () => makeLine(r));
  });
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const id = setInterval(() => setLines((l) => [...l.slice(-9), makeLine(rand.current)]), 1400);
    return () => clearInterval(id);
  }, [inView, reducedMotion]);

  return (
    <div ref={box} className="glass hud flex h-full flex-col overflow-hidden font-mono text-[11px] sm:text-xs">
      <div className="flex items-center justify-between border-b border-line/60 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-alert" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-ok" />
        </span>
        <span className="text-faint">cy3er@soc-sim:~$ tail -f events.log</span>
        <span className="rounded border border-alert/40 px-1.5 text-[9px] uppercase tracking-widest text-alert">Simulated</span>
      </div>
      <div className="flex-1 space-y-1.5 p-4" aria-live="off" aria-label="Simulated security event log">
        {lines.map((l, i) => (
          <p key={`${i}-${l}`} className={i === lines.length - 1 ? "text-cyan" : "text-muted"}>
            {l}
          </p>
        ))}
        <p className="text-ok">
          $ <span className="animate-flicker">█</span>
        </p>
      </div>
    </div>
  );
}
