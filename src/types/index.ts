export type NavItem = { id: string; label: string };

export type SocialLink = {
  id: "github" | "linkedin" | "leetcode" | "email";
  label: string;
  href: string;
  handle: string;
};

export type ProjectCategory =
  | "Security Tools"
  | "AI & ML"
  | "Web Apps"
  | "Creative";

export type ProjectStatus =
  /** Public GitHub repository verified to exist. */
  | "public"
  /** No public repository could be verified. */
  | "not-public";

export type ProjectMotif =
  | "code"
  | "radar"
  | "hook"
  | "eye"
  | "pipeline"
  | "grid"
  | "lens"
  | "puzzle"
  | "wave"
  | "key"
  | "chart"
  | "orb"
  | "timeline";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** Short professional description shown on cards. */
  summary: string;
  /** Longer description shown in the detail view. */
  description: string;
  highlights: string[];
  stack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  /** Verified public repository URL. Leave undefined when not public. */
  repo?: string;
  /** Real screenshot from the project's own repository (path under /public). */
  image?: string;
  /** Short note on where the screenshot comes from. */
  imageAlt?: string;
  /** Only set when a real deployment exists. */
  demo?: string;
  /** Date of the latest commit on the default branch, when verified (YYYY-MM-DD). */
  lastCommit?: string;
  /** Version / release label stated in the repository README, if any. */
  release?: string;
  /** Honest scope notes taken from the repository itself. */
  notes?: string[];
  featured?: boolean;
  accent: "cyan" | "purple" | "magenta" | "red";
  motif: ProjectMotif;
};

export type SkillCategory =
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Cybersecurity"
  | "AI & ML"
  | "Tools";

export type Skill = {
  name: string;
  short: string;
  category: SkillCategory;
  /** Keywords matched (case-insensitively) against project stacks to compute real usage. */
  match?: string[];
};

export type JourneyKind =
  | "education"
  | "certification"
  | "project"
  | "milestone"
  | "hackathon"
  | "learning"
  | "activity";

export type JourneyEntry = {
  id: string;
  kind: JourneyKind;
  title: string;
  org?: string;
  /** Free-form, factual period label. Leave undefined when unknown. */
  period?: string;
  status?: "completed" | "in-progress";
  description: string;
  details?: string[];
  link?: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
  startedAt: number;
};
