import type { Project, ProjectCategory } from "@/types";

/**
 * Central project registry — the ONLY place project content lives.
 *
 * Verification (15 Dec 2026): every `repo` below was cloned from
 * github.com/CY3ER-CAT, and every description, highlight and number is
 * paraphrased from that repository's own README. `lastCommit` is the date of the
 * latest commit on the default branch at verification time.
 *
 * `image` files in public/projects are real screenshots published in each
 * repository (README/docs/screenshots folders, or the previous portfolio).
 *
 * `demo` links come from the owner's previous portfolio (CY3ER-CAT_PORTFOLIO)
 * and could not be re-checked from the build environment — confirm they still
 * load before deploying, and remove any that no longer do.
 */
const GH = "https://github.com/CY3ER-CAT";

export const projects: Project[] = [
  {
    slug: "agri-detect",
    title: "AGRI-DETECT",
    tagline: "Offline, On-Device Crop-Health AI for Farmers",
    summary:
      "Offline crop-health app for Tamil Nadu farmers: a neural network runs inside the browser, covering 30 crops and 317 problems in 8 languages.",
    description:
      "AGRI-DETECT (Ulavan Tech) is a crop-health and plant-care assistant built for farms with unreliable signal. Detection never sends photos anywhere: a quantised MobileNetV2 model runs inside the browser with TensorFlow.js after the first load. A guided 6-photo capture produces a combined risk result, and every problem comes with symptoms, causes, step-by-step treatment and a risk level — in 8 Indian languages, with an offline multilingual chatbot and voice replies.",
    highlights: [
      "8 languages — Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, English",
      "30 crops and 317 diseases, pests and nutritional disorders with treatments",
      "MobileNetV2 transfer learning on PlantVillage data — 99.71% validation accuracy (healthy vs diseased)",
      "4.4 MB model after 2-byte quantisation, running fully in the browser",
      "Offline chatbot over all 317 problems with text-to-speech replies; history saved locally",
    ],
    stack: ["JavaScript", "TensorFlow.js", "MobileNetV2", "Keras", "PWA", "HTML", "CSS"],
    category: "AI & ML",
    status: "public",
    repo: `${GH}/AGRI-DETECT`,
    image: "/projects/agri-detect.webp",
    imageAlt: "AGRI-DETECT crop selection screen with field photos of 30 crops",
    lastCommit: "2026-10-31",
    featured: true,
    accent: "cyan",
    motif: "lens",
  },
  {
    slug: "cybercat-ai",
    title: "CyberCat AI",
    tagline: "Local Desktop AI Assistant with Approval Controls",
    summary:
      "A personal AI assistant that runs on your own computer with local models, speaks English and Tamil, and asks before anything risky.",
    description:
      "CyberCat AI is a desktop assistant built on local Ollama models. It chats and talks in English and Tamil, writes and tests code, researches the web, remembers what you tell it and can operate the desktop — behind a permission gateway with approvals, a STOP control, a sandbox for commands and a full audit log. The repository is honest about status: a tested macOS build exists, while live-microphone use, cloud providers and the Windows build are not fully tested yet.",
    highlights: [
      "Local chat with streaming, tool use, memory across conversations and web research",
      "Permission gateway: approvals, STOP, sandboxed commands and an audit log",
      "Speech recognition and wake phrase in English; recognition in Tamil",
      "Remote access over TLS with pairing, approval and revocation",
      "Tauri + React desktop shell with a FastAPI / SQLAlchemy backend",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Ollama", "TypeScript", "React", "Tauri", "Three.js"],
    category: "AI & ML",
    status: "public",
    repo: `${GH}/cybercat-ai`,
    image: "/projects/cybercat-ai.webp",
    imageAlt: "CyberCat AI desktop app: hologram cat assistant answering a system-health question",
    lastCommit: "2026-12-15",
    notes: ["In development — see TASKS.md in the repository for what is tested and what is not."],
    featured: true,
    accent: "purple",
    motif: "orb",
  },
  {
    slug: "secure-login-system",
    title: "Secure Login System",
    tagline: "Hardened Authentication with TOTP Two-Factor",
    summary:
      "Reference authentication system with bcrypt, TOTP 2FA, CSRF protection, rate limiting, account lockout and a strict CSP.",
    description:
      "A production-shaped login system built with Node.js, Express and SQLite. Passwords are hashed with bcrypt, sessions are server-side with HttpOnly SameSite cookies, and optional TOTP two-factor authentication comes with QR setup, ten single-use recovery codes and AES-256-GCM encrypted secrets. Every state-changing request is CSRF-protected, and the frontend runs under a strict Content Security Policy with no inline scripts.",
    highlights: [
      "Account lockout after 5 failures for 15 minutes, plus per-route rate limiters",
      "TOTP 2FA with QR setup, recovery codes and encrypted secret storage",
      "Synchroniser-token CSRF, Helmet headers and a strict CSP",
      "Parameterised SQL only; express-validator on every request body",
      "33 automated tests with Node's test runner and supertest",
    ],
    stack: ["JavaScript", "Node.js", "Express", "SQLite", "bcrypt", "Helmet"],
    category: "Security Tools",
    status: "public",
    repo: `${GH}/secure-login-system`,
    image: "/projects/secure-login-system.webp",
    imageAlt: "Secure Login System dashboard showing account details and two-factor status",
    lastCommit: "2026-11-12",
    featured: true,
    accent: "cyan",
    motif: "key",
  },
  {
    slug: "phishing-email-detector",
    title: "Phishing Email Detector",
    tagline: "Machine-Learning Phishing Classification",
    summary:
      "Classifies emails as phishing or safe using TF-IDF plus 34 handcrafted security features, with a Streamlit dashboard and a 5-model comparison.",
    description:
      "A machine-learning application that reads an email body and predicts whether it is a phishing attempt, explaining why it was flagged. It combines TF-IDF text features with security-specific signals such as URLs, suspicious keywords and urgency, compares four algorithms plus a soft-voting ensemble, and runs entirely offline — no email content is sent to external services.",
    highlights: [
      "TF-IDF + 34 handcrafted security features",
      "Logistic Regression, Naive Bayes, Random Forest, Linear SVM and a voting ensemble compared",
      "Best model (Random Forest): 96.9% accuracy, 0.996 ROC-AUC on the held-out set",
      "Streamlit dashboard for analysis, model performance and dataset info",
      "Unit tests with pytest; runs fully offline",
    ],
    stack: ["Python", "scikit-learn", "pandas", "NLTK", "Streamlit", "Joblib"],
    category: "Security Tools",
    status: "public",
    repo: `${GH}/phishing-email-detector`,
    image: "/projects/phishing-email-detector.webp",
    imageAlt: "Bar chart comparing accuracy, precision, recall and F1 of five phishing classifiers",
    lastCommit: "2026-11-11",
    featured: true,
    accent: "magenta",
    motif: "hook",
  },
  {
    slug: "vulnerability-scanner",
    title: "Vulnerability Scanner",
    tagline: "Non-Destructive, Authorised-Only Assessment",
    summary:
      "Beginner-friendly vulnerability assessment for systems you own: ports, headers, cookies, TLS and versions, explained in plain language.",
    description:
      "A conservative Python assessment tool for one authorised host. It performs a TCP connect scan, reads passive service banners, checks HTTP security headers, cookie flags and TLS configuration, and compares advertised versions against a curated baseline — then explains every finding with evidence and remediation. Authorisation is enforced: the CLI requires --authorized and the dashboard requires explicit confirmation.",
    highlights: [
      "Port, header, cookie, TLS and software-version checks with clear safety boundaries",
      "No exploitation, password guessing, fuzzing or denial-of-service — by design",
      "Outdated versions labelled 'Potential', never 'vulnerable'",
      "HTML, JSON and text reports; optional local Flask dashboard",
      "Cookie values are discarded and never written to reports",
    ],
    stack: ["Python", "Flask", "requests"],
    category: "Security Tools",
    status: "public",
    repo: `${GH}/vulnerability-scanner`,
    image: "/projects/vulnerability-scanner.webp",
    imageAlt: "Vulnerability Scanner results: overall risk, findings by severity and open ports",
    lastCommit: "2026-10-31",
    featured: true,
    accent: "red",
    motif: "radar",
  },
  {
    slug: "nextrade-ai",
    title: "NEXTRADE AI",
    tagline: "Local Multi-Agent Trading Research Lab",
    summary:
      "Multi-agent trading research and paper-trading platform with backtesting and hard risk limits. Simulated money only — no live trading.",
    description:
      "NEXTRADE AI runs entirely on your machine: a FastAPI backend, SQLite database, React dashboard and one shared local Ollama model. Deterministic strategies plus an independent validator produce signals — the language model cannot approve, size or execute a trade. Orders are simulated against public delayed quotes, and every settings change, order, analysis and backtest is audit-logged.",
    highlights: [
      "20 specialist agents sharing one local model through a serialised inference queue",
      "Long-only paper trading with fees and slippage applied",
      "Backtests with next-bar fills and intrabar stop/target checks",
      "Hard server-side risk limits; changes are audit-logged",
      "Fallback demo data is explicitly marked and blocks simulated execution",
    ],
    stack: ["Python", "FastAPI", "SQLite", "Ollama", "React", "TypeScript", "Vite"],
    category: "AI & ML",
    status: "public",
    repo: `${GH}/nextrade-ai`,
    image: "/projects/nextrade-ai.webp",
    imageAlt: "NEXTRADE AI dashboard running locally: paper equity, agent swarm and labelled demo quotes",
    lastCommit: "2026-12-15",
    notes: ["Research tooling, not investment advice. All orders are simulated."],
    accent: "purple",
    motif: "chart",
  },
  {
    slug: "password-strength-analyzer",
    title: "Password Strength Analyzer",
    tagline: "Private, In-Browser Password Analysis",
    summary:
      "Scores passwords 0–100 with entropy and crack-time estimates, catches common patterns, and generates secure passwords — all inside the tab.",
    description:
      "A local-first password analyzer built with plain HTML, CSS and JavaScript. It detects common passwords (with leet-speak normalisation), keyboard walks, sequences, dates and repeated blocks, explains its verdict in plain language and gives prioritised recommendations. Passwords are never stored, logged or sent anywhere, and the generator uses crypto.getRandomValues() with rejection sampling.",
    highlights: [
      "0–100 score, entropy estimate and offline crack-time projection",
      "Pattern detection: keyboard walks, sequences, dates, phone-like numbers, dictionary words",
      "Secure generator with crypto.getRandomValues() and rejection sampling",
      "Zero dependencies, no network requests, no storage",
      "Keyboard accessible with reduced-motion support",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Web Crypto API"],
    category: "Security Tools",
    status: "public",
    repo: `${GH}/password-strength-analyzer`,
    image: "/projects/password-strength-analyzer.webp",
    imageAlt: "Password Strength Analyzer home screen with analyzer and secure generator",
    lastCommit: "2026-10-31",
    accent: "cyan",
    motif: "puzzle",
  },
  {
    slug: "axiom-chain",
    title: "AXIOM-CHAIN",
    tagline: "Educational Tor + Proxychains Terminal for Kali",
    summary:
      "Bash terminal home screen that teaches how Tor circuits and proxy chaining work: connect on open, live status, clean teardown on close.",
    description:
      "AXIOM-CHAIN wires Tor and proxychains4 into an interactive terminal session on Kali Linux. Open a terminal and the chain connects; watch live status and circuit rotation; close it and nothing is left running. It is published strictly as an educational networking project, with a thorough disclaimer that a new circuit is not a new identity.",
    highlights: [
      "Multi-hop Tor proxy chain behind a live TUI home screen",
      "Circuit rotation and IP-leak checks for learning purposes",
      "Kali Linux as the reference platform; installer script included",
      "Clear legal and ethical disclaimer",
    ],
    stack: ["Bash", "Tor", "proxychains", "Kali Linux"],
    category: "Security Tools",
    status: "public",
    repo: `${GH}/AXIOM-CHAIN`,
    image: "/projects/axiom-chain.webp",
    imageAlt: "AXIOM-CHAIN terminal menu showing Tor chain status and leak check",
    lastCommit: "2026-10-31",
    notes: ["Educational use only."],
    accent: "magenta",
    motif: "pipeline",
  },
  {
    slug: "yuvaa-3",
    title: "YUVAA-3",
    tagline: "Business Website for Yuvaa Engineers",
    summary:
      "Multi-page website for a licensed building surveyor and CSC operator: services, gallery, team, survey and application forms.",
    description:
      "A fast multi-page static website for Yuvaa Engineers in Dharmapuri — home, projects, gallery, team, survey and CSC application forms plus a contact form — built with semantic HTML, custom CSS and vanilla JavaScript.",
    highlights: [
      "Seven pages including survey, CSC and contact forms",
      "Semantic HTML, custom CSS and vanilla JavaScript — no framework",
      "Designed, built and deployed for a real business",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    category: "Web Apps",
    status: "public",
    repo: `${GH}/YUVAA-3`,
    demo: "https://yuvaa-3.vercel.app",
    image: "/projects/yuvaa-3.webp",
    imageAlt: "YUVAA-3 home page for Yuvaa Engineers",
    lastCommit: "2026-10-31",
    accent: "cyan",
    motif: "grid",
  },
  {
    slug: "yuvaa-dir-magic",
    title: "yuvaa-dir-magic",
    tagline: "Typed React Foundation for a Business Site",
    summary:
      "The Yuvaa Engineers website rebuilt on TanStack Start, TypeScript and Tailwind CSS with Radix UI primitives.",
    description:
      "A TanStack Start + TypeScript + Tailwind CSS application that gives the Yuvaa Engineers site a typed, component-driven foundation, with Vite tooling and Radix UI primitives.",
    highlights: [
      "TanStack Start with TypeScript and Tailwind CSS",
      "Radix UI component primitives and React Hook Form",
      "Vite tooling",
    ],
    stack: ["TypeScript", "React", "TanStack Start", "Tailwind CSS", "Vite"],
    category: "Web Apps",
    status: "public",
    repo: `${GH}/yuvaa-dir-magic`,
    demo: "https://yuvaa-dir-magic.vercel.app",
    image: "/projects/yuvaa-dir-magic.webp",
    imageAlt: "yuvaa-dir-magic hero section for Yuvaa Engineers",
    lastCommit: "2026-10-31",
    accent: "purple",
    motif: "code",
  },
  {
    slug: "cy3er-cat-portfolio-v1",
    title: "CY3ER-CAT Portfolio v1",
    tagline: "Ember-Lit 3D Developer Portfolio",
    summary:
      "The previous version of this portfolio: a procedural Three.js cyber-cat that watches your cursor, GSAP motion and an AGRI-DETECT case study.",
    description:
      "The first CY3ER-CAT portfolio, built with React, Vite and strict TypeScript. A procedural Three.js cyber-cat mascot follows the cursor and hisses when clicked, GSAP ScrollTrigger drives the motion design, and a code-split case study walks through AGRI-DETECT.",
    highlights: [
      "Procedural cyber-cat built from geometry only — no model assets",
      "GSAP + ScrollTrigger motion with Lenis smooth scroll",
      "React Hook Form + Zod contact form; CI on GitHub Actions",
    ],
    stack: ["TypeScript", "React", "Three.js", "GSAP", "Tailwind CSS", "Vite"],
    category: "Creative",
    status: "public",
    repo: `${GH}/CY3ER-CAT_PORTFOLIO`,
    image: "/projects/cy3er-cat-portfolio-v1.webp",
    imageAlt: "First CY3ER-CAT portfolio hero with the ember-lit 3D cyber-cat",
    lastCommit: "2026-10-31",
    accent: "magenta",
    motif: "wave",
  },
  {
    slug: "gift-flower-garden",
    title: "gift-flower-garden",
    tagline: "Interactive Blooming-Garden Gift Page",
    summary:
      "A cinematic birthday card: a secret lock, a gate that sweeps open into a full-screen blooming garden, falling petals, confetti and music.",
    description:
      "A single-page gift experience: a secret lock opens a Venice-style gate, a bouquet sweeps across the screen and opens into a blooming garden with falling petals, confetti wishes and music — with a file-picker fallback if the track is missing.",
    highlights: [
      "Secret-lock entry and choreographed full-screen bouquet sweep",
      "CSS animations, falling petals and confetti",
      "Music with a graceful file-picker fallback",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    category: "Creative",
    status: "public",
    repo: `${GH}/gift-flower-garden`,
    demo: "https://gift-flower-garden.vercel.app",
    image: "/projects/gift-flower-garden.webp",
    imageAlt: "gift-flower-garden secret-lock entry screen",
    lastCommit: "2026-10-31",
    accent: "red",
    motif: "timeline",
  },
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
