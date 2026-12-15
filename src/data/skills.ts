import type { Skill, SkillCategory } from "@/types";
import { projects } from "./projects";

/**
 * Skills. Deliberately no proficiency percentages: the only quantitative signal
 * shown is how many showcased projects list the technology in their stack,
 * computed from src/data/projects.ts.
 */
export const skills: Skill[] = [
  // Programming
  { name: "Python", short: "Py", category: "Programming", match: ["python"] },
  { name: "Java", short: "Jv", category: "Programming" },
  { name: "JavaScript", short: "JS", category: "Programming", match: ["javascript", "chart.js", "react"] },
  { name: "TypeScript", short: "TS", category: "Programming", match: ["typescript"] },
  { name: "SQL", short: "SQL", category: "Programming", match: ["postgresql", "sqlite", "mysql"] },
  // Frontend
  { name: "React", short: "Re", category: "Frontend", match: ["react"] },
  { name: "Next.js", short: "Nx", category: "Frontend", match: ["next.js"] },
  { name: "HTML", short: "<>", category: "Frontend" },
  { name: "CSS", short: "{}", category: "Frontend" },
  { name: "Tailwind CSS", short: "Tw", category: "Frontend", match: ["tailwind"] },
  // Backend
  { name: "Django", short: "Dj", category: "Backend", match: ["django"] },
  { name: "Node.js", short: "Nd", category: "Backend", match: ["node"] },
  { name: "REST APIs", short: "API", category: "Backend", match: ["rest framework", "fastapi"] },
  // Cybersecurity
  { name: "Network Security", short: "Net", category: "Cybersecurity" },
  { name: "Penetration Testing", short: "PT", category: "Cybersecurity" },
  { name: "Web Application Security", short: "Web", category: "Cybersecurity", match: ["bandit", "semgrep"] },
  { name: "Vulnerability Assessment", short: "VA", category: "Cybersecurity" },
  { name: "Security Operations", short: "SOC", category: "Cybersecurity" },
  // AI & ML
  { name: "Machine Learning", short: "ML", category: "AI & ML", match: ["scikit-learn", "xgboost", "pytorch", "spacy"] },
  { name: "Generative AI", short: "Gen", category: "AI & ML", match: ["gemini"] },
  { name: "LLM Integration", short: "LLM", category: "AI & ML", match: ["gemini", "llm"] },
  { name: "AI Automation", short: "Auto", category: "AI & ML", match: ["ai automation"] },
  // Tools
  { name: "Git", short: "Git", category: "Tools" },
  { name: "GitHub", short: "GH", category: "Tools", match: ["github actions"] },
  { name: "Docker", short: "Dk", category: "Tools", match: ["docker"] },
  { name: "Kali Linux", short: "Kali", category: "Tools" },
  { name: "Burp Suite", short: "Burp", category: "Tools" },
  { name: "VS Code", short: "VS", category: "Tools" },
];

export const skillCategories: ("All" | SkillCategory)[] = [
  "All",
  "Programming",
  "Frontend",
  "Backend",
  "Cybersecurity",
  "AI & ML",
  "Tools",
];

/** Showcased projects whose stack mentions this skill (real, computed — not self-rated). */
export function projectsUsingSkill(skill: Skill) {
  if (!skill.match?.length) return [];
  return projects.filter((p) =>
    p.stack.some((tech) => skill.match!.some((m) => tech.toLowerCase().includes(m))),
  );
}

export const maxSkillUsage = Math.max(1, ...skills.map((s) => projectsUsingSkill(s).length));
