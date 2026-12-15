"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Target, Sparkles, BadgeCheck, Loader } from "lucide-react";
import { profile } from "@/data/profile";
import { skills, projectsUsingSkill } from "@/data/skills";
import { projects } from "@/data/projects";
import { use3D } from "@/components/providers/ExperienceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SceneGate } from "@/components/ui/SceneGate";
import { CatIllustration } from "@/components/ui/CatIllustration";
import { AvatarScene } from "@/three/scenes/lazy";
import { fadeUp, stagger, viewportOnce } from "@/animations/variants";

/** Mouse-reactive 3D tilt for the ID card. */
function useTilt() {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return { rx, ry, onMove, reset };
}

export function About() {
  const { tier, reducedMotion } = use3D();
  const tilt = useTilt();
  const glareX = useTransform(tilt.ry, [-6, 6], ["0%", "100%"]);
  const cardRef = useRef<HTMLDivElement>(null);

  const publicRepos = projects.filter((p) => p.status === "public").length;
  const topSkills = skills
    .map((s) => ({ s, n: projectsUsingSkill(s).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="about-title"
          index="02"
          kicker="Identity // Profile"
          title="The human behind"
          accent="the cat."
          description={profile.intro}
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Holographic ID card */}
          <motion.div
            ref={cardRef}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            style={{ perspective: 1200 }}
          >
            <motion.article
              onPointerMove={tilt.onMove}
              onPointerLeave={tilt.reset}
              style={{ rotateX: tilt.rx, rotateY: tilt.ry, transformStyle: "preserve-3d" }}
              className="glass hud hud-corners relative overflow-hidden"
              aria-label={`Profile card: ${profile.name}`}
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-20 opacity-30 mix-blend-screen"
                style={{
                  background: "linear-gradient(105deg, transparent 30%, rgb(34 230 255 / 0.35) 45%, transparent 60%)",
                  backgroundSize: "250% 100%",
                  backgroundPositionX: glareX,
                }}
              />
              <div className="relative h-[340px] border-b border-line/60 bg-[radial-gradient(ellipse_at_50%_90%,rgb(34_230_255/0.18),transparent_60%)] sm:h-[400px]">
                <SceneGate
                  className="h-full w-full"
                  fallback={
                    <div className="mx-auto h-full w-[min(78%,320px)] pt-6">
                      <CatIllustration />
                    </div>
                  }
                >
                  {(visible) => <AvatarScene tier={tier} visible={visible} reducedMotion={reducedMotion} />}
                </SceneGate>
                <div className="pointer-events-none absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan">
                  Holo-ID · v3
                </div>
                <div className="pointer-events-none absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.25em] text-ok">
                  ● Verified
                </div>
              </div>
              <div className="relative p-6 sm:p-8" style={{ transform: "translateZ(30px)" }}>
                <p className="label-mono text-magenta">Alias: {profile.alias}</p>
                <h3 className="mt-2 font-head text-3xl font-bold">{profile.name}</h3>
                <p className="mt-1 text-sm text-muted">{profile.roles.join(" · ")}</p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line/60 pt-5 text-center">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-faint">Public repos shown</dt>
                    <dd className="mt-1 font-display text-2xl text-cyan">{publicRepos}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-faint">B.E. CGPA</dt>
                    <dd className="mt-1 font-display text-2xl text-purple">7.59</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-faint">HSC score</dt>
                    <dd className="mt-1 font-display text-2xl text-magenta">89%</dd>
                  </div>
                </dl>
                <p className="mt-5 flex items-start gap-2 rounded border border-ok/30 bg-ok/5 p-3 text-sm text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ok" />
                  {profile.status}
                </p>
              </div>
            </motion.article>
          </motion.div>

          {/* Bio + data panels */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            <motion.div variants={fadeUp} className="glass hud p-6 sm:col-span-2 sm:p-8">
              <p className="label-mono mb-3">{"// Bio.log"}</p>
              <p className="text-lg leading-relaxed text-ink/90">{profile.detail}</p>
            </motion.div>

            <motion.div variants={fadeUp} className="glass hud p-6">
              <h3 className="mb-4 flex items-center gap-2 font-head text-lg font-bold uppercase tracking-wider">
                <Sparkles size={18} className="text-cyan" aria-hidden /> Technical interests
              </h3>
              <ul className="space-y-2.5 text-sm text-muted">
                {profile.interests.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1 w-3 shrink-0 bg-cyan/70" />
                    {i}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="glass hud p-6">
              <h3 className="mb-4 flex items-center gap-2 font-head text-lg font-bold uppercase tracking-wider">
                <Target size={18} className="text-magenta" aria-hidden /> Career goals
              </h3>
              <ul className="space-y-2.5 text-sm text-muted">
                {profile.goals.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="mt-2 h-1 w-3 shrink-0 bg-magenta/70" />
                    {g}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="glass hud p-6 sm:col-span-2">
              <h3 className="mb-5 flex items-center gap-2 font-head text-lg font-bold uppercase tracking-wider">
                <GraduationCap size={18} className="text-purple" aria-hidden /> Education
              </h3>
              <ol className="grid gap-4 sm:grid-cols-2">
                {profile.education.map((e) => (
                  <li key={e.degree} className="border-l-2 border-purple/60 pl-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-purple">{e.status}</p>
                    <p className="mt-1 font-head font-bold text-ink">{e.degree}</p>
                    <p className="text-sm text-muted">
                      {e.school} · {e.affiliation}
                    </p>
                    <p className="mt-1 font-mono text-xs text-cyan">{e.grade}</p>
                  </li>
                ))}
              </ol>
            </motion.div>

            <motion.div variants={fadeUp} className="glass hud p-6 sm:col-span-2">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="flex items-center gap-2 font-head text-lg font-bold uppercase tracking-wider">
                  <BadgeCheck size={18} className="text-ok" aria-hidden /> Skill signal
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-faint">
                  Showcased projects using each skill — computed, not self-rated
                </p>
              </div>
              <ul className="space-y-3">
                {topSkills.map(({ s, n }, i) => (
                  <li key={s.name}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="font-mono text-xs text-muted">
                        {n} / {projects.length} projects
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden bg-line/60">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan to-purple"
                        style={{ boxShadow: "0 0 10px rgb(34 230 255 / 0.6)" }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(n / projects.length) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
                <Loader size={14} className="text-cyan" aria-hidden /> Currently learning:
                {profile.learning.map((l) => (
                  <span key={l} className="chip">
                    {l}
                  </span>
                ))}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
