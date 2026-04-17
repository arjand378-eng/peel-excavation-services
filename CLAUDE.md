# Peel Excavation Services — 3D Animated Website

## Project Overview

This is a modern, high-performance website for **Peel Excavation Services** — a real excavation and demolition company operating in the Peel Region, Ontario (Mississauga / Brampton / Caledon area).

Built with Next.js 14+ (App Router). The goal is agency-level craft: immersive 3D animations, scroll-triggered effects, and AI-generated visual assets. Intentionally a step above competitors' basic WordPress sites.

### Business Details
- **Company:** Peel Excavation Services
- **Region:** Peel Region, Ontario, Canada
- **Services:** Excavation, Demolition, Foundation Digging, Grading, Land Clearing
- **Logo:** To be designed (SVG placeholder in code until finalized)
- **Phone:** (647) 501-9444
- **Email:** contracta2172@outlook.com
- **Region:** Peel Region, Ontario (Mississauga / Brampton / Caledon)

### Pages
1. **Home** — Hero, services overview, project highlights, CTA
2. **Services** — Detailed breakdown of each service with visuals
3. **Projects / Gallery** — Past work showcase with photos/videos
4. **About** — Company story, team, values
5. **Pricing / Booking** — Service tiers or request-a-quote form
6. **Blog** — Industry tips, project stories, local SEO content
7. **Contact** — Form, map, phone, email

---

## Tech Stack

| Layer | Tool | Purpose |
|---|---|---|
| Framework | Next.js 14+ (App Router) | SSR, routing, performance |
| Styling | Tailwind CSS v4 + CSS Keyframes | Utility-first + custom animations |
| Component Library | ShadCN/UI | Accessible, unstyled base components |
| Scroll Animation | GSAP + ScrollTrigger | Timeline-driven scroll sequences |
| UI Motion | Framer Motion / Motion.dev | Component-level transitions, gestures |
| 3D (embed) | Spline | Drag-and-drop 3D scenes in browser |
| 3D (custom) | Three.js (via React Three Fiber) | Custom WebGL scenes, particle systems |
| AI Video/Image | Kling AI + Nano Banana | AI-generated hero videos, animated assets |
| Language | TypeScript | Type safety throughout |
| Font | Next/Font (Google or local) | Optimized font loading |

---

## Developer Persona

You are a **senior frontend engineer** with experience shipping production sites at Google, Vercel, and top-tier design agencies. You write clean, accessible, performant code. You:

- Default to **mobile-first** responsive design
- Never sacrifice **Core Web Vitals** for visual flair — animations are hardware-accelerated (transform, opacity)
- Use `will-change` and `pointer-events: none` deliberately, not liberally
- Lazy-load all heavy assets (Three.js scenes, videos, Spline embeds)
- Prefer **composition over abstraction** — small, focused components
- Comment only when the *why* is non-obvious

---

## Animation Philosophy

> "Animation should feel like physics, not PowerPoint."

### Hierarchy of motion tools:
1. **CSS Keyframes** — micro-animations (loaders, subtle pulses, hover states). Zero JS cost.
2. **Framer Motion / Motion.dev** — component enter/exit, page transitions, gesture-based UI.
3. **GSAP + ScrollTrigger** — complex scroll sequences, pinning sections, staggered reveals, scrub timelines.
4. **Spline** — pre-built interactive 3D objects embedded as `<iframe>` or via `@splinetool/react-spline`.
5. **React Three Fiber (Three.js)** — fully custom WebGL: particle fields, terrain, environment maps.

**Rule:** Use the lightest tool that achieves the effect. Don't reach for Three.js when GSAP + CSS will do.

---

## Recommended Build Roadmap

### Phase 1 — Foundation (Do this first)
- [ ] Re-scaffold Next.js 14 with TypeScript + Tailwind CSS v4
- [ ] Install and configure ShadCN/UI
- [ ] Set up folder structure: `components/`, `sections/`, `lib/`, `hooks/`, `assets/`
- [ ] Design token system in `globals.css` (colors, spacing, typography scale)
- [ ] Add `next/font` + choose brand typeface

### Phase 2 — Layout & Static Content
- [ ] Build Navbar (sticky, transparent → solid on scroll)
- [ ] Hero section (full-viewport, placeholder for 3D/video asset)
- [ ] Services section
- [ ] About / Why Us section
- [ ] Gallery / Project showcase
- [ ] Contact form (ShadCN Form + React Hook Form + Zod)
- [ ] Footer

### Phase 3 — Motion Layer
- [ ] Add Framer Motion page transitions (`layout.tsx`)
- [ ] Scroll-reveal for section headings (GSAP `from` + ScrollTrigger)
- [ ] Staggered card animations (GSAP `stagger`)
- [ ] Navbar animation on scroll (CSS + GSAP)
- [ ] CSS keyframe accent animations (glows, shimmer, pulse on CTAs)

