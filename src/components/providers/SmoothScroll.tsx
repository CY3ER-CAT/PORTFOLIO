"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useExperience } from "./ExperienceProvider";

type ScrollCtx = { scrollTo: (target: string | number) => void };
const Ctx = createContext<ScrollCtx>({ scrollTo: () => {} });

const NAV_OFFSET = -72;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const { ready, reducedMotion } = useExperience();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!ready || reducedMotion) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [ready, reducedMotion]);

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current;
    if (typeof target === "number") {
      if (lenis) lenis.scrollTo(target);
      else window.scrollTo({ top: target });
      return;
    }
    const el = document.querySelector(target);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: NAV_OFFSET, duration: 1.4 });
    else el.scrollIntoView({ block: "start" });
    if (target.startsWith("#")) history.replaceState(null, "", target === "#home" ? " " : target);
  }, []);

  // Progressive enhancement: plain in-page anchors get smooth scrolling.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href")!;
      if (href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      scrollTo(href);
      (el as HTMLElement).focus?.({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollTo]);

  return <Ctx.Provider value={{ scrollTo }}>{children}</Ctx.Provider>;
}

export const useSmoothScroll = () => useContext(Ctx);
