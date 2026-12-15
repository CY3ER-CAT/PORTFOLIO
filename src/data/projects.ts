import type { Project, ProjectCategory } from "@/types";

/**
 * Central project registry — the ONLY place project content lives.
 *
 * Verification (December 2026): every `repo` URL below was confirmed to exist with
 * `git ls-remote`, and every description/highlight is paraphrased from that
 * repository's own README. `lastCommit` is the date of the latest commit on `main`
 * at verification time. No project has a public deployment, so `demo` is unset.
 *
 * NEXTRADE AI and NexaMind: no public repository could be found under
 * github.com/Njbalamani, so they are listed with status "not-public" and no
 * links or invented features. Add `repo` / `demo` here once they are published.
 */
export const projects: Project[] = [
  {
    slug: "codeguardian",
    title: "CodeGuardian",
    tagline: "AI-Powered Secure Code Review Platform",
    summary:
      "Django platform that runs layered static security analysis on source files or ZIP projects, maps findings to OWASP categories and produces a 0–100 security score.",
    description:
      "CodeGuardian accepts source files or ZIP projects, runs layered security analysis, maps results to OWASP categories, calculates a severity-weighted 0–100 security score, explains remediation and generates audit-ready PDF and JSON reports. Uploaded code is never imported, executed or compiled — analysis is static only, and ZIP extraction rejects traversal paths, symlinks and encrypted entries.",
    highlights: [
      "Custom OWASP regex rules, Bandit AST analysis and optional Semgrep structural rules",
      "Analyses .py, .js, .jsx, .ts, .tsx, .java and .zip uploads via web form or DRF API",
      "Optional Gemini explanations that only describe findings already produced by analysers",
      "ReportLab PDF reports, JSON exports, analysed-file hashes and detector provenance",
      "Owner-scoped resources, PBKDF2 hashing, CSRF, audit logging, token-auth API with throttling",
    ],
    stack: ["Python", "Django", "Django REST Framework", "Bandit", "Semgrep", "Gemini API", "ReportLab", "PostgreSQL", "SQLite"],
    category: "AI Security",
    status: "public",
    repo: "https://github.com/Njbalamani/Code-Guardian",
    lastCommit: "2026-11-23",
    release: "v1.0.0",
    featured: true,
    accent: "cyan",
    motif: "code",
  },
  {
    slug: "sentinelflow",
    title: "SentinelFlow",
    tagline: "AI-Powered Insider Threat Detection",
    summary:
      "Monitors synthetic user activity, scores behaviour with a hybrid ML ensemble and raises deduplicated alerts for investigation.",
    description:
      "SentinelFlow is a Django application that monitors synthetic user activity, scores behaviour with a hybrid machine-learning ensemble, raises deduplicated security alerts, supports incident investigations and generates PDF evidence reports. Every dashboard number is computed from live database records.",
    highlights: [
      "1-hour and 24-hour behavioural features scored by Random Forest + Isolation Forest + explainable rules",
      "Risk profiles, deduplicated alerts, assignment, notes and investigation cases",
      "RBAC with ADMIN, ANALYST and VIEWER roles plus audit logging",
      "Ingestion via web form, REST API, login/logout signals and CSV seed command",
      "Chart.js dashboards and ReportLab PDF evidence reports",
    ],
    stack: ["Python", "Django", "Django REST Framework", "scikit-learn", "Chart.js", "ReportLab", "PostgreSQL"],
    category: "Threat Detection",
    status: "public",
    repo: "https://github.com/Njbalamani/SentinelFlow",
    lastCommit: "2026-11-23",
    release: "v1.1.0",
    notes: ["Operates on synthetic activity data."],
    featured: true,
    accent: "purple",
    motif: "radar",
  },
  {
    slug: "phishshield",
    title: "PhishShield",
    tagline: "Intelligent Phishing Detection Platform",
    summary:
      "Defensive analysis console combining URL structure analysis, email-language heuristics and a trained ML classifier.",
    description:
      "PhishShield combines structural URL analysis, email-language heuristics, a locally trained machine-learning classifier, optional verified threat intelligence, security-awareness training and professional reporting in one Django workspace. Suspicious URLs are inspected as text and DNS metadata only — PhishShield never opens a submitted URL in a browser and never opens attachments.",
    highlights: [
      "Locally trained Random Forest classifier with optional XGBoost and persisted model artifacts",
      "Structural URL analysis and email-language heuristics",
      "Optional verified threat-intelligence enrichment",
      "Security awareness training module",
      "Branded PDF evidence packs and CSV exports of scan history",
    ],
    stack: ["Python", "Django", "Django REST Framework", "scikit-learn", "XGBoost", "Pandas", "Chart.js", "PostgreSQL"],
    category: "Threat Detection",
    status: "public",
    repo: "https://github.com/Njbalamani/PhishShield",
    lastCommit: "2026-11-23",
    featured: true,
    accent: "magenta",
    motif: "hook",
  },
  {
    slug: "zerotrace",
    title: "ZeroTrace",
    tagline: "Privacy Leak Detection & Digital Footprint Analyzer",
    summary:
      "Finds sensitive-information exposure in PDF/DOCX documents and explicitly authorised GitHub repositories, then produces redacted reports.",
    description:
      "ZeroTrace identifies sensitive information exposure in user-provided PDF/DOCX documents and explicitly authorised GitHub repositories using real scanning engines, calculates a weighted privacy-risk score and produces redacted PDF reports with prioritised remediation. Uploaded documents are processed in memory and never persisted; detected secrets are never stored or returned in clear text.",
    highlights: [
      "PyMuPDF / python-docx extraction including author, custom and XMP metadata",
      "spaCy named-entity recognition with regex fallback",
      "Credential detection: cloud keys, tokens, JWTs, private keys, connection strings, high-entropy strings",
      "Authorised GitHub repository scanning with optional Gitleaks integration",
      "Consent-gated Gemini narrative that only receives redacted metadata",
    ],
    stack: ["Python", "Django", "Django REST Framework", "React", "Vite", "spaCy", "Chart.js", "Gemini API", "ReportLab", "PostgreSQL"],
    category: "Privacy",
    status: "public",
    repo: "https://github.com/Njbalamani/Zero-Trace",
    lastCommit: "2026-11-23",
    accent: "cyan",
    motif: "eye",
  },
  {
    slug: "autosecops",
    title: "AutoSecOps",
    tagline: "AI-Powered Security Operations Automation",
    summary:
      "Production-oriented SecOps platform with detection engineering, risk fabric, threat hunting and an analyst copilot.",
    description:
      "AutoSecOps is a production-oriented security operations automation platform: a Django REST API and analyst UI with a detection-engineering engine, an asset and vulnerability risk fabric, a threat-hunting workbench and a deterministic analyst copilot, backed by Celery workers and a full container deployment stack.",
    highlights: [
      "Detection engineering engine and threat hunting workbench",
      "Asset and vulnerability risk fabric",
      "Deterministic analyst copilot",
      "Celery worker + beat for background automation; PDF report generation",
      "Docker Compose production stack with PostgreSQL, Redis, Gunicorn and nginx; Ruff + migration-drift checks",
    ],
    stack: ["Python", "Django", "Django REST Framework", "Celery", "Redis", "PostgreSQL", "Docker", "nginx"],
    category: "SecOps",
    status: "public",
    repo: "https://github.com/Njbalamani/Auto-SecOps",
    lastCommit: "2026-11-26",
    featured: true,
    accent: "purple",
    motif: "pipeline",
  },
  {
    slug: "gridshield",
    title: "GridShield",
    tagline: "Industrial Control System Security Platform",
    summary:
      "Monitoring and analysis console for ICS, SCADA and smart-grid environments — deliberately read-only, never a control plane.",
    description:
      "GridShield is a Django-based operations console for industrial cybersecurity. It models an OT environment (PLCs, RTUs, HMIs, gateways, sensors and SCADA servers), ingests telemetry and event data, and answers what exists, what is happening and what looks abnormal. It is built as a monitoring and analysis platform, not a control platform.",
    highlights: [
      "Asset inventory with zones, protocols and a 3D relationship graph",
      "Sensor readings, SCADA events, MQTT traffic and network flows attributed to assets",
      "Isolation Forest sensor anomalies and Random Forest models",
      "Allow-list / frequency rules for MQTT and severity/time rules for SCADA events",
    ],
    stack: ["Python", "Django", "Django REST Framework", "scikit-learn", "Pandas", "Three.js", "PostgreSQL"],
    category: "OT / ICS",
    status: "public",
    repo: "https://github.com/Njbalamani/Grid-Shield",
    lastCommit: "2026-11-26",
    accent: "red",
    motif: "grid",
  },
  {
    slug: "fraudlens",
    title: "FraudLens",
    tagline: "Financial Fraud Detection Platform",
    summary:
      "Explores fraud-detection workflows on synthetic data with a transaction ledger, rules + ML detection and graph intelligence.",
    description:
      "FraudLens is a portfolio-grade Django application for exploring financial fraud detection workflows without touching real banking systems. It combines a transaction ledger, rule and machine-learning detection, behavioural baselines, graph intelligence, investigation cases, reporting and an analyst dashboard.",
    highlights: [
      "Rule-based and machine-learning transaction scoring",
      "Behavioural baselines and graph intelligence",
      "Investigation cases for analysts",
      "Scoped PDF, CSV and JSON report builder",
      "Celery worker and beat for asynchronous processing",
    ],
    stack: ["Python", "Django", "Django REST Framework", "Celery", "ReportLab", "PostgreSQL", "SQLite"],
    category: "FinTech",
    status: "public",
    repo: "https://github.com/Njbalamani/Fraud-Lens",
    lastCommit: "2026-11-26",
    notes: ["Designed for safe synthetic demonstration — no real banking data."],
    accent: "magenta",
    motif: "lens",
  },
  {
    slug: "browsersentinel",
    title: "BrowserSentinel",
    tagline: "Browser Extension Security Platform",
    summary:
      "Static analysis platform for browser-extension security reviews: manifests, permissions, JavaScript and privacy signals.",
    description:
      "BrowserSentinel accepts untrusted extension ZIP packages, validates and unpacks them safely, inspects manifests, permissions, JavaScript, Python helpers and privacy signals, and produces findings, risk scores, version comparisons, suppressions, reviews and PDF reports.",
    highlights: [
      "Safe validation and unpacking of untrusted ZIP packages",
      "Manifest, permission, JavaScript and privacy-signal inspection",
      "Risk scores, comparisons, suppressions and reviewer workflow",
      "Celery background analysis, Docker stack and CI / release automation",
    ],
    stack: ["Python", "Django", "Django REST Framework", "Celery", "Docker", "GitHub Actions"],
    category: "AI Security",
    status: "public",
    repo: "https://github.com/Njbalamani/Browser-Sentinel",
    lastCommit: "2026-11-26",
    accent: "cyan",
    motif: "puzzle",
  },
  {
    slug: "deepfake-sentinel",
    title: "DeepFake Sentinel",
    tagline: "Deepfake Detection & Media Authentication",
    summary:
      "Auditable forensic workspace for image, video and audio deepfake investigation — built as decision support, not a truth machine.",
    description:
      "DeepFake Sentinel helps investigators collect media, extract metadata, run modality-specific detection pipelines, record integrity checks, manage investigations and produce human-readable reports. The repository ships training scripts but no model weights: until a model is trained, every prediction is reported as INCONCLUSIVE, and no accuracy metrics are claimed.",
    highlights: [
      "Modality-specific pipelines for image, video and audio",
      "Metadata extraction and integrity checks for evidence",
      "Investigation management with reproducible PDF reports",
      "Training and evaluation scripts for held-out splits",
      "Celery task processing",
    ],
    stack: ["Python", "Django", "Celery", "PyTorch", "OpenCV", "librosa", "ReportLab", "PostgreSQL"],
    category: "Forensics",
    status: "public",
    repo: "https://github.com/Njbalamani/Deep-Fake-Sentinel",
    lastCommit: "2026-11-25",
    notes: ["No trained weights are bundled; results are INCONCLUSIVE until a model is trained."],
    accent: "purple",
    motif: "wave",
  },
  {
    slug: "identityforge",
    title: "IdentityForge",
    tagline: "Identity Security Platform",
    summary:
      "Synthetic-data identity and access risk assessment: permission analysis, access graphs, escalation paths and Zero Trust scoring.",
    description:
      "IdentityForge assesses identity and access risk on synthetic data. It models users, teams, roles and resources, computes effective permissions, visualises the access graph, reports risky privilege-escalation paths with evidence and fixes, and scores Zero Trust posture. It is decision support only and does not certify compliance.",
    highlights: [
      "Effective-permission analysis from direct and inherited roles",
      "NetworkX access graph with Three.js visualisation",
      "Privilege-escalation path reporting with evidence and fixes",
      "Isolation Forest and statistical baselines over access events",
      "Configurable Zero Trust assessment; CI workflow and Dependabot",
    ],
    stack: ["Python", "Django", "Django REST Framework", "NetworkX", "scikit-learn", "Three.js", "PostgreSQL"],
    category: "Identity",
    status: "public",
    repo: "https://github.com/Njbalamani/Identity-Forge",
    lastCommit: "2026-11-26",
    notes: ["Synthetic data only."],
    accent: "red",
    motif: "key",
  },
  {
    slug: "trace-x",
    title: "TRACE-X",
    tagline: "AI-Powered Cyber Investigation Assistant",
    summary:
      "Turns raw logs, CSV, JSON and email evidence into traceable findings and a chronological attack timeline.",
    description:
      "TRACE-X turns messy digital evidence — auth logs, emails, firewall logs, IDS alerts, netflow CSVs — into a clear, time-ordered story of a cyber incident, with every conclusion linked back to the exact line of evidence that supports it. It ships two front ends: a server-rendered Django UI and a FastAPI + React SPA.",
    highlights: [
      "Detects nine attack patterns including brute force, phishing, C2 beaconing and data exfiltration",
      "SHA-256 evidence fingerprinting and a hash-chain ledger for tamper detection",
      "Attack-timeline reconstruction with evidence-to-conclusion traceability",
      "Automated PDF and HTML reports",
      "10,000+ lines validated by 50+ automated tests",
    ],
    stack: ["Python", "Django", "FastAPI", "React", "TypeScript", "Vite", "SQLite"],
    category: "Forensics",
    status: "public",
    repo: "https://github.com/Njbalamani/TRACE-X",
    lastCommit: "2026-11-21",
    featured: true,
    accent: "cyan",
    motif: "timeline",
  },
  {
    slug: "nextrade-ai",
    title: "NEXTRADE AI",
    tagline: "AI-Assisted Trading Platform",
    summary:
      "An AI-assisted trading platform concept. The source is not publicly available yet, so details are withheld until it is.",
    description:
      "NEXTRADE AI is listed in the portfolio roadmap as an AI-assisted trading platform. No public repository was found at the time of publication, so this page deliberately does not describe features, screenshots or results.",
    highlights: [],
    stack: ["AI / ML"],
    category: "AI Apps",
    status: "not-public",
    accent: "magenta",
    motif: "chart",
  },
  {
    slug: "nexamind",
    title: "NexaMind",
    tagline: "AI-Powered Personal Assistant & Automation Platform",
    summary:
      "An AI personal-assistant and automation platform. The source is not publicly available yet, so details are withheld until it is.",
    description:
      "NexaMind is listed in the portfolio roadmap as an AI-powered personal assistant and automation platform. No public repository was found at the time of publication, so this page deliberately does not describe features, screenshots or results.",
    highlights: [],
    stack: ["LLM Integration", "AI Automation"],
    category: "AI Apps",
    status: "not-public",
    accent: "purple",
    motif: "orb",
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
