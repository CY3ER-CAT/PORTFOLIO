"use client";

import { useEffect, useRef } from "react";
import { useExperience } from "@/components/providers/ExperienceProvider";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEF";

/**
 * Decodes text from glyph noise when it scrolls into view. SSR renders the
 * final text, so content is always readable and indexable.
 */
export function ScrambleText({ text, className, as: Tag = "span" }: { text: string; className?: string; as?: "span" | "p" }) {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion } = useExperience();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    let raf = 0;
    let frame = 0;
    const run = () => {
      const total = 26;
      const step = () => {
        frame++;
        const revealed = Math.floor((frame / total) * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          if (i < revealed || text[i] === " ") out += text[i];
          else out += GLYPHS[(i * 7 + frame * 3) % GLYPHS.length];
        }
        el.textContent = out;
        if (frame < total) raf = requestAnimationFrame(step);
        else el.textContent = text;
      };
      step();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, reducedMotion]);

  return (
    <Tag ref={ref as React.RefObject<HTMLSpanElement & HTMLParagraphElement>} className={className} aria-label={text}>
      {text}
    </Tag>
  );
}
