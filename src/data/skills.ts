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
  { name: "JavaScript", short: "JS", category: "Programming", match: ["javascript"] },
  { name: "TypeScript", short: "TS", category: "Programming", match: ["typescript"] },
  { name: "Java", short: "Jv", category: "Programming" },
  { name: "C", short: "C", category: "Programming" },
  { name: "Bash", short: "Sh", category: "Programming", match: ["bash"] },
  // Frontend
  { name: "HTML", short: "<>", category: "Frontend", match: ["html"] },
  { name: "CSS", short: "{}", category: "Frontend", match: ["css", "tailwind", "bootstrap"] },
  { name: "React", short: "Re", category: "Frontend", match: ["react"] },
  { name: "Tailwind CSS", short: "Tw", category: "Frontend", match: ["tailwind"] },
  { name: "Three.js", short: "3D", category: "Frontend", match: ["three.js"] },
  { name: "Vite", short: "Vt", category: "Frontend", match: ["vite"] },
  // Backend
  { name: "Node.js", short: "Nd", category: "Backend", match: ["node"] },
  { name: "Express", short: "Ex", category: "Backend", match: ["express"] },
  { name: "FastAPI", short: "Fa", category: "Backend", match: ["fastapi"] },
  { name: "SQLite", short: "SQL", category: "Backend", match: ["sqlite", "sqlalchemy"] },
  // Cybersecurity
  { name: "Web Application Security", short: "Web", category: "Cybersecurity", match: ["helmet", "bcrypt"] },
  { name: "Vulnerability Assessment", short: "VA", category: "Cybersecurity", match: ["requests"] },
  { name: "Penetration Testing", short: "PT", category: "Cybersecurity" },
  { name: "Network Security", short: "Net", category: "Cybersecurity", match: ["tor", "proxychains"] },
  { name: "Incident Response & Forensics", short: "IR", category: "Cybersecurity" },
  // AI & ML
  { name: "TensorFlow", short: "TF", category: "AI & ML", match: ["tensorflow", "keras"] },
  { name: "scikit-learn", short: "SK", category: "AI & ML", match: ["scikit-learn"] },
  { name: "Local LLMs (Ollama)", short: "LLM", category: "AI & ML", match: ["ollama"] },
  { name: "Computer Vision", short: "CV", category: "AI & ML", match: ["mobilenet"] },
  // Tools
  { name: "Git", short: "Git", category: "Tools" },
  { name: "Kali Linux", short: "Kali", category: "Tools", match: ["kali"] },
  { name: "Burp Suite", short: "Burp", category: "Tools" },
  { name: "Wireshark", short: "Wsk", category: "Tools" },
  { name: "Metasploit", short: "Msf", category: "Tools" },
  { name: "Nmap", short: "Nmap", category: "Tools" },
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
