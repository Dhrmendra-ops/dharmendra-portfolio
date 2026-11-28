import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EVIDENCE_SKILLS } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
  reducedMotion: boolean;
}

// Red string connections between note indices (percentage coordinates matching EVIDENCE_SKILLS)
const STRING_CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [4, 5],
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = pathRefs.current.filter(Boolean) as SVGLineElement[];
      lines.forEach((line) => {
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(lines, {
        strokeDashoffset: 0,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom 65%',
          scrub: 0.8,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-center px-6 py-24 sm:px-12 lg:px-20"
    >
      <style>{`
        @keyframes noteSway {
          0%, 100% { transform: rotate(var(--base-rot, 0deg)); }
          50% { transform: rotate(calc(var(--base-rot, 0deg) + 2.4deg)); }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-4">
          <div>
            <span className="font-mono-case text-[11px] uppercase tracking-[0.22em] text-[#e11d48]">
              04 // FORENSIC CAPABILITIES
            </span>
            <h2 className="mt-1 font-editorial text-4xl text-white sm:text-6xl">
              EVIDENCE BOARD
            </h2>
          </div>
          <p className="font-mono-case text-xs uppercase tracking-[0.15em] text-white/75">
            Tools &amp; disciplines linked to the scene of design
          </p>
        </div>

        {/* Corkboard wall frame */}
        <div className="corkboard-surface relative overflow-hidden rounded-2xl border-[10px] border-[#1f1610] p-6 shadow-[0_30px_70px_rgba(0,0,0,0.55)] sm:p-10 md:min-h-[560px]">
          {/* Thin inner white case-file guidelines */}
          <div className="pointer-events-none absolute inset-4 rounded border border-white/10" />

          {/* Red yarn SVG string connecting the notes on md+ viewports */}
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {STRING_CONNECTIONS.map(([fromIdx, toIdx], idx) => {
              const a = EVIDENCE_SKILLS[fromIdx];
              const b = EVIDENCE_SKILLS[toIdx];
              return (
                <line
                  key={`${a.id}-${b.id}`}
                  ref={(el) => {
                    pathRefs.current[idx] = el;
                  }}
                  x1={a.xPercent * 10}
                  y1={a.yPercent * 5.6}
                  x2={b.xPercent * 10}
                  y2={b.yPercent * 5.6}
                  stroke="#dc2626"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              );
            })}
          </svg>

          {/* Desktop absolute corkboard layout; Mobile clean responsive 2-col grid */}
          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:block md:h-[490px]">
            {EVIDENCE_SKILLS.map((skill, idx) => (
              <div
                key={skill.id}
                style={
                  {
                    '--base-rot': `${skill.rotate}deg`,
                    left: `${skill.xPercent}%`,
                    top: `${skill.yPercent}%`,
                    animationDelay: `${idx * 0.4}s`,
                  } as React.CSSProperties
                }
                className={`relative origin-top bg-[#F5F0E6] p-4 text-[#111111] shadow-[0_14px_28px_rgba(0,0,0,0.42)] md:absolute md:w-56 md:-translate-x-1/2 md:-translate-y-1/2 ${
                  reducedMotion ? '' : 'animate-[noteSway_4.5s_ease-in-out_infinite]'
                }`}
              >
                {/* Red pushpin at top-center */}
                <div
                  className="mx-auto -mt-6 mb-2 flex h-5 w-5 items-center justify-center rounded-full shadow-md ring-2 ring-white/40"
                  style={{ backgroundColor: skill.pinColor }}
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                </div>

                <div className="flex items-center justify-between border-b border-[#111111]/15 pb-1 font-mono-case text-[10px] tracking-[0.18em] text-[#A81010]">
                  <span>{skill.tag}</span>
                  <span>VERIFIED</span>
                </div>

                <h3 className="mt-2 font-editorial text-2xl leading-none text-[#111111]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#111111]/80">
                  {skill.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
