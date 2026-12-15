/**
 * Client-side capability store (WebGL support, device tier, motion and pointer
 * preferences, the user's 3D toggle, and intro state), read through
 * useSyncExternalStore so the server render stays deterministic.
 */
export type Tier = "high" | "low";

export type ExperienceState = {
  ready: boolean;
  webgl: boolean;
  tier: Tier;
  reducedMotion: boolean;
  coarse: boolean;
  /** User preference (persisted). */
  enabled3D: boolean;
  /** True once the boot loader has finished. */
  introDone: boolean;
};

const SERVER_STATE: ExperienceState = {
  ready: false,
  webgl: false,
  tier: "low",
  reducedMotion: false,
  coarse: false,
  enabled3D: true,
  introDone: false,
};

const PREF_KEY = "cy3er:3d";
let state: ExperienceState = SERVER_STATE;
let initialized = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function detectWebGL() {
  try {
    const c = document.createElement("canvas");
    // three.js (r163+) requires WebGL2.
    const gl = c.getContext("webgl2");
    const ok = !!gl;
    (gl as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

function compute(): ExperienceState {
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const lowHw = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const small = window.innerWidth < 768;
  const saveData = !!nav.connection?.saveData;
  let pref: string | null = null;
  try {
    pref = localStorage.getItem(PREF_KEY);
  } catch {}
  return {
    ready: true,
    webgl: detectWebGL(),
    tier: coarse || lowHw || small ? "low" : "high",
    reducedMotion: mqReduce,
    coarse,
    enabled3D: pref ? pref === "on" : !saveData,
    introDone: state.introDone,
  };
}

function init() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  state = compute();
  const update = () => {
    state = { ...compute(), introDone: state.introDone };
    emit();
  };
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", update);
  window.matchMedia("(pointer: coarse)").addEventListener("change", update);
}

export const experienceStore = {
  subscribe(cb: () => void) {
    init();
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  getSnapshot(): ExperienceState {
    init();
    return state;
  },
  getServerSnapshot(): ExperienceState {
    return SERVER_STATE;
  },
  setEnabled3D(on: boolean) {
    try {
      localStorage.setItem(PREF_KEY, on ? "on" : "off");
    } catch {}
    state = { ...state, enabled3D: on };
    emit();
  },
  setIntroDone() {
    if (state.introDone) return;
    state = { ...state, introDone: true };
    emit();
  },
};
