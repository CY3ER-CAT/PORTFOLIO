/**
 * About-me content. Sources: github.com/CY3ER-CAT/CY3ER-CAT (profile README) and
 * the owner's previous portfolio data (github.com/CY3ER-CAT/CY3ER-CAT_PORTFOLIO).
 * Edit freely — components render whatever is here.
 */
export const profile = {
  name: "Naveenprasanth M",
  alias: "CY3ER-CAT",
  roles: ["Cybersecurity Student", "Full-Stack Web Developer", "On-Device AI Builder", "3D Web Developer"],
  intro:
    "I'm a cybersecurity student at Rathinam Technical Campus, Coimbatore. I build security tools, AI that runs on your own device, and web apps with a bit of personality.",
  detail:
    "I work where software, web and security meet: an offline crop-health app that runs a neural network inside the browser, a local desktop AI assistant that asks before doing anything risky, authentication and vulnerability-assessment tools built to be safe by default, and expressive 3D web experiences. I care about real constraints — no signal on a farm, no data leaving the device, no action without consent.",
  status: "Open to internships in cybersecurity or software development.",
  interests: [
    "Ethical hacking & web application security",
    "Safe, authorised vulnerability assessment",
    "On-device and local-first AI",
    "Secure authentication & session design",
    "Machine learning for threat detection",
    "Immersive 3D and motion on the web",
  ],
  goals: [
    "Pass the Certified Ethical Hacker (CEH) exam",
    "Land an internship in cybersecurity or software development",
    "Ship CyberCat AI as a stable desktop assistant",
    "Keep building tools that keep data on the user's device",
    "Grow in penetration testing and incident response",
  ],
  education: [
    {
      degree: "B.E. Computer Science and Engineering (Cyber Security)",
      school: "Rathinam Technical Campus",
      affiliation: "Coimbatore · 2025 – present",
      grade: "CGPA 7.59",
      status: "Pursuing",
    },
    {
      degree: "Higher Secondary (HSC)",
      school: "Sri Ram Matriculation Hr. Sec. School",
      affiliation: "2024 – 2025",
      grade: "89%",
      status: "Completed",
    },
    {
      degree: "Secondary School (SSLC)",
      school: "Sri Ram Matriculation Hr. Sec. School",
      affiliation: "2022 – 2023",
      grade: "85%",
      status: "Completed",
    },
  ],
  learning: ["Certified Ethical Hacker (CEH)", "Local LLMs with Ollama", "Incident response", "Tauri desktop apps"],
  certifications: [
    { name: "Certified Ethical Hacker (CEH) — course, LinkedIn Learning", status: "completed" as const },
    { name: "Cyber Incident Response & Digital Forensics — course, LinkedIn Learning", status: "completed" as const },
    { name: "Certified Ethical Hacker (CEH) — EC-Council exam", status: "in-progress" as const },
  ],
  securityToolkit: ["Kali Linux", "Burp Suite", "Wireshark", "Metasploit", "Nmap", "SQLmap", "Postman"],
};
