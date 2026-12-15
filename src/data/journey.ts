import type { JourneyEntry } from "@/types";

/**
 * Timeline entries, newest first. Education, courses and activities come from
 * the owner's previous portfolio data (CY3ER-CAT_PORTFOLIO, taken from their CV);
 * project dates come from public GitHub history. Add real dates only, never estimates.
 */
export const journey: JourneyEntry[] = [
  {
    id: "cybercat-ai",
    kind: "project",
    title: "CyberCat AI & NEXTRADE AI",
    period: "Dec 2026",
    status: "in-progress",
    description:
      "Building a local desktop AI assistant with approval controls and an audit log, alongside a multi-agent trading research lab that only ever uses simulated money.",
    link: "https://github.com/CY3ER-CAT/cybercat-ai",
  },
  {
    id: "security-tools",
    kind: "project",
    title: "Security tooling series",
    period: "Oct – Nov 2026",
    description:
      "Published a set of defensive security projects: a hardened login system with TOTP 2FA, an ML phishing email detector, an authorised-only vulnerability scanner and a private password strength analyzer.",
    details: [
      "Secure Login System — 33 automated tests",
      "Phishing Email Detector — 5-model comparison, Streamlit dashboard",
      "Vulnerability Scanner — non-destructive checks with HTML/JSON/text reports",
    ],
    link: "https://github.com/CY3ER-CAT",
  },
  {
    id: "portfolio-v1",
    kind: "project",
    title: "CY3ER-CAT portfolio v1",
    period: "Oct 2026",
    description: "React Three Fiber cyber-cat scene, GSAP motion system and an AGRI-DETECT case study.",
    link: "https://github.com/CY3ER-CAT/CY3ER-CAT_PORTFOLIO",
  },
  {
    id: "agri-detect",
    kind: "milestone",
    title: "AGRI-DETECT — on-device crop AI",
    period: "Sep 2026",
    description: "Offline app for farmers: 8 languages, 30 crops, 317 problems and a neural network that runs inside the browser.",
    details: ["MobileNetV2 transfer learning — 99.71% validation accuracy", "4.4 MB quantised model, no server needed"],
    link: "https://github.com/CY3ER-CAT/AGRI-DETECT",
  },
  {
    id: "yuvaa",
    kind: "project",
    title: "Yuvaa Engineers websites",
    period: "Jun – Sep 2026",
    description: "Designed and shipped a multi-page business website (YUVAA-3) and a typed TanStack Start rebuild (yuvaa-dir-magic).",
    link: "https://github.com/CY3ER-CAT/YUVAA-3",
  },
  {
    id: "ceh",
    kind: "certification",
    title: "Certified Ethical Hacker (CEH)",
    org: "LinkedIn Learning course · EC-Council exam",
    period: "2026",
    status: "in-progress",
    description: "Completed the CEH coursework; preparing for the EC-Council certification exam.",
  },
  {
    id: "ir-forensics",
    kind: "certification",
    title: "Cyber Incident Response & Digital Forensics",
    org: "LinkedIn Learning",
    period: "2026",
    status: "completed",
    description: "Coursework in incident response and digital forensics.",
  },
  {
    id: "demo-day",
    kind: "activity",
    title: "Project Demo Day 2K26",
    org: "Rathinam Technical Campus",
    period: "2026",
    description: "Presented project work at the campus demo day.",
  },
  {
    id: "be",
    kind: "education",
    title: "B.E. CSE (Cyber Security)",
    org: "Rathinam Technical Campus, Coimbatore",
    period: "2025 – present",
    status: "in-progress",
    description: "Cyber Security specialisation — current CGPA 7.59.",
  },
  {
    id: "hsc",
    kind: "education",
    title: "Higher Secondary (HSC)",
    org: "Sri Ram Matriculation Hr. Sec. School",
    period: "2024 – 2025",
    status: "completed",
    description: "Completed higher secondary with 89%.",
  },
  {
    id: "sslc",
    kind: "education",
    title: "Secondary School (SSLC)",
    org: "Sri Ram Matriculation Hr. Sec. School",
    period: "2022 – 2023",
    status: "completed",
    description: "Completed secondary school with 85%.",
  },
  {
    id: "sports",
    kind: "activity",
    title: "Gymnastics, chess & spelling",
    period: "2016 – 2020",
    description: "Gymnastics at state level (2020), chess at district level (2018) and spell bee at state level (2016).",
  },
];
