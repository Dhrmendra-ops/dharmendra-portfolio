import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

/**
 * Crime-station booking loader with animated fingerprint scanner,
 * live percentage readout, and curtain wipe transition into the Hero.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  reducedMotion,
  onComplete,
}) => {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scanBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter = { val: 0 };
    const duration = reducedMotion ? 0.45 : 1.75;

    const tl = gsap.timeline({
      onComplete: () => {
        if (!overlayRef.current) {
          setDone(true);
          onComplete();
          return;
        }
        gsap.to(overlayRef.current, {
          yPercent: -100,
          duration: reducedMotion ? 0.25 : 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            setDone(true);
            onComplete();
          },
        });
      },
    });

    tl.to(counter, {
      val: 100,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => setPercent(Math.round(counter.val)),
    });

    if (scanBarRef.current && !reducedMotion) {
      gsap.to(scanBarRef.current, {
        y: 120,
        duration: 0.85,
        repeat: 2,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    return () => {
      tl.kill();
    };
  }, [reducedMotion, onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111] px-6 text-white"
      role="status"
      aria-live="polite"
    >
      {/* Case-file thin border frame */}
      <div className="pointer-events-none absolute inset-4 border border-white/15 sm:inset-8" />
      <div className="pointer-events-none absolute left-8 top-8 hidden font-mono-case text-[11px] uppercase tracking-[0.22em] text-white/50 sm:block">
        PRECINCT // INTAKE TERMINAL 04
      </div>
      <div className="pointer-events-none absolute right-8 top-8 hidden font-mono-case text-[11px] uppercase tracking-[0.22em] text-[#A81010] sm:block">
        FILE NO. DH-2026
      </div>

      {/* Fingerprint Scanner Box */}
      <div className="relative mb-7 flex h-36 w-36 items-center justify-center overflow-hidden rounded-xl border border-white/25 bg-black/50 p-4 shadow-[0_0_50px_rgba(168,16,16,0.3)]">
        {/* Corner brackets */}
        <span className="absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#A81010]" />
        <span className="absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-[#A81010]" />
        <span className="absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-[#A81010]" />
        <span className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#A81010]" />

        {/* Fingerprint SVG */}
        <svg viewBox="0 0 100 100" className="h-24 w-24 text-white/85" fill="none">
          <path d="M50 18 C32 18 22 31 22 50 C22 65 27 78 36 85" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 18 C68 18 78 31 78 50 C78 63 74 75 67 83" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 26 C37 26 29 36 29 50 C29 63 34 74 42 82" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 26 C63 26 71 36 71 50 C71 61 68 71 61 79" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 34 C41 34 36 41 36 51 C36 62 40 71 47 78" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 34 C59 34 64 41 64 51 C64 60 61 69 55 76" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 42 C45 42 43 46 43 52 C43 60 46 67 51 73" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 42 C55 42 57 46 57 52 C57 58 55 64 51 69" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 49 L50 61" stroke="#A81010" strokeWidth="2.8" strokeLinecap="round" />
        </svg>

        {/* Moving red laser scan line */}
        <div
          ref={scanBarRef}
          className="absolute left-0 right-0 top-1 h-0.5 bg-[#ff2a2a] shadow-[0_0_12px_3px_rgba(255,42,42,0.85)]"
        />
      </div>

      <p className="font-mono-case text-xs tracking-[0.32em] text-white/85 sm:text-sm">
        BOOKING IN PROGRESS…
      </p>

      {/* Percentage & slim progress track */}
      <div className="mt-4 flex w-56 flex-col items-center gap-2">
        <div className="h-[2px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#A81010] transition-[width] duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="font-mono-case text-lg font-bold tabular-nums text-white">
          {percent}%
        </span>
      </div>
    </div>
  );
};
