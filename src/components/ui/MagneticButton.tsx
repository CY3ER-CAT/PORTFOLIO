"use client";

import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { cn } from "@/utils";

type Props = {
  href?: string;
  variant?: "primary" | "ghost" | "magenta";
  strength?: number;
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"button">, "children">;

/** Button/link that leans toward the pointer. Static on touch or reduced motion. */
export function MagneticButton({
  href,
  variant = "primary",
  strength = 0.35,
  children,
  className,
  cursorLabel,
  external,
  ...rest
}: Props) {
  const { coarse, reducedMotion } = useExperience();
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const live = !coarse && !reducedMotion;

  const onMove = (e: React.PointerEvent) => {
    if (!live || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = cn(
    "btn",
    variant === "primary" && "btn-primary",
    variant === "ghost" && "btn-ghost",
    variant === "magenta" && "btn-outline-magenta",
    className,
  );

  const inner = (
    <motion.span style={{ x, y }} className="pointer-events-none inline-flex items-center gap-2">
      {children}
    </motion.span>
  );

  return (
    <motion.div
      style={{ x, y, display: "inline-block" }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="p-2 -m-2"
    >
      {href ? (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={cls}
          data-cursor-label={cursorLabel}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <button ref={ref as React.RefObject<HTMLButtonElement>} className={cls} data-cursor-label={cursorLabel} {...rest}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
