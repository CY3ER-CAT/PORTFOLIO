"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, Crosshair, Radar, Scale } from "lucide-react";
import { securityPillars, simulatedNodes, simulatedLinks } from "@/data/security";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { use3D } from "@/components/providers/ExperienceProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SceneGate } from "@/components/ui/SceneGate";
import { GlobeScene } from "@/three/scenes/lazy";
import { ThreatTerminal } from "./ThreatTerminal";
import { fadeUp, stagger, viewportOnce } from "@/animations/variants";
import { latLonToVec3 } from "@/utils";

const ICONS = [Crosshair, ShieldCheck, Radar, Scale];

function GlobeFallback() {
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full p-8" aria-hidden>
      <circle r="90" fill="#060918" stroke="#22e6ff" strokeOpacity="0.5" />
      {[30, 60].map((r) => (
        <ellipse key={r} rx={r} ry="90" fill="none" stroke="#9d5cff" strokeOpacity="0.3" />
      ))}
      {[-45, 0, 45].map((y) => (
        <ellipse key={y} cy={y} rx={Math.sqrt(90 * 90 - y * y)} ry="10" fill="none" stroke="#9d5cff" strokeOpacity="0.3" />
      ))}
      {simulatedLinks.map(([a, b], i) => {
        const [ax, ay, az] = latLonToVec3(simulatedNodes[a].lat, simulatedNodes[a].lon, 90);
        const [bx, by, bz] = latLonToVec3(simulatedNodes[b].lat, simulatedNodes[b].lon, 90);
        if (az < 0 || bz < 0) return null;
        return <path key={i} d={`M${ax} ${-ay} Q${(ax + bx) / 1.6} ${-(ay + by) / 1.6} ${bx} ${-by}`} fill="none" stroke="#ff2bd6" strokeOpacity="0.7" strokeDasharray="3 4" />;
      })}
    </svg>
  );
}

export function CyberSection() {
  const { tier, reducedMotion } = use3D();
  const securityProjects = projects.filter((p) => p.status === "public" && p.category === "Security Tools").slice(0, 6);

  return (
    <section id="cybersecurity" aria-labelledby="cyber-title" className="section overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgb(255_59_92/0.08),transparent_60%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          id="cyber-title"
          index="05"
          kicker="Command center // SecOps"
          title="Cybersecurity"
          accent="universe."
          description="Where offensive curiosity meets defensive engineering. The globe and event feed below are decorative simulations — they do not represent real monitoring or real incidents."
        />

        <p className="mb-6 inline-flex items-center gap-2 rounded border border-alert/40 bg-alert/5 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-alert">
          <AlertTriangle size={14} aria-hidden /> Simulated data · Decorative visualization only
        </p>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="glass hud hud-corners relative h-[420px] sm:h-[520px]">
            <SceneGate className="h-full w-full" fallback={<GlobeFallback />}>
              {(visible) => <GlobeScene tier={tier} visible={visible} reducedMotion={reducedMotion} />}
            </SceneGate>
            <div className="pointer-events-none absolute left-5 top-5 font-mono text-[10px] uppercase tracking-widest text-cyan">
              Threat map · SIM
            </div>
            <dl className="pointer-events-none absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-widest">
              {[
                ["Nodes (sim)", simulatedNodes.length],
                ["Links (sim)", simulatedLinks.length],
                ["Mode", "Demo"],
              ].map(([k, v]) => (
                <div key={k as string} className="border border-line/60 bg-void/60 p-2">
                  <dt className="text-faint">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="h-[420px] sm:h-[520px]">
            <ThreatTerminal />
          </div>
        </div>

        <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {securityPillars.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div key={p.title} variants={fadeUp} className="glass hud p-6">
                <Icon size={22} className="text-cyan" aria-hidden />
                <h3 className="mt-4 font-head text-lg font-bold uppercase tracking-wide">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.body}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="glass hud p-6">
            <h3 className="label-mono mb-4">{"// Security project highlights"}</h3>
            <ul className="divide-y divide-line/60">
              {securityProjects.map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <a href={`/projects/${p.slug}`} className="font-head font-semibold text-ink hover:text-cyan">{p.title}</a>
                    <p className="text-xs text-muted">{p.tagline}</p>
                  </div>
                  <span className="chip shrink-0">{p.category}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass hud p-6">
            <h3 className="label-mono mb-4">{"// Learning journey"}</h3>
            <ol className="space-y-4 text-sm">
              <li className="border-l-2 border-ok/60 pl-4"><p className="font-semibold">Foundations</p><p className="text-muted">Networking, Linux and programming in Python, Java, C and Bash.</p></li>
              <li className="border-l-2 border-cyan/60 pl-4"><p className="font-semibold">Web application security</p><p className="text-muted">Secure authentication, CSRF, rate limiting and strict CSP — built and tested in the Secure Login System.</p></li>
              <li className="border-l-2 border-purple/60 pl-4"><p className="font-semibold">Offensive toolkit</p><p className="text-muted">{profile.securityToolkit.join(" · ")}</p></li>
              <li className="border-l-2 border-alert/60 pl-4"><p className="font-semibold">Next: Certified Ethical Hacker (CEH)</p><p className="text-muted">Coursework completed alongside Incident Response &amp; Digital Forensics — EC-Council exam in progress.</p></li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
