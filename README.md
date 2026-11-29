# Dharmendra — Crime Case File 3D Portfolio

A scroll-driven, single-page 3D graphic design portfolio for **Dharmendra**, built with a playful **"jail / crime case file"** editorial concept.

## Tech Stack
- **React 18 + TypeScript + Vite**
- **React Three Fiber + @react-three/drei + Three.js** (fixed full-screen 3D canvas for the lazy-loaded handcuffs GLB)
- **Canvas image sequence** (scroll-scrubbed mouse disassembly in the hero)
- **GSAP + ScrollTrigger** (scrubbed 3D exits, pinned horizontal Case Files gallery, line-by-line text reveals, SVG red-string evidence drawing, and background color interpolation)
- **Lenis** smooth scrolling
- **Tailwind CSS v4**
- **Web Audio API** optional synthesized sound effects (handcuff click, stamp thud, pushpin punch — off by default)

---

## Project Structure

```text
public/
├── models/
│   └── handcuffs.glb           # Articulated 3D handcuffs (Chain, TopCuff, LowerLock, LowerJaw)
├── frames/mouse/
│   ├── desktop/                # 1920px WebP scroll sequence
│   └── mobile/                 # 1280px WebP scroll sequence
└── assets/
    ├── dharmendra.jpg          # About section mugshot/portrait photo
    ├── handcuffs-fallback.png  # Flat PNG fallback if handcuffs.glb fails to load
    ├── case-01.png .. 06.png   # Case study cover images
    └── Dharmendra-CV-2026.pdf  # Downloadable CV release ticket

src/
├── components/
│   ├── three/                  # SceneCanvas, Handcuffs, ModelFallback
│   ├── sections/               # HeroSection, AboutSection, WorkSection, SkillsSection, ProcessSection, ContactSection
│   │   └── MouseExplode.tsx    # Canvas-based mouse image sequence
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

### 1. Hero sequence and handcuffs
- The mouse image sequence is in `public/frames/mouse/desktop` and `public/frames/mouse/mobile`. The sequence length and frame-loading behavior are configured in `src/components/sections/MouseExplode.tsx`.
- The hero scrub range is controlled by the `h-[280svh]` class in `src/components/sections/HeroSection.tsx`; increase it for a slower sequence or decrease it for a faster one.
- The scroll-follow easing is the `0.18` lerp factor in `src/components/sections/MouseExplode.tsx`; increase it for a snappier response or decrease it for smoother lag.
- The handcuffs model is `public/models/handcuffs.glb`. If it includes a node named `LowerJaw` pivoted at the cuff hinge, `src/components/three/Handcuffs.tsx` rotates it open during scroll exit and the Contact section.
- The handcuffs model uses `ModelErrorBoundary` (`src/components/three/ModelFallback.tsx`) and falls back to `public/assets/handcuffs-fallback.png` if loading fails.

### 2. Replacing Dharmendra's Portrait & Project Covers
- **About Portrait**: Replace `public/assets/dharmendra.jpg` (recommended 5:6 portrait ratio, e.g. `720×840`).
- **Case File Covers**: Replace `public/assets/case-01.png` through `public/assets/case-06.png` (recommended 10:7 landscape ratio, e.g. `800×560`), or update `coverImage`, `title`, `category`, `charge`, and `summary` inside `src/data/portfolioData.ts`.
- **CV PDF**: Replace `public/assets/Dharmendra-CV-2026.pdf` with your updated resume PDF (keep the same filename or update the `href` in `src/components/sections/ContactSection.tsx`).
