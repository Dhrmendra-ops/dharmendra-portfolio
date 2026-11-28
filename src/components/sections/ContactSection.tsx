import React from 'react';
import { ArrowUpRight, Ticket } from 'lucide-react';
import { CONTACT_LINKS } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pb-20 pt-28 sm:px-12 lg:px-20"
    >
      {/* Top case-file header */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-1 border-b border-white/25 pb-3 font-mono-case text-[11px] uppercase tracking-[0.22em] text-white/85 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <span>06 // POST YOUR BAIL</span>
        <span>STATUS: READY FOR RELEASE</span>
      </div>

      {/* Main Call to Action */}
      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-12 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded border border-white/35 bg-black/25 px-3 py-1 font-mono-case text-xs uppercase tracking-[0.2em] text-white">
            Hire me, I&apos;m innocent
          </span>

          <h2 className="mt-5 font-editorial text-[clamp(3.2rem,8.5vw,6.8rem)] leading-[0.92] text-white drop-shadow-sm">
            Let&apos;s get me out of here
          </h2>

          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg">
            Got a brand that needs an alibi, a poster that should stop traffic, or a digital
            product waiting for a verdict? Post bail below and let&apos;s make something unforgettable.
          </p>

          {/* Download CV styled as a perforated release ticket */}
          <div className="mt-8">
            <a
              href="/assets/Dharmendra-CV-2026.pdf"
              download="Dharmendra-CV-2026.pdf"
              onClick={() => soundEngine.playHandcuffClick()}
              className="ticket-notches group relative inline-flex max-w-full flex-wrap items-center gap-3 bg-[#F4EFE6] px-4 py-3 text-[#111111] shadow-[0_18px_36px_rgba(0,0,0,0.4)] transition hover:-translate-y-0.5 hover:bg-white sm:flex-nowrap sm:gap-4 sm:px-7 sm:py-4"
            >
              <Ticket className="h-5 w-5 text-[#A81010] transition group-hover:rotate-12" />
              <div className="border-r border-dashed border-[#111111]/30 pr-3 text-left sm:pr-4">
                <span className="block whitespace-nowrap font-mono-case text-[9px] font-bold uppercase tracking-[0.12em] text-[#A81010] sm:text-[10px] sm:tracking-[0.2em]">
                  RELEASE TICKET · PDF
                </span>
                <span className="font-editorial text-lg leading-none sm:text-xl">
                  Download CV
                </span>
              </div>
              <span className="whitespace-nowrap font-mono-case text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111]/75 sm:text-xs sm:tracking-[0.15em]">
                BAIL #2026
              </span>
            </a>
          </div>
        </div>

        {/* Contact links */}
        <div className="space-y-3 lg:col-span-5">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group flex items-center justify-between rounded-xl border border-white/25 bg-black/25 px-5 py-4 backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-[#111111]"
            >
              <div>
                <span className="block font-mono-case text-[10px] uppercase tracking-[0.2em] opacity-65">
                  {link.label}
                </span>
                <span className="text-base font-medium sm:text-lg">{link.handle}</span>
              </div>
              <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/25 pt-5 font-mono-case text-xs text-white/80 sm:flex-row">
        <span>© 2026 Dharmendra. All rights reserved.</span>
        <span className="text-white/60">STATION ARCHIVE · CASE CLOSED</span>
      </footer>
    </section>
  );
};