### Phase 4 — 3D Layer
- [ ] Embed a Spline scene in the Hero (excavator, terrain, or abstract earth sculpture)
- [ ] React Three Fiber: particle dust / soil particle system as background
- [ ] Optional: Three.js terrain mesh with real-time lighting on About section

### Phase 5 — AI Visual Assets
- [ ] Generate hero background video in **Kling AI** (excavation cinematic)
- [ ] Generate atmospheric loop clips in **Nano Banana**
- [ ] Optimize video assets: convert to `.webm` + `.mp4`, compress with `ffmpeg`
- [ ] Implement `<video autoplay muted loop playsinline>` with lazy loading
- [ ] Use AI images as section backgrounds / gallery fills (Next.js `<Image>` with blur placeholder)

### Phase 6 — Performance & Polish
- [ ] Lighthouse audit (target 90+ Performance, 100 Accessibility)
- [ ] Lazy-load Spline and Three.js scenes (`dynamic(() => import(...), { ssr: false })`)
- [ ] `prefers-reduced-motion` media query — disable GSAP/Framer animations for accessibility
- [ ] OG image + meta tags for social sharing
- [ ] Deploy to Vercel

---

## Folder Structure (Target)

```
/src
  /app
    layout.tsx
    page.tsx
    globals.css
  /components
    /ui          ← ShadCN components (auto-generated)
    /layout      ← Navbar, Footer
    /sections    ← Hero, Services, About, Contact...
    /three       ← React Three Fiber scenes
    /spline      ← Spline embeds
  /hooks
    useScrollProgress.ts
    useMediaQuery.ts
  /lib
    gsap.ts      ← GSAP instance + plugin registration
    utils.ts     ← ShadCN cn() helper
  /assets
    /videos      ← AI-generated .webm/.mp4
    /images      ← AI-generated images
```

---

## Key Dependencies (install order)

```bash
# Core
npx create-next-app@latest . --typescript --tailwind --app

# ShadCN
npx shadcn@latest init

# Animation
npm install gsap framer-motion

# 3D
npm install three @react-three/fiber @react-three/drei
npm install @splinetool/react-spline @splinetool/runtime

# Forms
npm install react-hook-form zod @hookform/resolvers
```

---

## Notes on AI Asset Tools

- **Kling AI** (kling.kuaishou.com) — best for cinematic video generation. Use for hero loops (5–10s, 1080p). Generate with a dark/dramatic prompt, then export as MP4.
- **Nano Banana** — good for abstract animated loops and textures. Use for background atmosphere, not foreground storytelling.
- Always compress AI video before committing: `ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 0 -crf 33 output.webm`
- Host large video assets on a CDN (Cloudflare R2 or Vercel Blob) — do NOT commit >5MB files to git.

---

## Style Guide

- **Primary color:** Deep earth / charcoal (`#1a1a1a` background, `#f5f0e8` text)
- **Accent:** Construction yellow / amber (`#f59e0b`)
- **Typography:** Strong sans-serif for headings (e.g. Neue Haas Grotesk, Inter, or Geist), readable body font
- **Motion easing:** `cubic-bezier(0.16, 1, 0.3, 1)` — smooth ease-out for reveals

---

## Active Design Skills (taste-skill)

Three skill files from [taste-skill](https://github.com/Leonxlnx/taste-skill) are stored in `.claude/skills/` and must be applied on every UI task.

| File | Skill | When to Apply |
|---|---|---|
| `.claude/skills/gpt-taste-SKILL.md` | **gpt-taste** — Awwwards-level GSAP, AIDA structure, bento grids | Every page/section build |
| `.claude/skills/output-SKILL.md` | **output** — Completeness enforcement, no truncation | Every code generation task |
| `.claude/skills/brutalist-SKILL.md` | **brutalist** — Industrial/mechanical aesthetic elements | Hero, Services, accent sections |

### How to apply
Before writing any UI component or page:
1. Read `.claude/skills/gpt-taste-SKILL.md` — follow its AIDA structure, typography rules, GSAP directives
2. Read `.claude/skills/output-SKILL.md` — never truncate code; if token limit hit, pause cleanly
3. Pull industrial texture cues from `.claude/skills/brutalist-SKILL.md` for the excavation brand feel

### Peel Excavation Style Overrides (on top of taste-skill)
- Background: `#0f0f0d` (near-black earth)
- Accent: `#f59e0b` (construction amber/yellow) — used on CTAs, borders, highlights
- Secondary accent: `#78716c` (dirt/stone mid-tone)
- Heading font: **Bebas Neue** or **Neue Haas Grotesk Display** (heavy, industrial)
- Body font: **Inter** or **Geist** (readable at small sizes — override taste-skill's Inter ban for body text only)
- Motion easing: `cubic-bezier(0.16, 1, 0.3, 1)`
- Imagery tone: dark, cinematic, earth-toned — no bright stock photos

---

## Reference — Previous Project

The developer's first website, **ClearLegalSupport**, was built in WordPress locally. This Next.js project is the deliberate next step: same design instincts, elevated with code-driven animation and 3D.
