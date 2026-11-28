import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  reducedMotion: boolean;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const redFillRef = useRef<HTMLDivElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const redFill = redFillRef.current;
    const scanner = scannerRef.current;
    if (!section || !redFill || !scanner || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Fill the vertical timeline track with red + move the fingerprint scanner down on scroll
      gsap.fromTo(
        redFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        scanner,
        { top: '0%' },
        {
          top: '96%',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      stepRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-24 sm:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-14 border-b border-white/20 pb-4">
          <span className="font-mono-case text-[11px] uppercase tracking-[0.22em] text-[#e11d48]">
            05 // BOOKING PROCEDURE
          </span>
          <h2 className="mt-1 font-editorial text-4xl text-white sm:text-6xl">
            FROM ARREST TO VERDICT
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-12 sm:pl-16">
          {/* Base timeline line */}
          <div className="absolute bottom-2 left-4 top-2 w-[3px] bg-white/15 sm:left-6">
            {/* Red scroll-filled track */}
            <div
              ref={redFillRef}
              className="h-full w-full origin-top bg-[#e11d48]"
              style={reducedMotion ? { transform: 'scaleY(1)' } : undefined}
            />

            {/* Moving fingerprint-scan badge */}
            <div
              ref={scannerRef}
              className="absolute left-1/2 top-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#e11d48] bg-[#111111] shadow-[0_0_20px_rgba(225,29,72,0.75)]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3a9 9 0 0 0-9 9c0 3 1 5.5 2.5 7.5" strokeLinecap="round" />
                <path d="M12 3a9 9 0 0 1 9 9c0 2.3-.7 4.4-1.8 6.2" strokeLinecap="round" />
                <path d="M12 7a5 5 0 0 0-5 5c0 2.2.7 4 1.8 5.6" strokeLinecap="round" />
                <path d="M12 7a5 5 0 0 1 5 5c0 1.8-.4 3.4-1.2 4.8" strokeLinecap="round" />
                <path d="M12 11v4" stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="space-y-10">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className="relative rounded-xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:border-white/35"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-case text-xs font-bold uppercase tracking-[0.2em] text-[#e11d48]">
                    STEP {item.step} · {item.code}
                  </span>
                  <span className="font-mono-case text-[11px] text-white/55">
                    {item.subtitle}
                  </span>
                </div>
                <h3 className="mt-2 font-editorial text-3xl text-white sm:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
