import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { NazarTag } from '../ui/NazarTag';
import { MouseExplode } from './MouseExplode';

interface HeroSectionProps {
  introReady: boolean;
  reducedMotion: boolean;
  onOAnchorChange: (coords: { x: number; y: number }) => void;
  onScrollToAbout: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  introReady,
  reducedMotion,
  onOAnchorChange,
  onScrollToAbout,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const oLetterRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  // Keep the 3D handcuffs ring anchored to the first O in the title.
  useEffect(() => {
    const updateAnchor = () => {
      const el = oLetterRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Top-inner rim of the "o" in NDC coordinates (-1..+1)
      const cx = rect.left + rect.width * 0.52;
      const cy = rect.top + rect.height * 0.22;
      const ndcX = (cx / window.innerWidth) * 2 - 1;
      const ndcY = -((cy / window.innerHeight) * 2 - 1);
      onOAnchorChange({ x: ndcX, y: ndcY });
    };

    updateAnchor();
    const timer = setTimeout(updateAnchor, 350);
    window.addEventListener('resize', updateAnchor);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateAnchor);
    };
  }, [onOAnchorChange]);

  // Intro staggered letter reveal once booking loader completes
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const letters = root.querySelectorAll('.hero-letter');
    if (!introReady) {
      gsap.set(letters, { yPercent: 115, opacity: 0 });
      if (subtitleRef.current) gsap.set(subtitleRef.current, { y: 20, opacity: 0 });
      if (metaRef.current) gsap.set(metaRef.current, { opacity: 0 });
      return;
    }

    if (reducedMotion) {
      gsap.set(letters, { yPercent: 0, opacity: 1 });
      if (subtitleRef.current) gsap.set(subtitleRef.current, { y: 0, opacity: 1 });
      if (metaRef.current) gsap.set(metaRef.current, { opacity: 1 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.05 });
    tl.to(letters, {
      yPercent: 0,
      opacity: 1,
      duration: 0.78,
      stagger: 0.055,
      ease: 'power4.out',
    })
      .to(
        subtitleRef.current,
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
        '-=0.35'
      )
      .to(metaRef.current, { opacity: 1, duration: 0.6 }, '-=0.4');

    return () => {
      tl.kill();
    };
  }, [introReady, reducedMotion]);

  const renderWord = (word: string, trackO = false) =>
    word.split('').map((ch, idx) => (
      <span
        key={`${word}-${idx}`}
        ref={trackO && idx === word.indexOf('O') ? oLetterRef : undefined}
        className="hero-letter inline-block"
        aria-hidden="true"
      >
        {ch}
      </span>
    ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[280svh] w-full"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between px-4 pb-16 pt-16 sm:px-12 sm:pb-20 sm:pt-20 lg:px-20">
        {/* Thin white case-file line details */}
        <div className="pointer-events-none absolute inset-x-6 top-20 h-[1px] bg-white/20 sm:inset-x-12" />
        <div className="pointer-events-none absolute inset-x-6 bottom-16 h-[1px] bg-white/20 sm:inset-x-12" />

        {/* Top row: Nazar tag on the left, case-file intake code on the right */}
        <div className="relative z-10 flex items-start justify-between pt-3">
          <NazarTag reducedMotion={reducedMotion} />

          <div
            ref={metaRef}
            className="hidden text-right font-mono-case text-[11px] uppercase tracking-[0.22em] text-white/75 sm:block"
          >
            <div>CASE FILE // DH-01</div>
            <div className="mt-1 text-white/50">STATUS: UNDER CUSTODY</div>
          </div>
        </div>

        {/* Main split composition: mouse disassembly at left, title at right */}
        <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12">
          <div className="mx-auto w-[min(100%,32rem)] lg:col-span-5 lg:w-full">
            <MouseExplode reducedMotion={reducedMotion} />
          </div>

          {/* Right title */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-7 lg:pl-4">
            <h1
              className="font-hero-display select-none whitespace-nowrap text-[clamp(2.375rem,7.5vw,8rem)] leading-[1.15] tracking-[-0.055em] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
              aria-label="Portfolio — Dharmendra, Graphic designer | Station"
            >
              {renderWord('PORTFOLIO', true)}
            </h1>

            <p
              ref={subtitleRef}
              className="mt-4 flex flex-wrap items-center gap-3 text-base font-medium tracking-wide text-white/95 sm:mt-5 sm:text-xl md:text-2xl"
            >
              <span>Graphic designer</span>
              <span className="inline-block h-5 w-[2px] bg-white/70" aria-hidden="true" />
              <span className="font-mono-case text-sm uppercase tracking-[0.22em] sm:text-base">
                Station
              </span>
            </p>
          </div>
        </div>

        {/* Bottom case-file prompt */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 pt-4">
          <span className="font-mono-case text-[9px] uppercase tracking-[0.16em] text-white/65 sm:text-[11px] sm:tracking-[0.2em]">
            SCROLL TO OPEN DOSSIER
          </span>
          <button
            type="button"
            onClick={onScrollToAbout}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/20 px-4 py-1.5 font-mono-case text-xs uppercase tracking-[0.16em] text-white backdrop-blur-sm transition hover:bg-white hover:text-[#A81010]"
          >
            <span>Inspect File</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
