"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { use3D } from "@/components/providers/ExperienceProvider";
import { cn } from "@/utils";

type Props = {
  /** The WebGL scene. Receives whether it is currently visible (to pause rendering). */
  children: (visible: boolean) => ReactNode;
  /** Static fallback for no-WebGL, 3D disabled, or before mount. */
  fallback: ReactNode;
  className?: string;
  /** Mount when within this margin of the viewport. */
  rootMargin?: string;
  eager?: boolean;
};

/**
 * Mounts a 3D scene lazily when it approaches the viewport, pauses it when
 * offscreen, and renders a designed static fallback when WebGL is unavailable
 * or the visitor has turned 3D off.
 */
export function SceneGate({ children, fallback, className, rootMargin = "300px", eager = false }: Props) {
  const { active } = use3D();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ioNear = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin });
    const ioVis = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "50px" });
    ioNear.observe(el);
    ioVis.observe(el);
    return () => {
      ioNear.disconnect();
      ioVis.disconnect();
    };
  }, [rootMargin]);

  const show3D = active && near;
  return (
    <div ref={ref} className={cn("relative", className)}>
      {show3D ? children(visible) : fallback}
    </div>
  );
}
