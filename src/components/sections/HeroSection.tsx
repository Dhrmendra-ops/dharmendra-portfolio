import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { NazarTag } from '../ui/NazarTag';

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

  // Measure the "o" in "port" so the 3D handcuffs ring anchors directly onto it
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
        className="inline-block overflow-hidden align-bottom leading-[0.84]"
      >
        <span
          ref={trackO && ch === 'o' ? oLetterRef : undefined}
          className="hero-letter inline-block will-change-transform"
        >
          {ch}
        </span>
      </span>
    ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-4 pb-16 pt-16 sm:min-h-screen sm:px-12 sm:pb-20 sm:pt-20 lg:px-20"
    >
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

      {/* Main split composition: Left reserved for 3D gaming mouse, Right giant "port / folio" */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-0 sm:gap-8 lg:grid-cols-12">
        {/* Left spacer for 3D mouse visibility (and mobile height breathing room) */}
        <div className="h-[clamp(7rem,20vh,12rem)] lg:col-span-5 lg:h-[62vh]" aria-hidden="true" />

        {/* Right giant editorial title */}
        <div className="flex flex-col items-start lg:col-span-7 lg:pl-4">
          <h1
            className="font-editorial select-none text-[clamp(3.25rem,15vw,7.5rem)] tracking-[-0.04em] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.22)] sm:text-[clamp(4.8rem,15.5vw,13.5rem)] sm:tracking-[-0.03em]"
            aria-label="Portfolio — Dharmendra, Graphic designer | Station"
          >
            <span className="block">{renderWord('port', true)}</span>
            <span className="block">{renderWord('folio', false)}</span>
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
    </section>
  );
};
