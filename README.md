# Dharmendra — Crime Case File 3D Portfolio

A scroll-driven, single-page 3D graphic design portfolio for **Dharmendra**, built with a playful **"jail / crime case file"** editorial concept.

## Tech Stack
- **React 18 + TypeScript + Vite**
- **React Three Fiber + @react-three/drei + Three.js** (fixed full-screen 3D canvas with a procedural chrome hero sculpture and lazy-loaded handcuffs GLB)
- **GSAP + ScrollTrigger** (scrubbed 3D exits, pinned horizontal Case Files gallery, line-by-line text reveals, SVG red-string evidence drawing, and background color interpolation)
- **Lenis** smooth scrolling
- **Tailwind CSS v4**
- **Web Audio API** optional synthesized sound effects (handcuff click, stamp thud, pushpin punch — off by default)

---

## Project Structure

```text
public/
├── models/
│   ├── mouse.glb               # Legacy asset; no longer loaded by the hero scene
│   └── handcuffs.glb           # Articulated 3D handcuffs (Chain, TopCuff, LowerLock, LowerJaw)
└── assets/
    ├── dharmendra.jpg          # About section mugshot/portrait photo
    ├── mouse-fallback.png      # Legacy asset; no longer loaded by the hero scene
    ├── handcuffs-fallback.png  # Flat PNG fallback if handcuffs.glb fails to load
    ├── case-01.png .. 06.png   # Case study cover images
    └── Dharmendra-CV-2026.pdf  # Downloadable CV release ticket

src/
├── components/
│   ├── three/                  # SceneCanvas, AbstractSculpture, Handcuffs, ModelFallback
│   ├── sections/               # HeroSection, AboutSection, WorkSection, SkillsSection, ProcessSection, ContactSection
│   └── ui/                     # LoadingScreen, CustomCursor, Navbar, SentenceTimeline, NazarTag, CaseModal
├── data/portfolioData.ts       # Projects, skills, process steps, contact links
├── hooks/                      # useLenisScroll, useReducedMotion
└── utils/soundEngine.ts        # Optional Web Audio API SFX
```

---

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## How to Customize the 3D Scene & Images

### 1. Hero sculpture and handcuffs
- The hero sculpture is generated procedurally in `src/components/three/AbstractSculpture.tsx`; adjust its control points and cross-section there to create a different form.
- The handcuffs model is `public/models/handcuffs.glb`. If it includes a node named `LowerJaw` pivoted at the cuff hinge, `src/components/three/Handcuffs.tsx` rotates it open during scroll exit and the Contact section.
- The handcuffs model uses `ModelErrorBoundary` (`src/components/three/ModelFallback.tsx`) and falls back to `public/assets/handcuffs-fallback.png` if loading fails.
- `public/models/mouse.glb` and `public/assets/mouse-fallback.png` are retained legacy assets and are not used by the scene.

### 2. Replacing Dharmendra's Portrait & Project Covers
- **About Portrait**: Replace `public/assets/dharmendra.jpg` (recommended 5:6 portrait ratio, e.g. `720×840`).
- **Case File Covers**: Replace `public/assets/case-01.png` through `public/assets/case-06.png` (recommended 10:7 landscape ratio, e.g. `800×560`), or update `coverImage`, `title`, `category`, `charge`, and `summary` inside `src/data/portfolioData.ts`.
- **CV PDF**: Replace `public/assets/Dharmendra-CV-2026.pdf` with your updated resume PDF (keep the same filename or update the `href` in `src/components/sections/ContactSection.tsx`).
