import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, FileCheck2 } from 'lucide-react';
import { CaseFileProject } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

interface CaseModalProps {
  project: CaseFileProject | null;
  reducedMotion: boolean;
  onClose: () => void;
}

export const CaseModal: React.FC<CaseModalProps> = ({
  project,
  reducedMotion,
  onClose,
}) => {
  const stampRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    soundEngine.playStampThud();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (stampRef.current && !reducedMotion) {
      gsap.fromTo(
        stampRef.current,
        { scale: 2.3, opacity: 0, rotate: -18 },
        { scale: 1, opacity: 1, rotate: -9, duration: 0.38, ease: 'back.out(2)' }
      );
    }

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, reducedMotion, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-white/25 bg-[#191615] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top case-file tab strip */}
        <div className="flex items-center justify-between border-b border-white/15 bg-[#111111] px-6 py-3.5">
          <div className="flex items-center gap-3 font-mono-case text-xs uppercase tracking-[0.2em]">
            <span className="rounded bg-[#A81010] px-2 py-0.5 font-bold text-white">
              {project.caseNumber}
            </span>
            <span className="text-white/60">{project.evidenceTag}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case file"
            className="rounded-full border border-white/20 p-1.5 text-white/80 transition hover:bg-white hover:text-[#111111]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-lg border border-white/15 bg-black">
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-64 w-full object-cover md:h-full"
            />
            {/* Animated CASE CLOSED stamp */}
            <div
              ref={stampRef}
              className="pointer-events-none absolute right-4 top-4 rounded border-4 border-[#e11d48] bg-[#111111]/85 px-3 py-1 font-mono-case text-sm font-bold tracking-[0.2em] text-[#e11d48] shadow-lg"
            >
              CASE CLOSED
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="font-mono-case text-xs uppercase tracking-[0.18em] text-[#9B918A]">
                {project.category} · {project.year}
              </p>
              <h3 id="case-modal-title" className="mt-1 font-editorial text-3xl text-white">
                {project.title}
              </h3>

              <div className="mt-4 rounded border border-white/15 bg-white/5 p-3">
                <span className="font-mono-case text-[10px] uppercase tracking-[0.2em] text-[#e11d48]">
                  THE CHARGE
                </span>
                <p className="mt-1 text-sm font-medium text-white/90">{project.charge}</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/75">{project.summary}</p>
            </div>

            <div>
              <span className="font-mono-case text-[10px] uppercase tracking-[0.2em] text-white/50">
                EVIDENCE LOGGED
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.deliverables.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/90"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-[#e11d48]" />
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
