import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { soundEngine } from '../../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

const BIO_LINES = [
  'I stand accused of being a creative',
  'designer—which is true! I enjoy',
  'telling stories through images',
  'and illustrations.',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const folderRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const pinsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textLinesRef = useRef<(HTMLSpanElement | null)[]>([]);

  const [folderHover, setFolderHover] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const folder = folderRef.current;
    const photo = photoRef.current;
    if (!section || !folder || !photo) return;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Red tilted folder slides in from left + photo drops in + 3 red pushpins punch in
      const folderTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'top 18%',
          toggleActions: 'play none none reverse',
        },
      });

      folderTl
        .fromTo(
          folder,
          { xPercent: -70, rotate: -14, opacity: 0 },
          {
            xPercent: 0,
            rotate: -7,
            opacity: 1,
            duration: 0.9,
            ease: 'back.out(1.25)',
          }
        )
        .fromTo(
          photo,
          { y: -55, scale: 1.09, opacity: 0, rotate: 4 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            rotate: 1.5,
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.35'
        );

      // Each pushpin punches in sequentially with a small tactile shake
      pinsRef.current.forEach((pin, idx) => {
        if (!pin) return;
        folderTl.fromTo(
          pin,
          { scale: 2.2, y: -18, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.24,
            ease: 'power2.in',
            onStart: () => {
              if (idx === 0) soundEngine.playPinPunch();
            },
          },
          `-=${idx === 0 ? 0.15 : 0.05}`
        );
        // Micro-shake on pin impact
        folderTl.to(photo, {
          x: idx % 2 === 0 ? 3 : -3,
          y: 2,
          duration: 0.05,
          yoyo: true,
          repeat: 1,
          ease: 'none',
        });
      });

      // 2. Right-side editorial bio lines reveal line-by-line scrubbed to scroll
      const validLines = textLinesRef.current.filter(Boolean);
      gsap.fromTo(
        validLines,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'center 42%',
            scrub: 0.7,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleFolderMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 6, ry: nx * 7 });
  };

  const resetFolder = () => {
    setFolderHover(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden px-6 py-24 sm:px-12 lg:px-20"
    >
      {/* Thin white case-file grid rule */}
      <div className="pointer-events-none absolute inset-x-6 top-12 flex flex-col items-start gap-1 border-b border-white/25 pb-3 font-mono-case text-[11px] uppercase tracking-[0.22em] text-white/80 sm:inset-x-12 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <span>02 // SUSPECT DOSSIER</span>
        <span>CHARGE: CREATIVE OBSESSION</span>
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 pt-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Red tilted manila folder with interactive 3D tilt, hover-open flap & pinned photo */}
        <div className="flex justify-center lg:col-span-6 lg:justify-start">
          <div
            ref={folderRef}
            onPointerEnter={() => setFolderHover(true)}
            onPointerMove={handleFolderMove}
            onPointerLeave={resetFolder}
            className="relative w-full max-w-[440px] cursor-pointer select-none"
            style={{
              perspective: '1100px',
            }}
          >
            <div
              className="relative transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Folder back layer + top-right index tab */}
              <div className="relative">
                <div className="ml-auto mr-6 h-8 w-40 rounded-t-2xl manila-red-folder border-x border-t border-black/30 shadow-md flex items-center justify-center">
                  <span className="font-mono-case text-[10px] tracking-[0.22em] text-white/75">
                    DOSSIER #001
                  </span>
                </div>

                {/* Main folder body */}
                <div className="relative rounded-2xl rounded-tr-none manila-red-folder p-6 pb-8 shadow-[0_28px_60px_rgba(0,0,0,0.42)] border border-black/25 sm:p-8">
                  {/* Subtle inner paper sheet peeking out when folder opens on hover */}
                  <div
                    className="pointer-events-none absolute right-5 top-3 h-16 w-[82%] rounded-t bg-[#F4EFE6] px-4 py-2 font-mono-case text-[10px] text-[#111111] shadow transition-transform duration-300"
                    style={{
                      transform: folderHover ? 'translateY(-18px) rotate(-1.5deg)' : 'translateY(0px)',
                    }}
                  >
                    <div className="font-bold tracking-widest text-[#A81010]">CASE NOTES</div>
                    <div className="mt-0.5 opacity-70">Alias: Nazar / Graphic Designer</div>
                  </div>

                  {/* Subtle front-flap sheen opening slightly on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl rounded-tr-none border border-white/15 bg-gradient-to-br from-white/10 via-transparent to-black/35 transition-transform duration-300 origin-bottom"
                    style={{
                      transform: folderHover ? 'rotateX(-9deg)' : 'rotateX(0deg)',
                    }}
                  />

                  {/* Pinned mugshot/portrait photo */}
                  <div
                    ref={photoRef}
                    className="relative z-10 mx-auto mt-2 w-[86%] bg-white p-2 pb-4 shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                  >
                    <img
                      src="/assets/dharmendra.jpg"
                      alt="Dharmendra — Graphic Designer"
                      className="aspect-[5/6] w-full object-cover"
                    />
                    <div className="mt-2 flex items-center justify-between px-1 font-mono-case text-[10px] uppercase tracking-[0.16em] text-[#111111]/75">
                      <span>EXHIBIT: PORTRAIT</span>
                      <span>2026-IND</span>
                    </div>

                    {/* 3 Red Pushpins (top-left, top-right, bottom-left) */}
                    {[
                      'left-2 top-2',
                      'right-2 top-2',
                      'left-2 bottom-7',
                    ].map((posClass, idx) => (
                      <div
                        key={posClass}
                        ref={(el) => {
                          pinsRef.current[idx] = el;
                        }}
                        className={`pointer-events-none absolute ${posClass} z-20`}
                        aria-hidden="true"
                      >
                        <div className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#ff4747] via-[#b91c1c] to-[#5c0606] shadow-[0_4px_8px_rgba(0,0,0,0.55)] ring-1 ring-white/30">
                          <span className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-white/75" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial scrubbed reveal text */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden">
            <span
              ref={(el) => {
                textLinesRef.current[0] = el;
              }}
              className="block font-editorial text-[clamp(3.4rem,8vw,6.5rem)] leading-[0.92] text-white drop-shadow-sm"
            >
              Hello
            </span>
          </div>

          <div className="mt-2 overflow-hidden">
            <span
              ref={(el) => {
                textLinesRef.current[1] = el;
              }}
              className="block font-editorial text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-white"
            >
              I&apos;m Dharmendra
            </span>
          </div>

          <div className="mt-6 space-y-1.5 border-l-2 border-white/50 pl-5">
            {BIO_LINES.map((line, i) => (
              <div key={line} className="overflow-hidden">
                <span
                  ref={(el) => {
                    textLinesRef.current[2 + i] = el;
                  }}
                  className="block text-base font-light leading-relaxed text-white/95 sm:text-xl"
                >
                  {line}
                </span>
              </div>
            ))}
          </div>

          {/* Small case-file form tags */}
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3 border-t border-white/25 pt-5 font-mono-case text-xs text-white/85">
            <div>
              <span className="block text-[10px] text-white/60">BASE OF OPERATIONS</span>
              <span>Station / India</span>
            </div>
            <div>
              <span className="block text-[10px] text-white/60">ALIBI</span>
              <span>Crafting visual stories</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
