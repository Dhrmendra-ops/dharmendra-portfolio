import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseLenisOptions {
  enabled: boolean;
  reducedMotion: boolean;
  onScrollDirection?: (direction: 'up' | 'down', scrollY: number) => void;
  onProgress?: (progress: number) => void;
}

export function useLenisScroll({
  enabled,
  reducedMotion,
  onScrollDirection,
  onProgress,
}: UseLenisOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let lastY = window.scrollY || 0;

    if (reducedMotion) {
      const handleNativeScroll = () => {
        const currentY = window.scrollY || 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        onProgress?.(Math.min(1, Math.max(0, currentY / maxScroll)));
        if (Math.abs(currentY - lastY) > 6) {
          onScrollDirection?.(currentY > lastY ? 'down' : 'up', currentY);
          lastY = currentY;
        }
        ScrollTrigger.update();
      };
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { scroll: number; progress: number; direction: number }) => {
      ScrollTrigger.update();
      onProgress?.(e.progress);
      if (Math.abs(e.scroll - lastY) > 8) {
        onScrollDirection?.(e.direction >= 0 ? 'down' : 'up', e.scroll);
        lastY = e.scroll;
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, reducedMotion, onScrollDirection, onProgress]);

  const scrollTo = (target: string | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.2 });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return { scrollTo };
}
