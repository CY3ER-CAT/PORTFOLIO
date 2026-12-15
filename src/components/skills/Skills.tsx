"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { MousePointerClick, Orbit } from "lucide-react";
import { skills, skillCategories, projectsUsingSkill, maxSkillUsage } from "@/data/skills";
import { profile } from "@/data/profile";
import type { SkillCategory } from "@/types";
import { use3D } from "@/components/providers/ExperienceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SceneGate } from "@/components/ui/SceneGate";
import { TechSphereScene } from "@/three/scenes/lazy";
import { CATEGORY_COLORS } from "@/three/scenes/categoryColors";
import { EASE_CINE } from "@/animations/variants";
import { cn } from "@/utils";

function SphereFallback({ filter, onSelect }: { filter: "All" | SkillCategory; onSelect: (n: string) => void }) {
  return (
    <div className="flex h-full flex-wrap content-center items-center justify-center gap-2 p-6">
      {skills.map((s, i) => {
        const on = filter === "All" || s.category === filter;
        return (
          <button
            key={s.name}
            type="button"
            onClick={() => onSelect(s.name)}
            className="animate-float rounded-md border bg-void/70 px-2 py-1 font-mono text-[11px] transition-opacity"
            style={{
              borderColor: `${CATEGORY_COLORS[s.category]}66`,
              opacity: on ? 1 : 0.25,
              animationDelay: `${(i % 7) * 0.4}s`,
            }}
          >
            <span className="mr-1 font-bold" style={{ color: CATEGORY_COLORS[s.category] }}>
              {s.short}
            </span>
            {s.name}
          </button>
        );
      })}
    </div>
  );
}

export function Skills() {
  const { tier, reducedMotion } = use3D();
  const [filter, setFilter] = useState<"All" | SkillCategory>("All");
  const [selected, setSelected] = useState<string | null>("Python");

  const visibleSkills = useMemo(() => skills.filter((s) => filter === "All" || s.category === filter), [filter]);
  const sel = skills.find((s) => s.name === selected) ?? null;
  const selProjects = sel ? projectsUsingSkill(sel) : [];

  return (
    <section id="skills" aria-labelledby="skills-title" className="section overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          id="skills-title"
          index="03"
          kicker="Arsenal // Tech universe"
          title="Skills &"
          accent="technologies."
          description="A living map of the tools I build with. Drag the sphere, pick a category, and inspect a node to see which showcased projects actually use it."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* 3D universe */}
          <div className="glass hud hud-corners relative h-[440px] sm:h-[540px]">
            <SceneGate
              className="h-full w-full"
              fallback={<SphereFallback filter={filter} onSelect={setSelected} />}
            >
              {(visible) => (
                <TechSphereScene
                  skills={skills}
                  filter={filter}
                  selected={selected}
                  onSelect={setSelected}
                  tier={tier}
                  visible={visible}
                  reducedMotion={reducedMotion}
                />
              )}
            </SceneGate>
            <p className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-faint">
              <Orbit size={12} aria-hidden /> Drag to orbit · Click a node
            </p>
          </div>

          {/* Controls + cards */}
          <div className="flex flex-col gap-6">
            <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2">
              <LayoutGroup id="skill-tabs">
                {skillCategories.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    type="button"
                    aria-selected={filter === c}
                    onClick={() => setFilter(c)}
                    className={cn(
                      "relative px-3.5 py-2 font-head text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                      filter === c ? "text-void" : "text-muted hover:text-ink",
                    )}
                  >
                    {filter === c && (
                      <motion.span
                        layoutId="skill-tab"
                        className="absolute inset-0 -z-0 bg-cyan"
                        style={{ clipPath: "polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </LayoutGroup>
            </div>

            <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label={`${filter} skills`}>
              <AnimatePresence mode="popLayout">
                {visibleSkills.map((s) => {
                  const n = projectsUsingSkill(s).length;
                  const color = CATEGORY_COLORS[s.category];
                  const isSel = selected === s.name;
                  return (
                    <motion.li
                      key={s.name}
                      layout
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.4, ease: EASE_CINE }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(s.name)}
                        aria-pressed={isSel}
                        className={cn(
                          "neon-border group relative flex h-full w-full flex-col gap-3 rounded-lg bg-panel/70 p-3.5 text-left transition-transform duration-300 hover:-translate-y-1",
                          isSel && "bg-panel",
                        )}
                        style={isSel ? { boxShadow: `0 0 0 1px ${color}, 0 0 28px -6px ${color}` } : undefined}
                      >
                        <span className="flex items-center justify-between">
                          <span
                            className="grid h-9 w-9 place-items-center rounded-md font-mono text-[11px] font-bold"
                            style={{ color, background: `${color}14`, boxShadow: `inset 0 0 0 1px ${color}55` }}
                          >
                            {s.short}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-faint">{s.category}</span>
                        </span>
                        <span className="font-head text-sm font-semibold leading-tight text-ink">{s.name}</span>
                        <span className="mt-auto block">
                          <span className="block h-1 overflow-hidden bg-line/60">
                            <span
                              className="block h-full transition-[width] duration-700"
                              style={{
                                width: `${n ? Math.max(8, (n / maxSkillUsage) * 100) : 0}%`,
                                background: color,
                                boxShadow: `0 0 8px ${color}`,
                              }}
                            />
                          </span>
                          <span className="mt-1 block font-mono text-[9px] text-faint">
                            {n ? `in ${n} showcased project${n > 1 ? "s" : ""}` : "practice & coursework"}
                          </span>
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </motion.ul>

            <AnimatePresence mode="wait">
              {sel && (
                <motion.div
                  key={sel.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="glass hud p-5"
                  aria-live="polite"
                >
                  <p className="label-mono flex items-center gap-2" style={{ color: CATEGORY_COLORS[sel.category] }}>
                    <MousePointerClick size={12} aria-hidden /> Node inspector
                  </p>
                  <p className="mt-2 font-head text-xl font-bold">{sel.name}</p>
                  {selProjects.length ? (
                    <p className="mt-2 text-sm text-muted">
                      Used in:{" "}
                      {selProjects.map((p, i) => (
                        <span key={p.slug}>
                          <a href={`/projects/${p.slug}`} className="text-ink underline decoration-cyan/40 underline-offset-4 hover:text-cyan">
                            {p.title}
                          </a>
                          {i < selProjects.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-muted">
                      Part of my toolkit through coursework and hands-on practice
                      {sel.category === "Cybersecurity" || sel.category === "Tools"
                        ? ` — alongside ${profile.securityToolkit.slice(0, 4).join(", ")} and more.`
                        : "."}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
