"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Box, Menu, X } from "lucide-react";
import { navItems, siteConfig, socialLinks } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { use3D } from "@/components/providers/ExperienceProvider";
import { experienceStore } from "@/lib/experience-store";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { EASE_CINE } from "@/animations/variants";
import { cn } from "@/utils";

const IDS = navItems.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(IDS);
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { webgl, ready, enabled3D } = use3D();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: EASE_CINE }}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background,border-color,backdrop-filter] duration-500",
          scrolled ? "border-b border-line/60 bg-void/60 backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-[72px] items-center justify-between px-5 md:px-8">
          <a href="#home" className="group flex items-center gap-3" aria-label={`${siteConfig.brand} — back to top`}>
            <span className="relative grid h-9 w-9 place-items-center">
              <span className="absolute inset-0 rotate-45 border border-cyan/60 transition-transform duration-500 group-hover:rotate-[135deg]" />
              <span className="font-display text-[11px] font-black text-cyan">C3</span>
            </span>
            <span className="font-display text-sm font-black tracking-[0.2em] text-ink">CY3ER-CAT</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative px-3 py-2 font-head text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors",
                    active === item.id ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] bg-gradient-to-r from-cyan to-purple"
                      style={{ boxShadow: "0 0 12px #22e6ff" }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {ready && webgl && (
              <button
                type="button"
                onClick={() => experienceStore.setEnabled3D(!enabled3D)}
                aria-pressed={enabled3D}
                title={enabled3D ? "Switch to lightweight mode (disable 3D)" : "Enable 3D scenes"}
                className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted transition-colors hover:border-cyan hover:text-ink sm:inline-flex"
              >
                <Box size={13} aria-hidden />
                3D {enabled3D ? "on" : "off"}
              </button>
            )}
            <button
              type="button"
              className="grid h-10 w-10 place-items-center border border-line text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-cyan via-purple to-magenta"
          style={{ scaleX: scrollYProgress }}
          aria-hidden
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[90] flex flex-col bg-void/95 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE_CINE }}
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
            <ul className="relative flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE_CINE }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-line/60 py-4 font-head text-3xl font-bold uppercase tracking-wide",
                      active === item.id ? "text-cyan" : "text-ink",
                    )}
                  >
                    <span className="font-mono text-xs text-faint">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-auto flex items-center justify-between">
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center border border-line text-muted hover:text-cyan"
                    {...(s.id !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <SocialIcon id={s.id} size={18} />
                  </a>
                ))}
              </div>
              {ready && webgl && (
                <button
                  type="button"
                  onClick={() => experienceStore.setEnabled3D(!enabled3D)}
                  aria-pressed={enabled3D}
                  className="rounded-full border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-muted"
                >
                  3D {enabled3D ? "on" : "off"}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
