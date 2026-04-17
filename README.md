# Peel Excavation Services — Website

## How to start the website locally

Open Terminal, paste this, press Enter:

```
cd "/Users/arjan/Library/CloudStorage/OneDrive-UniversityofGuelph/CLAUDE PRACTICE/WEBSITE PRACTICE/PEEL EXCAVATION SERVICES" && npm run dev
```

Then open your browser and go to: **http://localhost:3000**

To stop the server: press `Ctrl + C` in Terminal.

---

## Folder map — what everything is

```
PEEL EXCAVATION SERVICES/
│
├── README.md              ← You are here. Your guide to the project.
├── CLAUDE.md              ← Instructions for Claude (AI). Don't edit.
│
├── src/                   ← ALL YOUR WEBSITE CODE LIVES HERE
│   ├── app/
│   │   ├── page.tsx       ← The home page. Add sections here.
│   │   ├── layout.tsx     ← Wraps every page (fonts, background colour)
│   │   └── globals.css    ← Global styles and brand colours
│   │
│   └── components/
│       ├── sections/      ← Each section of the website (Hero, Navbar, etc.)
│       │   └── Hero.tsx   ← The hero section with the video background
│       └── ui/            ← Buttons and form components (auto-generated)
│
├── public/                ← Images, videos, and other media files
│   └── excavation.mp4     ← Your hero background video
│
│
│  --- CONFIG FILES (required by Next.js — do not move or delete) ---
│
├── package.json           ← List of all installed libraries
├── tsconfig.json          ← TypeScript settings
├── next.config.ts         ← Next.js settings
├── components.json        ← ShadCN UI settings
├── eslint.config.mjs      ← Code style rules
├── postcss.config.mjs     ← Required for Tailwind CSS to work
└── next-env.d.ts          ← Auto-generated TypeScript helper (ignore)
```

---

## The simple rule

> If you want to change the website → go into **`src/`**
> If you want to add a photo or video → go into **`public/`**
> Everything else at the root → config, leave it alone

---

## Libraries installed

| Library | What it does |
|---|---|
| Next.js | The framework that runs the website |
| Tailwind CSS | Styling with simple class names |
| ShadCN/UI | Pre-built buttons, forms, etc. |
| Framer Motion | Smooth entrance animations |
| GSAP | Advanced scroll animations (coming soon) |
| Three.js / R3F | 3D graphics in the browser (coming soon) |
| Spline | Drag-and-drop 3D scenes (coming soon) |

---

## Business info

- **Phone:** (647) 501-9444
- **Email:** contracta2172@outlook.com
- **Area:** Mississauga · Brampton · Caledon, Ontario
