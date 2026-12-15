import type { JourneyEntry } from "@/types";

/**
 * Timeline entries, newest first. Every item comes from the owner's GitHub
 * profile README or from repository metadata. `period` is omitted where no
 * date is publicly stated — add real dates here, never estimates.
 *
 * Hackathons: none are publicly documented yet. Add entries like:
 * { id: "hack-xyz", kind: "hackathon", title: "…", org: "…", period: "Mar 2026",
 *   description: "…", link: "https://…" }
 */
export const journey: JourneyEntry[] = [
  {
    id: "security-suite",
    kind: "project",
    title: "Defensive security platform series",
    period: "Nov 2026",
    description:
      "Published a series of Django-based security platforms covering code review, insider threats, phishing, privacy leaks, SecOps automation, ICS monitoring, fraud, browser extensions, deepfake forensics and identity risk.",
    details: [
      "CodeGuardian v1.0.0 and SentinelFlow v1.1.0 release snapshots — 23 Nov 2026",
      "PhishShield and ZeroTrace — 23 Nov 2026",
      "DeepFake Sentinel — 25 Nov 2026",
      "AutoSecOps, GridShield, FraudLens, BrowserSentinel, IdentityForge — 26 Nov 2026",
    ],
    link: "https://github.com/Njbalamani",
  },
  {
    id: "trace-x",
    kind: "milestone",
    title: "TRACE-X — Cyber Investigation Assistant",
    period: "Nov 2026",
    description:
      "Built a 10,000+ line cyber investigation platform that detects nine attack patterns and reconstructs evidence-linked attack timelines.",
    details: ["Validated with 50+ automated tests", "SHA-256 evidence fingerprinting and hash-chain ledger"],
    link: "https://github.com/Njbalamani/TRACE-X",
  },
  {
    id: "ceh",
    kind: "certification",
    title: "Certified Ethical Hacker (CEH)",
    org: "EC-Council",
    status: "in-progress",
    description: "Currently preparing for the CEH certification.",
  },
  {
    id: "mca",
    kind: "education",
    title: "Master of Computer Applications (MCA)",
    org: "Rathinam Technical Campus · Anna University",
    status: "in-progress",
    description: "Postgraduate studies in computer applications — CGPA 7.8 / 10.",
  },
  {
    id: "blog",
    kind: "project",
    title: "Secure Django Blog Management System",
    description:
      "Blog platform with authentication, full CRUD and responsive pages, built with Python, Django and MySQL using practices aligned with the OWASP Top 10.",
    link: "https://github.com/Njbalamani/Blog-Management-System",
  },
  {
    id: "ibm-iot",
    kind: "certification",
    title: "IBM SkillsBuild — Industrial Workers Health & Safety Monitoring",
    org: "IBM SkillsBuild",
    status: "completed",
    description:
      "IoT monitoring solution with Arduino and sensors that tracks worker health and safety conditions and raises real-time alerts.",
  },
  {
    id: "core-certs",
    kind: "certification",
    title: "Programming certifications",
    status: "completed",
    description: "Full Stack Python Development · Java Programming (Basics) · C and C++ Programming.",
  },
  {
    id: "be-cse",
    kind: "education",
    title: "B.E. Computer Science and Engineering",
    org: "P R Engineering College · Anna University",
    status: "completed",
    description: "Undergraduate engineering degree in computer science — CGPA 7.5 / 10.",
  },
];
