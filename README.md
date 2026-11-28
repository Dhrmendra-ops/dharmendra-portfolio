# Dharmendra — Crime Case File 3D Portfolio

A scroll-driven, single-page 3D graphic design portfolio for **Dharmendra**, built with a playful **"jail / crime case file"** editorial concept.

## Tech Stack
- **React 18 + TypeScript + Vite**
- **React Three Fiber + @react-three/drei + Three.js** (fixed full-screen 3D canvas with lazy-loaded GLB models and automatic PNG plane fallbacks)
- **GSAP + ScrollTrigger** (scrubbed 3D exits, pinned horizontal Case Files gallery, line-by-line text reveals, SVG red-string evidence drawing, and background color interpolation)
- **Lenis** smooth scrolling
- **Tailwind CSS v4**
- **Web Audio API** optional synthesized sound effects (handcuff click, stamp thud, pushpin punch — off by default)

---

## Project Structure

```text
public/
├── models/
│   ├── mouse.glb               # 3D gaming mouse model ("BATCH NUMBER" + "V" logo)
│   └── handcuffs.glb           # Articulated 3D handcuffs (Chain, TopCuff, LowerLock, LowerJaw)
└── assets/
    ├── dharmendra.jpg          # About section mugshot/portrait photo
    ├── mouse-fallback.png      # Flat PNG fallback if mouse.glb fails to load
    ├── handcuffs-fallback.png  # Flat PNG fallback if handcuffs.glb fails to load
    ├── case-01.png .. 06.png   # Case study cover images
    └── Dharmendra-CV-2026.pdf  # Downloadable CV release ticket

src/
├── components/
│   ├── three/                  # SceneCanvas, GamingMouse, Handcuffs, ModelFallback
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

## How to Replace 3D Models & Images

### 1. Replacing the 3D Models (`/models/mouse.glb` & `/models/handcuffs.glb`)
1. Export your models as binary **`.glb`** files (recommended triangle budget: under 50k triangles for steady 60fps).
2. Overwrite:
   - `public/models/mouse.glb`
   - `public/models/handcuffs.glb`
3. **Optional articulated unlock on handcuffs**: If your `handcuffs.glb` includes a node named `LowerJaw` pivoted at the cuff hinge, `src/components/three/Handcuffs.tsx` automatically rotates `LowerJaw` open during scroll exit and Section 6 (`POST YOUR BAIL`).
4. **Automatic PNG Fallback**: Both models are wrapped in `ModelErrorBoundary` (`src/components/three/ModelFallback.tsx`). If either `.glb` fails to load or is missing, it seamlessly falls back to `public/assets/mouse-fallback.png` or `public/assets/handcuffs-fallback.png` on a 3D plane with the exact same pendulum, parallax, and GSAP scroll animations.

### 2. Replacing Dharmendra's Portrait & Project Covers
- **About Portrait**: Replace `public/assets/dharmendra.jpg` (recommended 5:6 portrait ratio, e.g. `720×840`).
- **Case File Covers**: Replace `public/assets/case-01.png` through `public/assets/case-06.png` (recommended 10:7 landscape ratio, e.g. `800×560`), or update `coverImage`, `title`, `category`, `charge`, and `summary` inside `src/data/portfolioData.ts`.
- **CV PDF**: Replace `public/assets/Dharmendra-CV-2026.pdf` with your updated resume PDF (keep the same filename or update the `href` in `src/components/sections/ContactSection.tsx`).
