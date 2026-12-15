"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experienceStore } from "@/lib/experience-store";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { EASE_CINE } from "@/animations/variants";

const LINES = [
  "BOOT  cy3er-cat.kernel ............ OK",
  "LOAD  neural.mesh / holo.rings .... OK",
  "SYNC  secure-channel (TLS) ........ OK",
  "MOUNT portfolio.universe .......... READY",
];

const SESSION_KEY = "cy3er:booted";

/**
 * Boot sequence overlay. Progress follows real readiness signals (fonts + window
 * load), clamped between a short minimum and a hard maximum. Shown once per
 * session; skipped with reduced motion; hidden entirely without JavaScript.
 */
export function Loader() {
  const { ready, reducedMotion } = useExperience();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (seen || reducedMotion) {
      const id = requestAnimationFrame(() => {
        setVisible(false);
        experienceStore.setIntroDone();
      });
      return () => cancelAnimationFrame(id);
    }

    let fontsDone = false;
    let loadDone = document.readyState === "complete";
    const t0 = performance.now();
    document.fonts?.ready.then(() => (fontsDone = true));
    const onLoad = () => (loadDone = true);
    window.addEventListener("load", onLoad);

    let raf = 0;
    const tick = () => {
      const elapsed = performance.now() - t0;
      const signals = (fontsDone ? 0.5 : 0) + (loadDone ? 0.5 : 0);
      const target = Math.min(1, Math.max(signals, elapsed / 2600)) * Math.min(1, elapsed / 900);
      setProgress((p) => p + (target - p) * 0.15);
      if ((signals === 1 && elapsed > 900) || elapsed > 2600) {
        setProgress(1);
        setTimeout(() => {
          setVisible(false);
          experienceStore.setIntroDone();
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {}
        }, 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, [ready, reducedMotion]);

  const pct = Math.round(progress * 100);

  return (
    <>
      <noscript>
        <style>{`#boot-loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {visible && (
          <motion.div
            id="boot-loader"
            role="status"
            aria-live="polite"
            aria-label="Loading CY3ER-CAT"
            className="fixed inset-0 z-[250] flex items-center justify-center bg-void"
            exit={{ clipPath: "inset(50% 0 50% 0)", opacity: 0.6 }}
            initial={{ clipPath: "inset(0% 0 0% 0)" }}
            transition={{ duration: 0.8, ease: EASE_CINE }}
          >
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative w-[min(86vw,460px)] font-mono text-[11px] leading-6 text-muted sm:text-xs">
              <p className="mb-6 font-display text-3xl font-black tracking-[0.18em] text-metal sm:text-4xl">CY3ER-CAT</p>
              {LINES.map((l, i) => (
                <p
                  key={l}
                  className="whitespace-pre transition-opacity duration-300"
                  style={{ opacity: progress > (i + 0.4) / LINES.length ? 1 : 0.15 }}
                >
                  <span className="text-cyan">&gt;</span> {l}
                </p>
              ))}
              <div className="mt-6 h-[3px] w-full overflow-hidden bg-line">
                <div
                  className="h-full bg-gradient-to-r from-cyan via-purple to-magenta"
                  style={{ width: `${pct}%`, boxShadow: "0 0 14px #22e6ff" }}
                />
              </div>
              <p className="mt-2 flex justify-between text-faint">
                <span>INITIALISING UNIVERSE</span>
                <span className="text-cyan">{pct.toString().padStart(3, "0")}%</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
