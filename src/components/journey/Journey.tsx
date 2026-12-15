"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Flag, FolderGit2, GraduationCap, Trophy, Medal, ExternalLink } from "lucide-react";
import { journey } from "@/data/journey";
import type { JourneyKind } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { EASE_CINE } from "@/animations/variants";
import { cn } from "@/utils";

const KIND: Record<JourneyKind, { icon: typeof Award; color: string; label: string }> = {
  education: { icon: GraduationCap, color: "#9d5cff", label: "Education" },
  certification: { icon: Award, color: "#39f5a0", label: "Certification" },
  project: { icon: FolderGit2, color: "#22e6ff", label: "Projects" },
  milestone: { icon: Flag, color: "#ff2bd6", label: "Milestone" },
  hackathon: { icon: Trophy, color: "#ff3b5c", label: "Hackathon" },
  activity: { icon: Medal, color: "#ffb547", label: "Activity" },
  learning: { icon: BookOpen, color: "#6fa8ff", label: "Learning" },
};

export function Journey() {
  const { reducedMotion } = useExperience();
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !wrap.current || !line.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 70%", scrub: true } },
      );
    }, wrap);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="journey" aria-labelledby="journey-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="journey-title"
          index="06"
          kicker="Chronicle // Timeline"
          title="Experience &"
          accent="journey."
          description="Education, certifications and build milestones. Dates are shown only where they are publicly documented."
        />

        <div ref={wrap} className="relative [perspective:1400px]">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-line md:left-1/2" aria-hidden />
          <div
            ref={line}
            className="absolute bottom-0 left-4 top-0 w-[2px] origin-top bg-gradient-to-b from-cyan via-purple to-magenta md:left-1/2 md:-translate-x-[0.5px]"
            style={{ boxShadow: "0 0 14px #22e6ff" }}
            aria-hidden
          />
          <ol className="space-y-10 md:space-y-16">
            {journey.map((e, i) => {
              const k = KIND[e.kind];
              const Icon = k.icon;
              const left = i % 2 === 0;
              return (
                <li key={e.id} className="relative grid md:grid-cols-2 md:gap-16">
                  <span
                    className="absolute left-4 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border-2 bg-void md:left-1/2"
                    style={{ borderColor: k.color, boxShadow: `0 0 18px ${k.color}` }}
                    aria-hidden
                  >
                    <Icon size={15} style={{ color: k.color }} />
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border" style={{ borderColor: k.color }} />
                  </span>
                  <motion.div
                    initial={{ opacity: 0, rotateY: left ? 25 : -25, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.9, ease: EASE_CINE }}
                    className={cn("ml-12 md:ml-0", left ? "md:col-start-1 md:text-right" : "md:col-start-2")}
                  >
                    <div className="glass hud p-6">
                      <div className={cn("mb-2 flex flex-wrap items-center gap-2", left && "md:justify-end")}>
                        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: k.color }}>{k.label}</span>
                        {e.period && <span className="chip">{e.period}</span>}
                        {e.status === "in-progress" && <span className="chip !text-cyan">In progress</span>}
                      </div>
                      <h3 className="font-head text-xl font-bold">{e.title}</h3>
                      {e.org && <p className="text-sm text-muted">{e.org}</p>}
                      <p className="mt-3 text-sm text-ink/85">{e.description}</p>
                      {e.details && (
                        <ul className={cn("mt-3 space-y-1 text-xs text-muted", left && "md:ml-auto")}>
                          {e.details.map((d) => <li key={d}>▹ {d}</li>)}
                        </ul>
                      )}
                      {e.link && (
                        <a href={e.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-cyan hover:underline">
                          View on GitHub <ExternalLink size={12} aria-hidden />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
