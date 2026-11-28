import React, { useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (target: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  soundOn,
  onToggleSound,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (target: string) => {
    onNavigate(target);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 sm:py-4">
        {/* Left badge */}
        <button
          type="button"
          onClick={() => navigate('#hero')}
          className="group flex items-center gap-2 rounded-full border border-white/25 bg-[#111111]/65 px-3.5 py-1.5 backdrop-blur-md transition hover:border-white"
        >
          <span className="h-2 w-2 rounded-full bg-[#A81010] transition group-hover:scale-125" />
          <span className="font-mono-case text-[9px] font-semibold uppercase tracking-[0.12em] text-white sm:text-[11px] sm:tracking-[0.18em]">
            Dharmendra // #2026
          </span>
        </button>

        {/* Center/Right links + Sound toggle */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/25 bg-[#111111]/70 px-2 py-1 backdrop-blur-md md:flex md:gap-2 md:px-3"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => navigate(item.href)}
              className="rounded-full px-2.5 py-1 text-xs font-medium tracking-wide text-white/85 transition hover:bg-white hover:text-[#111111] sm:px-3.5 sm:text-sm"
            >
              {item.label}
            </button>
          ))}

          <span className="mx-0.5 h-4 w-[1px] bg-white/20" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundOn ? 'Sound effects ON' : 'Sound effects OFF'}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-case text-[11px] uppercase tracking-wider transition ${
              soundOn
                ? 'bg-[#A81010] text-white'
                : 'text-white/70 hover:bg-white/15 hover:text-white'
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundOn ? 'SFX ON' : 'SFX OFF'}</span>
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111111]/70 text-white backdrop-blur-md md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {menuOpen && (
          <nav
            id="mobile-primary-navigation"
            aria-label="Primary navigation"
            className="absolute right-4 top-full mt-2 flex min-w-44 flex-col gap-1 rounded-2xl border border-white/25 bg-[#111111]/95 p-2 shadow-xl backdrop-blur-md md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => navigate(item.href)}
                className="rounded-xl px-4 py-2.5 text-left text-sm font-medium tracking-wide text-white/85 transition hover:bg-white hover:text-[#111111]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-left font-mono-case text-[11px] uppercase tracking-wider transition ${
                soundOn
                  ? 'bg-[#A81010] text-white'
                  : 'text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundOn ? 'SFX ON' : 'SFX OFF'}</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
