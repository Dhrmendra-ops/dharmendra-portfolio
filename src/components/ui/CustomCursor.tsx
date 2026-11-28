import React, { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

type CursorVariant = 'default' | 'link' | 'fingerprint';

/**
 * Custom desktop cursor:
 * - Default: compact magnifying glass
 * - Over links/buttons: enlarged magnifying glass with crosshair highlight
 * - Over case-file project cards: biometric fingerprint scanner badge
 */
export const CustomCursor: React.FC<CustomCursorProps> = ({ reducedMotion }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="fingerprint"]')) {
        setVariant('fingerprint');
      } else if (target.closest('a, button, [data-cursor="link"]')) {
        setVariant('link');
      } else {
        setVariant('default');
      }
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.24;
      curY += (mouseY - curY) * 0.24;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      aria-hidden="true"
    >
      {variant === 'fingerprint' ? (
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[#A81010]/90 text-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-transform duration-150 scale-105">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3a9 9 0 0 0-9 9c0 3 1 5.5 2.5 7.5" strokeLinecap="round" />
            <path d="M12 3a9 9 0 0 1 9 9c0 2.3-.7 4.4-1.8 6.2" strokeLinecap="round" />
            <path d="M12 6.5a5.5 5.5 0 0 0-5.5 5.5c0 2.5.8 4.6 2 6.4" strokeLinecap="round" />
            <path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5c0 2-.5 3.8-1.4 5.4" strokeLinecap="round" />
            <path d="M12 10a2 2 0 0 0-2 2c0 2 .6 3.8 1.6 5.2" strokeLinecap="round" />
            <path d="M12 10a2 2 0 0 1 2 2c0 1.4-.4 2.7-1 3.8" strokeLinecap="round" />
          </svg>
        </div>
      ) : (
        <div
          className={`flex items-center justify-center transition-transform duration-150 ${
            variant === 'link' ? 'scale-150' : 'scale-100'
          }`}
        >
          {/* Magnifying glass cursor */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
          >
            <circle
              cx="11.5"
              cy="11.5"
              r="7.5"
              fill={variant === 'link' ? 'rgba(255,255,255,0.18)' : 'rgba(17,17,17,0.22)'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <circle cx="11.5" cy="11.5" r="1.5" fill="#FFFFFF" />
            <line
              x1="17.2"
              y1="17.2"
              x2="24"
              y2="24"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
