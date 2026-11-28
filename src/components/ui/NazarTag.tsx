import React from 'react';

interface NazarTagProps {
  reducedMotion: boolean;
}

/**
 * Top-left hanging tag ("NAZAR") with yellow lemons charm inspired by Indian nazar-battu.
 */
export const NazarTag: React.FC<NazarTagProps> = ({ reducedMotion }) => {
  return (
    <div
      className={`select-none inline-flex items-start gap-0.5 origin-top ${
        reducedMotion ? '' : 'animate-[nazarSway_4.2s_ease-in-out_infinite]'
      }`}
      aria-label="Nazar studio mark"
    >
      <style>{`
        @keyframes nazarSway {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>

      <div className="relative flex flex-col items-center">
        {/* Top metal ring & hanging string */}
        <div className="h-3.5 w-3.5 rounded-full border-2 border-neutral-200 bg-transparent shadow-sm" />
        <div className="h-2.5 w-[2px] bg-neutral-200" />

        {/* White rounded tag reading NA / ZA / R */}
        <div className="relative -mt-1 flex flex-col items-center justify-center rounded-md bg-white px-2.5 py-2 text-[#A81010] shadow-[0_8px_18px_rgba(0,0,0,0.35)] -rotate-6">
          {/* Eyelet hole */}
          <span className="mb-1 h-2 w-2 rounded-full border border-[#A81010]/40 bg-[#A81010]" />
          <span className="font-mono-case text-[11px] font-bold leading-none tracking-tight">
            NA
          </span>
          <span className="font-mono-case text-[11px] font-bold leading-none tracking-tight">
            ZA
          </span>
          <span className="font-editorial text-sm leading-none">R</span>
        </div>

        {/* 3 Yellow lemons + dark chili bead hanging along the side */}
        <div className="pointer-events-none absolute left-8 top-4 flex flex-col items-center">
          <svg width="34" height="58" viewBox="0 0 34 58" fill="none">
            <path d="M4 2 C12 10, 18 28, 22 52" stroke="#E5E5E5" strokeWidth="1.5" />
            <ellipse cx="10" cy="14" rx="7.5" ry="5" transform="rotate(-15 10 14)" fill="#FACC15" />
            <ellipse cx="11" cy="13" rx="2.5" ry="1.2" transform="rotate(-15 11 13)" fill="#FEF08A" />
            <ellipse cx="15" cy="27" rx="7.5" ry="5" transform="rotate(-10 15 27)" fill="#EAB308" />
            <ellipse cx="16" cy="26" rx="2.5" ry="1.2" transform="rotate(-10 16 26)" fill="#FEF08A" />
            <ellipse cx="20" cy="40" rx="6.5" ry="4.5" transform="rotate(-8 20 40)" fill="#FACC15" />
            <path d="M21 45 C24 49, 26 53, 24 56 C21 53, 19 49, 21 45 Z" fill="#15803D" />
          </svg>
        </div>
      </div>
    </div>
  );
};
