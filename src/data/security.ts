/**
 * DECORATIVE, SIMULATED data for the Cybersecurity Universe visuals.
 * None of this represents real monitoring, real attacks or real infrastructure.
 * The UI labels every panel that uses it as "SIMULATED".
 */
export const simulatedNodes: { name: string; lat: number; lon: number }[] = [
  { name: "NODE-A", lat: 13.08, lon: 80.27 },
  { name: "NODE-B", lat: 51.5, lon: -0.12 },
  { name: "NODE-C", lat: 40.71, lon: -74.0 },
  { name: "NODE-D", lat: 35.68, lon: 139.69 },
  { name: "NODE-E", lat: 1.35, lon: 103.82 },
  { name: "NODE-F", lat: -33.86, lon: 151.2 },
  { name: "NODE-G", lat: 52.52, lon: 13.4 },
  { name: "NODE-H", lat: -23.55, lon: -46.63 },
  { name: "NODE-I", lat: 25.2, lon: 55.27 },
  { name: "NODE-J", lat: 37.77, lon: -122.42 },
  { name: "NODE-K", lat: 11.0, lon: 76.96 },
  { name: "NODE-L", lat: 55.75, lon: 37.62 },
];

/** Index pairs into simulatedNodes. */
export const simulatedLinks: [number, number][] = [
  [0, 1], [0, 4], [1, 2], [2, 9], [3, 4], [4, 5], [1, 6], [6, 11],
  [7, 2], [8, 0], [8, 1], [10, 3], [10, 8], [9, 3], [11, 8], [5, 7],
];

export const simulatedLogTemplates = [
  "[SIM] ids  :: signature match ET-SCAN on node-{n} → quarantined",
  "[SIM] auth :: {k} failed logins from sandbox host — rate limit engaged",
  "[SIM] waf  :: blocked payload pattern (SQLi) on /api/v{n}/search",
  "[SIM] edr  :: process tree anomaly score 0.{k} — flagged for review",
  "[SIM] dns  :: newly-registered domain lookup — sinkholed",
  "[SIM] tls  :: certificate pinning verified for node-{n}",
  "[SIM] soc  :: alert #{k}{n} deduplicated into case CY-{n}{k}",
  "[SIM] net  :: east-west flow baseline recalculated ({k} flows)",
  "[SIM] hunt :: beacon-interval heuristic clear on segment {n}",
  "[SIM] vuln :: dependency audit complete — {n} advisories triaged",
];

export const securityPillars = [
  {
    title: "Offensive mindset",
    body: "Ethical hacking practice with Kali Linux, Nmap, Burp Suite, Wireshark, Metasploit and SQLmap — preparing for the CEH exam.",
  },
  {
    title: "Secure engineering",
    body: "bcrypt hashing, TOTP 2FA, CSRF tokens, rate limiting, account lockout and strict CSP — built into the Secure Login System and tested.",
  },
  {
    title: "Detection & response",
    body: "ML phishing detection with TF-IDF plus 34 handcrafted security features, and incident response & digital forensics coursework.",
  },
  {
    title: "Honest tooling",
    body: "Authorised-only scanning, 'Potential' instead of 'vulnerable', approvals before any risky AI action, and data that stays on the device.",
  },
];
