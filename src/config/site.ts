import type { NavItem, SocialLink } from "@/types";

/**
 * Central site configuration. Edit this file to change identity, links and SEO.
 * Every value here is either public information from the owner's GitHub profile
 * README (github.com/Njbalamani/Njbalamani) or copy supplied in the brief.
 */
export const siteConfig = {
  brand: "CY3ER-CAT",
  owner: "Bala Manikantan N J",
  title: "CY3ER-CAT | Creative Developer, AI & Cybersecurity",
  description:
    "Exploring the intersection of artificial intelligence, cybersecurity, creative development, and immersive 3D web experiences.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://cy-3-er-cat-portfolio.vercel.app").replace(/\/$/, ""),
  locale: "en_US",
  keywords: [
    "CY3ER-CAT",
    "Bala Manikantan N J",
    "cybersecurity portfolio",
    "AI developer",
    "Django developer",
    "full stack developer",
    "penetration testing",
    "Three.js portfolio",
  ],
  hero: {
    heading: "CY3ER-CAT",
    subtitle: "ENGINEERING THE FUTURE THROUGH CODE, AI & CYBERSECURITY.",
    supporting:
      "Building intelligent systems, exploring cybersecurity, and creating extraordinary digital experiences.",
  },
  footer: {
    tagline: "BUILDING THE FUTURE. ONE LINE OF CODE AT A TIME.",
  },
  github: {
    username: "Njbalamani",
    profileUrl: "https://github.com/Njbalamani",
    /** Contribution graph SVG committed by the owner to their profile repository. */
    contributionGraph:
      "https://raw.githubusercontent.com/Njbalamani/Njbalamani/main/contribution-graph.svg",
  },
  email: "bmani2117@gmail.com",
} as const;

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Njbalamani",
    handle: "@Njbalamani",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/n-j-bala-manikantan-a718a1259/",
    handle: "Bala Manikantan",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/BalaManikantan/",
    handle: "BalaManikantan",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    handle: siteConfig.email,
  },
];
