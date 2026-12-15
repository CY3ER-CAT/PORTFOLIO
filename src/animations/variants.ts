import type { Transition, Variants } from "framer-motion";

export const EASE_CINE = [0.16, 1, 0.3, 1] as const;
export const EASE_SNAP = [0.65, 0, 0.35, 1] as const;

export const cine: Transition = { duration: 0.9, ease: EASE_CINE };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: cine },
};

export const stagger = (step = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

export const cardIn: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.8, ease: EASE_CINE } },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
