import type { SkillCategory } from "@/types";

/** Kept outside the WebGL chunk so DOM components can import it without pulling in three.js. */
export const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Programming: "#22e6ff",
  Frontend: "#6fa8ff",
  Backend: "#39f5a0",
  Cybersecurity: "#ff3b5c",
  "AI & ML": "#9d5cff",
  Tools: "#ff2bd6",
};
