import React from 'react';

interface SentenceTimelineProps {
  progress: number;
}

/**
 * Scroll progress bar styled as a "sentence timeline" (years served / bail status).
 */
export const SentenceTimeline: React.FC<SentenceTimelineProps> = ({ progress }) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const statusLabel =
    pct < 18
      ? 'BOOKING'
      : pct < 38
        ? 'MUGSHOT & FILE'
        : pct < 62
          ? 'EVIDENCE REVIEW'
          : pct < 85
            ? 'INTERROGATION'
            : 'BAIL GRANTED';

  return (
    <div
      className="pointer-events-none fixed bottom-3 left-1/2 z-40 w-[min(92vw,540px)] -translate-x-1/2 select-none"
      aria-hidden="true"
    >
      <div className="rounded-full border border-white/25 bg-[#111111]/80 px-4 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        <div className="mb-1 flex items-center justify-between font-mono-case text-[10px] uppercase tracking-[0.18em] text-white/75">
          <span>SENTENCE TIMELINE</span>
          <span className="text-white">
            {statusLabel} · {pct}%
          </span>
        </div>
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          {/* Ruler notches */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 19%, rgba(255,255,255,0.6) 19.5%, transparent 20%)',
            }}
          />
          <div
            className="h-full rounded-full bg-[#e11d48] transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
};
