import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneCanvas } from './components/three/SceneCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { SentenceTimeline } from './components/ui/SentenceTimeline';
import { CaseModal } from './components/ui/CaseModal';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { WorkSection } from './components/sections/WorkSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ContactSection } from './components/sections/ContactSection';
import { CaseFileProject } from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisScroll } from './hooks/useLenisScroll';
import { soundEngine } from './utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reducedMotion = useReducedMotion();
  const [introReady, setIntroReady] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseFileProject | null>(null);
  const [oAnchorOffset, setOAnchorOffset] = useState<{ x: number; y: number } | null>(null);

  const backdropRef = useRef<HTMLDivElement>(null);

  const handleDirectionChange = useCallback((dir: 'up' | 'down', scrollY: number) => {
    if (scrollY < 80) {
      setNavVisible(true);
    } else {
      setNavVisible(dir === 'up');
    }
  }, []);

  const { scrollTo } = useLenisScroll({
    enabled: introReady,
    reducedMotion,
    onScrollDirection: handleDirectionChange,
    onProgress: setScrollProgress,
  });

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  // Smooth background color interpolation across all 6 crime-file chapters
  useEffect(() => {
    const bg = backdropRef.current;
    if (!bg) return;

    const transitions: Array<{ triggerId: string; from: string; to: string }> = [
      { triggerId: 'about', from: '#A81010', to: '#9B918A' },
      { triggerId: 'work', from: '#9B918A', to: '#1A1716' },
      { triggerId: 'skills', from: '#1A1716', to: '#2E231C' },
      { triggerId: 'process', from: '#2E231C', to: '#111111' },
      { triggerId: 'contact', from: '#111111', to: '#A81010' },
    ];

    const ctx = gsap.context(() => {
      gsap.set(bg, { backgroundColor: '#A81010' });

      transitions.forEach(({ triggerId, from, to }) => {
        const el = document.getElementById(triggerId);
        if (!el) return;
        gsap.fromTo(
          bg,
          { backgroundColor: from },
          {
            backgroundColor: to,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 25%',
              scrub: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen w-full text-white">
      {/* Fixed interpolated background color layer */}
      <div
        ref={backdropRef}
        className="fixed inset-0 z-0 bg-[#A81010]"
        aria-hidden="true"
      />

      {/* Subtle cinema film grain overlay */}
      <div
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-35 mix-blend-overlay"
        aria-hidden="true"
      />

      {/* Fixed full-screen 3D canvas for the handcuffs scene */}
      <SceneCanvas
        introReady={introReady}
        reducedMotion={reducedMotion}
        oAnchorOffset={oAnchorOffset}
      />

      {/* Global Chrome */}
      <LoadingScreen
        reducedMotion={reducedMotion}
        onComplete={() => setIntroReady(true)}
      />
      <CustomCursor reducedMotion={reducedMotion} />
      <Navbar
        visible={navVisible}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onNavigate={(target) => scrollTo(target)}
      />
      <SentenceTimeline progress={scrollProgress} />

      {/* Scroll-driven HTML Sections */}
      <main className="relative z-10">
        <HeroSection
          introReady={introReady}
          reducedMotion={reducedMotion}
          onOAnchorChange={setOAnchorOffset}
          onScrollToAbout={() => scrollTo('#about')}
        />
        <AboutSection reducedMotion={reducedMotion} />
        <WorkSection
          reducedMotion={reducedMotion}
          onSelectCase={setSelectedCase}
        />
        <SkillsSection reducedMotion={reducedMotion} />
        <ProcessSection reducedMotion={reducedMotion} />
        <ContactSection />
      </main>

      {/* Case File Inspection Modal */}
      <CaseModal
        project={selectedCase}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}

export default App;
