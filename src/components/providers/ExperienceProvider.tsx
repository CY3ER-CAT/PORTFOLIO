"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { experienceStore, type ExperienceState } from "@/lib/experience-store";

const Ctx = createContext<ExperienceState | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(
    experienceStore.subscribe,
    experienceStore.getSnapshot,
    experienceStore.getServerSnapshot,
  );
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export function useExperience() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useExperience must be used inside ExperienceProvider");
  return v;
}

/** Whether a WebGL scene should mount, and at what quality. */
export function use3D() {
  const s = useExperience();
  const active = s.ready && s.webgl && s.enabled3D;
  return { ...s, active, quality: s.tier } as const;
}
