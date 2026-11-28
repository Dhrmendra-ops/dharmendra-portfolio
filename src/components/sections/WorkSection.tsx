import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CASE_FILES, CaseFileProject } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  reducedMotion: boolean;
  onSelectCase: (project: CaseFileProject) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  reducedMotion,
  onSelectCase,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stampRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [closedIds, setClosedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Calculate exact horizontal scroll distance so the final card lands cleanly in view
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

      const horizontalTween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(1200, track.scrollWidth - window.innerWidth * 0.5)}`,
        },
      });

      // Slam CONFIDENTIAL / SOLVED stamps onto each card with scale + micro-shake as it enters
      stampRefs.current.forEach((stamp, idx) => {
        const card = cardRefs.current[idx];
        if (!stamp || !card) return;

        gsap.fromTo(
          stamp,
          { scale: 2.6, opacity: 0, rotate: -22 },
          {
            scale: 1,
            opacity: 1,
            rotate: idx % 2 === 0 ? -8 : 7,
            duration: 0.42,
            ease: 'back.out(2.2)',
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: 'left 82%',
              toggleActions: 'play none none reverse',
              onEnter: () => {
                // Micro-shake the card when the stamp slams down
                gsap.fromTo(
                  card,
                  { x: -3, y: 2 },
                  { x: 0, y: 0, duration: 0.16, ease: 'rough({ strength: 2, points: 6 })' }
                );
                if (idx < 2) soundEngine.playStampThud();
              },
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (reducedMotion) return;
    const card = cardRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.transform = `perspective(950px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (idx: number) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  const handleClickCard = (project: CaseFileProject) => {
    setClosedIds((prev) => ({ ...prev, [project.id]: true }));
    onSelectCase(project);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden py-20"
    >
      {/* Header row */}
      <div className="mx-auto mb-8 w-full max-w-7xl px-6 sm:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/20 pb-4">
          <div>
            <span className="font-mono-case text-[11px] uppercase tracking-[0.22em] text-[#e11d48]">
              03 // ARCHIVE DRAWER
            </span>
            <h2 className="mt-1 font-editorial text-4xl tracking-tight text-white sm:text-6xl">
              CASE FILES
            </h2>
          </div>
          <p className="max-w-sm font-mono-case text-xs uppercase tracking-[0.14em] text-white/70">
            6 active exhibits. Click any folder to inspect evidence and stamp case closed.
          </p>
        </div>
      </div>

      {/* Horizontal pinned track */}
      <div
        ref={trackRef}
        className={`flex items-stretch gap-6 px-6 sm:gap-8 sm:px-12 lg:px-20 ${
          reducedMotion ? 'overflow-x-auto pb-4' : 'w-max'
        }`}
      >
        {CASE_FILES.map((project, idx) => {
          const isClosed = Boolean(closedIds[project.id]);
          return (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-cursor="fingerprint"
              onPointerMove={(e) => handleCardMove(e, idx)}
              onPointerLeave={() => handleCardLeave(idx)}
              onClick={() => handleClickCard(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleClickCard(project);
                }
              }}
              className="group relative flex w-[82vw] max-w-[420px] shrink-0 flex-col justify-between rounded-xl border border-white/20 bg-[#191615]/95 p-5 shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-out will-change-transform sm:w-[390px]"
            >
              {/* Manila folder top tab + evidence tag */}
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded bg-[#A81010] px-2.5 py-1 font-mono-case text-xs font-bold tracking-[0.16em] text-white">
                  {project.caseNumber}
                </span>
                <span className="rounded border border-white/25 bg-black/40 px-2.5 py-0.5 font-mono-case text-[10px] tracking-[0.2em] text-[#F4EFE6]">
                  {project.evidenceTag}
                </span>
              </div>

              {/* Cover image + SLAM stamp */}
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-black">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                  className="aspect-[10/7] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Stamp: CONFIDENTIAL or SOLVED */}
                <div
                  ref={(el) => {
                    stampRefs.current[idx] = el;
                  }}
                  className={`pointer-events-none absolute left-3 top-3 rounded border-[3px] px-2.5 py-0.5 font-mono-case text-xs font-extrabold tracking-[0.2em] shadow-md ${
                    project.stamp === 'CONFIDENTIAL'
                      ? 'border-[#ef4444] bg-black/80 text-[#ef4444]'
                      : 'border-emerald-400 bg-black/80 text-emerald-400'
                  }`}
                >
                  {project.stamp}
                </div>

                {/* Click-through CASE CLOSED stamp */}
                {isClosed && (
                  <div className="pointer-events-none absolute bottom-3 right-3 rotate-[-10deg] rounded border-[3px] border-white bg-[#A81010]/95 px-3 py-1 font-mono-case text-xs font-extrabold tracking-[0.2em] text-white shadow-xl">
                    CASE CLOSED
                  </div>
                )}
              </div>

              {/* Card details */}
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <span className="font-mono-case text-[11px] uppercase tracking-[0.16em] text-[#9B918A]">
                    {project.category} · {project.year}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">
                    {project.charge}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition group-hover:bg-[#A81010] group-hover:border-[#A81010]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
