"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Rocket, FolderGit2, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";
import { use3D } from "@/components/providers/ExperienceProvider";
import { SceneGate } from "@/components/ui/SceneGate";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CatIllustration } from "@/components/ui/CatIllustration";
import { HeroScene } from "@/three/scenes/lazy";
import { EASE_CINE, stagger } from "@/animations/variants";

const item = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE_CINE } },
};

function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="grid-bg absolute inset-0 [transform:perspective(600px)_rotateX(55deg)_translateY(30%)] opacity-70" />
      <div className="absolute right-[-10%] top-[18%] w-[min(90vw,560px)] opacity-60 lg:right-[4%] lg:top-[14%] lg:opacity-95">
        <div className="animate-float">
          <CatIllustration title="" />
        </div>
        <div className="absolute inset-[8%] animate-spin-slow rounded-full border border-dashed border-cyan/30" />
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { tier, reducedMotion, introDone, ready } = use3D();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const show = introDone || !ready;

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div style={{ opacity: sceneOpacity }} className="absolute inset-0">
        <SceneGate eager className="h-full w-full" fallback={<HeroFallback />}>
          {(visible) => (
            <HeroScene tier={tier} visible={visible} reducedMotion={reducedMotion} introDone={introDone} />
          )}
        </SceneGate>
      </motion.div>

      {/* readability gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void/90 via-void/40 to-transparent max-lg:bg-gradient-to-t max-lg:from-void max-lg:via-void/70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 px-5 pb-24 pt-[38vh] sm:pt-32 md:px-8 lg:pt-24"
      >
        <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate={show ? "show" : "hidden"} className="max-w-2xl">
          <motion.p variants={item} className="label-mono mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            SYS.ONLINE // {profile.name}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="glitch font-display text-[clamp(3rem,11vw,7.5rem)] font-black leading-[0.9] tracking-[0.04em] text-metal"
            data-text={siteConfig.hero.heading}
          >
            {siteConfig.hero.heading}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-head text-[clamp(1rem,2.2vw,1.35rem)] font-semibold uppercase leading-snug tracking-[0.12em] text-ink"
          >
            Engineering the future through <span className="text-cyan">code</span>,{" "}
            <span className="text-purple">AI</span> &amp; <span className="text-magenta">cybersecurity</span>.
            <span className="sr-only"> ({siteConfig.hero.subtitle})</span>
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-lg text-base text-muted md:text-lg">
            {siteConfig.hero.supporting}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="#about" variant="primary" cursorLabel="Enter">
              <Rocket size={16} aria-hidden /> Explore my universe
            </MagneticButton>
            <MagneticButton href="#projects" variant="ghost" cursorLabel="View">
              <FolderGit2 size={16} aria-hidden /> View projects
            </MagneticButton>
            <MagneticButton href="#contact" variant="magenta" cursorLabel="Ping">
              <Send size={16} aria-hidden /> Contact me
            </MagneticButton>
          </motion.div>

          <motion.ul variants={item} className="mt-12 flex flex-wrap gap-2" aria-label="Roles">
            {profile.roles.map((r) => (
              <li key={r} className="chip">
                <span className="h-1 w-1 rounded-full bg-cyan" />
                {r}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      {/* HUD corners */}
      <div className="pointer-events-none absolute bottom-8 left-5 right-5 z-10 hidden items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-faint md:left-8 md:right-8 md:flex">
        <span>Sector 00 · Origin node</span>
        <a href="#about" className="pointer-events-auto flex flex-col items-center gap-2 text-muted hover:text-cyan">
          Scroll
          <ArrowDown size={14} className="animate-bounce" aria-hidden />
        </a>
        <span>Move cursor · Interact</span>
      </div>
    </section>
  );
}
