<div align="center">

# CY3ER-CAT — 3D Portfolio

**Engineering the future through code, AI & cybersecurity.**

**Live site: [https://portfolio-eta-sage-9ss1p89z0d.vercel.app](https://portfolio-eta-sage-9ss1p89z0d.vercel.app)**

The immersive 3D portfolio of **Naveenprasanth M** ([CY3ER-CAT](https://github.com/CY3ER-CAT)): cybersecurity student, full-stack web developer and on-device AI builder.

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r187-000?logo=threedotjs)
![React Three Fiber](https://img.shields.io/badge/R3F-9-222)
![GSAP](https://img.shields.io/badge/GSAP-3-88ce02?logo=greensock&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-22e6ff)

![Hero](docs/screenshots/desktop-hero.png)

</div>

## Features

| Section | Highlights |
| --- | --- |
| **01 · Cinematic intro** | Boot loader driven by real readiness signals. Procedural 3D cybernetic cat whose head tracks the cursor, plus blinking eyes, a swaying tail, and shader holo-rings. Also: GPU particles, a synthwave grid shader, an interactive extruded 3D wordmark, a camera that flies in and follows the mouse, scroll-driven dolly, bloom, depth of field, chromatic aberration and grain. |
| **02 · About** | Holographic ID card with 3D tilt and a hologram-shader mascot projection. Bio, interests, goals and education. "Skill signal" bars computed from project data, not self-rated. |
| **03 · Skills** | Rotating, draggable 3D technology sphere (Fibonacci layout, category links). Category filter, animated skill cards and a node inspector that lists the real projects using each skill. **No proficiency percentages.** |
| **04 · Projects** | 12 projects from one data file. 3D coverflow carousel (swipe, keys, buttons) plus grid view, category filters, magnetic tilt cards, an accessible detail modal, and static `/projects/[slug]` pages. Procedural emblems stand in for screenshots. |
| **05 · Cybersecurity** | Shader-based digital globe with animated arcs, pulse nodes and satellites, plus a streaming terminal. Everything is **clearly labelled SIMULATED**. Includes security pillars, project highlights and a learning path. |
| **06 · Journey** | Timeline with a GSAP scroll-scrubbed path, pulsing nodes and 3D card entrances. Only documented dates are shown. |
| **07 · GitHub** | Live GitHub API data (`'use cache'`, hourly) for profile stats, latest repos and language distribution, with an honest fallback to verified links. |
| **08 · Contact** | Shared Zod schema on client and server, honeypot, minimum fill time, per-IP rate limit, same-origin check, size limits, delivery via Resend, and loading / success / error states. |
| **09 · Footer** | Metallic wordmark, navigation, socials, cached copyright year, animated return-to-top. |

**Experience layer:** Lenis smooth scroll synced to GSAP ScrollTrigger · glowing trailing cursor with hover/text states (off on touch) · magnetic buttons · scramble and word-reveal headings · fixed glass navigation with an animated active indicator and scroll-progress bar · full-screen mobile menu · user **3D on/off** toggle (persisted).

**Resilience:** every WebGL scene is a separate client-only chunk, mounted only near the viewport and paused (`frameloop="never"`) off-screen. Device tiering (cores, memory, pointer, width) lowers particle counts, DPR and post-processing. Without WebGL2, with 3D switched off, or with Save-Data on, each scene shows a designed SVG/CSS fallback. `prefers-reduced-motion` disables Lenis, the cursor, the loader and continuous animation.

## Architecture

```mermaid
flowchart LR
  subgraph Data["src/config + src/data (single source of truth)"]
    site[site.ts] --- profile[profile.ts] --- projects[projects.ts] --- skills[skills.ts] --- journey[journey.ts] --- security[security.ts]
  end
  subgraph App["src/app (Next.js App Router, Cache Components)"]
    page[page.tsx] --> sections
    slug["projects/[slug]"]
    api["api/contact (POST)"]
    seo[sitemap · robots · manifest · OG image · JSON-LD]
  end
  subgraph Client["Client runtime"]
    exp[ExperienceProvider<br/>WebGL2 · tier · motion · 3D toggle] --> gate[SceneGate<br/>lazy mount · pause · fallback]
    lenis[SmoothScroll<br/>Lenis ⇄ GSAP]
  end
  subgraph Three["src/three"]
    scenes[Hero · Avatar · TechSphere · Globe] --> models[CyberCat] & comps[Particles · HoloRings · GridFloor · Logo3D] & shaders[GLSL] & fx[Post-processing]
  end
  Data --> sections[Section components] --> gate --> scenes
  api --> resend[(Resend API)]
  sections -. server .-> gh[(GitHub REST API<br/>'use cache' hourly)]
```

```
src/
├── app/            layout, page, globals.css (design system), api/contact, projects/[slug], SEO routes
├── components/     navigation · hero · about · skills · projects · cybersecurity · journey · github · contact · footer · ui · providers
├── three/          scenes/ (lazy-loaded canvases) · models/CyberCat · components/ · shaders/ · effects/
├── animations/     GSAP registration, Framer Motion variants
├── config/         site.ts — identity, links, SEO
├── data/           profile, projects, skills, journey, security (simulated)
├── hooks/ lib/ types/ utils/
```

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build
npm run start    # serve the production build
```

## Environment variables

Copy `.env.example` to `.env.local`. **All variables are optional.**

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, OG, sitemap and robots. Defaults to the Vercel URL. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional public email shown as a mailto link. Leave empty to hide it. |
| `GITHUB_TOKEN` | Raises the GitHub API rate limit. Server-only. |
| `RESEND_API_KEY` | Enables contact-form email delivery. |
| `CONTACT_TO_EMAIL` | Inbox that receives contact messages. Defaults to the site email in `src/config/site.ts`. |
| `CONTACT_FROM_EMAIL` | Verified sender address (defaults to `onboarding@resend.dev`). |

Without `RESEND_API_KEY`, the form still validates, but the API returns `503 not_configured` and the UI points visitors to email (if `NEXT_PUBLIC_CONTACT_EMAIL` is set) or LinkedIn.

### Connect the contact form (2 minutes)

1. Sign up at [resend.com](https://resend.com) with the same email the site shows (`naveenprasanthm55@gmail.com`). Without a verified domain, Resend only delivers to the account owner's address.
2. In Resend, go to **API Keys → Create API key** (permission: *Sending access*) and copy it.
3. In Vercel, open the project → **Settings → Environment Variables**, add `RESEND_API_KEY` with that key for Production, and save.
4. **Deployments → ⋯ → Redeploy.** Messages sent from the form now arrive in your inbox, with the visitor's address as *Reply-To*.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → import the repo**. The framework is auto-detected as Next.js, and the build command is `npm run build`.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. Security headers (CSP, HSTS, frame denial and more) come from `next.config.ts`.

## Editing content

- **Projects:** `src/data/projects.ts`. Set `repo` and `demo` only for real, verified URLs.
- **Profile, education, certifications:** `src/data/profile.ts`
- **Timeline:** `src/data/journey.ts`. Add hackathons here using the template in the file comment.
- **Links and SEO:** `src/config/site.ts`

## Content integrity

- Repository links were verified to exist (Dec 2026), and descriptions are paraphrased from each repository's own README.
- Every project links to its public repository under github.com/CY3ER-CAT. Numbers (accuracy, test counts, crops, languages) are taken from each README.
- Live demo links (YUVAA-3, yuvaa-dir-magic, gift-flower-garden) come from the previous portfolio. Check they still load before deploying.
- The cybersecurity globe and event log are decorative simulations and are labelled as such.
- GitHub numbers come only from the live API. Nothing is hard-coded.

## Screenshots

| | |
| --- | --- |
| ![Skills](docs/screenshots/desktop-skills.png) | ![Projects](docs/screenshots/desktop-projects.png) |
| ![Cybersecurity](docs/screenshots/desktop-cybersecurity.png) | ![Mobile](docs/screenshots/mobile-hero.png) |

## License

[MIT](LICENSE) © Naveenprasanth M ([@CY3ER-CAT](https://github.com/CY3ER-CAT))
