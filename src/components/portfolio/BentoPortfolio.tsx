import {
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Clock3,
  Figma,
  Image,
  Layers3,
  Mail,
  Moon,
  MousePointer2,
  PanelsTopLeft,
  PenTool,
  Plane,
  Sun,
} from 'lucide-react';
import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PORTFOLIO_CONTENT, PortfolioProject } from '../../data/portfolioContent';
import { CaseStudyPage } from './CaseStudyPage';
import { ProjectVisual } from './ProjectVisual';

type RevealStyle = CSSProperties & { '--reveal-order': number };

function useReveal<T extends HTMLElement>(order: number) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.unobserve(node);
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    className: `reveal-card${visible ? ' is-visible' : ''}`,
    style: { '--reveal-order': order } as RevealStyle,
  };
}

const TOOL_ICONS = [Figma, Image, PenTool, AudioLines, PanelsTopLeft, Layers3];
const STATUS_CLASS: Record<string, string> = {
  Shipped: 'status-badge--shipped',
  'In Progress': 'status-badge--progress',
  Concept: 'status-badge--concept',
};

function StatusBadge({ status }: { status: PortfolioProject['status'] }) {
  return (
    <span className={`status-badge ${STATUS_CLASS[status]}`}>
      <i aria-hidden="true" /> {status}
    </span>
  );
}

function ProjectCard({
  project,
  order,
  returning,
  reducedMotion,
  onOpen,
}: {
  project: PortfolioProject;
  order: number;
  returning: boolean;
  reducedMotion: boolean;
  onOpen: (project: PortfolioProject, card: HTMLButtonElement) => void;
}) {
  const reveal = useReveal<HTMLButtonElement>(order);

  const movePointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 6}deg`);
    card.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`);
  };

  const resetPointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <button
      ref={reveal.ref}
      style={reveal.style}
      className={`bento-card project-card project-card--${project.visual} ${reveal.className}${returning ? ' project-card--returning' : ''}`}
      data-reduced-motion={reducedMotion}
      data-project-id={project.id}
      type="button"
      aria-label={`View ${project.title} case study`}
      onClick={(event) => onOpen(project, event.currentTarget)}
      onPointerMove={movePointer}
      onPointerLeave={resetPointer}
    >
      <ProjectVisual project={project} />
      <div className="project-card__topline">
        <span className="project-card__category">{project.category} <span>·</span> {project.year}</span>
        <StatusBadge status={project.status} />
      </div>
      <div className="project-card__caption">
        <span className="project-card__title">{project.title}</span>
        <span className="project-card__tagline">{project.tagline}</span>
      </div>
      <span className="project-card__open" aria-hidden="true">
        <ArrowUpRight size={17} />
      </span>
      <span className="project-hover-cursor" aria-hidden="true"><MousePointer2 size={13} /> View project</span>
    </button>
  );
}

function LocationCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card location-card ${reveal.className}`}>
      <div className="card-heading">
        <span className="card-eyebrow">BASE / REMOTE</span>
        <span className="location-pin" aria-hidden="true">⌖</span>
      </div>
      <div className="location-route">
        <strong>{PORTFOLIO_CONTENT.location.from}</strong>
        <span className="location-route__path" aria-hidden="true">
          <svg viewBox="0 0 300 68" preserveAspectRatio="none">
            <path d="M 12 54 C 77 5, 223 5, 288 54" />
          </svg>
          <Plane className="location-route__plane" size={17} fill="currentColor" />
        </span>
        <strong>{PORTFOLIO_CONTENT.location.to}</strong>
      </div>
      <span className="location-caption">Working across time zones, based in India.</span>
    </article>
  );
}

function ThemeCard({
  order,
  darkMode,
  onToggle,
}: {
  order: number;
  darkMode: boolean;
  onToggle: () => void;
}) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card theme-card ${reveal.className}`}>
      <div>
        <span className="card-eyebrow">A LITTLE ATMOSPHERE</span>
        <h2>{darkMode ? 'After hours.' : 'Good morning.'}</h2>
        <p>{darkMode ? 'A softer look for late-night browsing.' : 'A little light makes everything better.'}</p>
      </div>
      <button
        className={`theme-switch${darkMode ? ' theme-switch--dark' : ''}`}
        type="button"
        role="switch"
        aria-checked={darkMode}
        aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
        onClick={onToggle}
      >
        <Sun className="theme-switch__sun" size={16} />
        <Moon className="theme-switch__moon" size={15} />
        <span className="theme-switch__thumb" />
      </button>
    </article>
  );
}

function ExperienceCard({ order, reducedMotion }: { order: number; reducedMotion: boolean }) {
  const reveal = useReveal<HTMLElement>(order);
  const [years, setYears] = useState(0);

  useEffect(() => {
    if (!reveal.className.includes('is-visible')) return;
    if (reducedMotion) {
      setYears(PORTFOLIO_CONTENT.experienceYears);
      return;
    }
    const startTime = performance.now();
    const duration = 1300;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setYears(Math.round(PORTFOLIO_CONTENT.experienceYears * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reveal.className, reducedMotion]);

  const marker = Math.min((PORTFOLIO_CONTENT.experienceYears / 10) * 100, 100);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card experience-card ${reveal.className}`}>
      <div className="experience-card__top">
        <span className="card-eyebrow">THE EXPERIENCE</span>
        <span className="experience-card__label">Years designing</span>
      </div>
      <div className="experience-card__number"><strong>{years}</strong><span>+</span><small>years</small></div>
      <div className="experience-ruler" style={{ '--ruler-progress': `${marker}%` } as CSSProperties}>
        <div className="experience-ruler__ticks" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => <span key={i} className={i % 2 === 0 ? 'long-tick' : ''} />)}
        </div>
        <div className="experience-ruler__labels"><span>0</span><span>5</span><span>10 YEARS</span></div>
        <span className="experience-ruler__marker" aria-hidden="true" />
      </div>
      <p>Thoughtful design, from first sketch to final pixel.</p>
    </article>
  );
}

function ToolsCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card tools-card ${reveal.className}`}>
      <div className="card-heading">
        <div><span className="card-eyebrow">IN THE TOOLKIT</span><h2>Tools I reach for.</h2></div>
        <Layers3 size={18} aria-hidden="true" />
      </div>
      <div className="tool-grid">
        {PORTFOLIO_CONTENT.tools.map((tool, index) => {
          const Icon = TOOL_ICONS[index % TOOL_ICONS.length];
          return (
            <div className="tool-chip" key={tool.name} title={tool.name}>
              <span className="tool-chip__icon" style={{ '--tool-color': tool.color } as CSSProperties}>
                <Icon size={16} aria-hidden="true" />
              </span>
              <span>{tool.name}</span>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function getZonedClock(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { hour: getPart('hour'), minute: getPart('minute'), second: getPart('second') };
}

function ClockCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const { hour, minute, second } = getZonedClock(now, PORTFOLIO_CONTENT.location.timezone);
  const digitalTime = new Intl.DateTimeFormat('en-US', {
    timeZone: PORTFOLIO_CONTENT.location.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card clock-card ${reveal.className}`}>
      <div className="card-heading">
        <div><span className="card-eyebrow">LOCAL TIME</span><h2>{PORTFOLIO_CONTENT.location.timezoneLabel}</h2></div>
        <Clock3 size={17} aria-hidden="true" />
      </div>
      <div className="clock-card__body">
        <div className="analog-clock" role="img" aria-label={`Current time ${digitalTime} in India`}>
          {Array.from({ length: 12 }, (_, index) => (
            <span className="analog-clock__tick" key={index} style={{ transform: `rotate(${index * 30}deg) translateY(-48px)` }} />
          ))}
          <span className="analog-clock__hand analog-clock__hand--hour" style={{ transform: `translateX(-50%) rotate(${(hour % 12) * 30 + minute * 0.5}deg)` }} />
          <span className="analog-clock__hand analog-clock__hand--minute" style={{ transform: `translateX(-50%) rotate(${minute * 6 + second * 0.1}deg)` }} />
          <span className="analog-clock__hand analog-clock__hand--second" style={{ transform: `translateX(-50%) rotate(${second * 6}deg)` }} />
          <span className="analog-clock__center" />
        </div>
        <div className="clock-card__digits">
          <strong>{digitalTime}</strong>
          <span>India Standard Time</span>
        </div>
      </div>
    </article>
  );
}

function ContactCard({
  order,
  onToast,
}: {
  order: number;
  onToast: (message: string) => void;
}) {
  const reveal = useReveal<HTMLElement>(order);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONTENT.email);
      onToast('Copied ✓');
    } catch {
      onToast('Could not copy — email me directly instead.');
    }
  };

  return (
    <article id="contact" ref={reveal.ref} style={reveal.style} className={`bento-card contact-card ${reveal.className}`}>
      <span className="card-eyebrow">SOMETHING GOOD STARTS HERE</span>
      <h2>Have a good<br />one in mind?</h2>
      <div className="contact-card__actions">
        <button type="button" className="copy-email-button" onClick={copyEmail}>
          <Mail size={15} /> Copy email
        </button>
        <a className="talk-link" href={`mailto:${PORTFOLIO_CONTENT.email}?subject=Let%27s%20talk`}>
          Let’s talk <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="contact-socials">
        {PORTFOLIO_CONTENT.socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={12} /></a>
        ))}
        <a className="cv-download" href={PORTFOLIO_CONTENT.resume} download>Download CV<ArrowUpRight size={12} /></a>
      </div>
    </article>
  );
}

function BookingCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card booking-card ${reveal.className}`}>
      <span className="booking-card__icon"><Clock3 size={16} /></span>
      <span className="card-eyebrow">A QUICK HELLO</span>
      <h2>Book a 20 min<br />intro call</h2>
      <a href={`mailto:${PORTFOLIO_CONTENT.email}?subject=20%20minute%20intro%20call`} className="booking-button">
        Book <ArrowUpRight size={15} />
      </a>
      <span className="booking-card__duration">No pressure. Just a good conversation.</span>
    </article>
  );
}

export function BentoPortfolio() {
  const reducedMotion = useReducedMotion();
  const [darkMode, setDarkMode] = useState(false);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [returningProjectId, setReturningProjectId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const heroReveal = useReveal<HTMLElement>(3);
  const aboutReveal = useReveal<HTMLElement>(0);
  const toastTimer = useRef<number | null>(null);
  const activeSourceProjectId = useRef<string | null>(null);

  useEffect(() => {
    if (activeProject || !activeSourceProjectId.current) return;
    document.querySelector<HTMLButtonElement>(`[data-project-id="${activeSourceProjectId.current}"]`)?.focus();
    activeSourceProjectId.current = null;
  }, [activeProject]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setWordIndex((index) => (index + 1) % PORTFOLIO_CONTENT.rotatingWords.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — ${PORTFOLIO_CONTENT.name}`
      : 'Dharmendra — Independent UI/UX & Visual Designer';
    return () => {
      document.title = 'Dharmendra — Independent UI/UX & Visual Designer';
    };
  }, [activeProject]);

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const withTransition = useCallback((callback: () => void) => {
    if (reducedMotion || typeof document.startViewTransition !== 'function') {
      callback();
      return;
    }
    document.startViewTransition(callback);
  }, [reducedMotion]);

  const openProject = useCallback((project: PortfolioProject, card: HTMLButtonElement) => {
    activeSourceProjectId.current = project.id;
    card.classList.add('project-card--shared-source');
    setReturningProjectId(null);
    withTransition(() => {
      setActiveProject(project);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }, [withTransition]);

  const closeProject = useCallback((_source: HTMLElement) => {
    const currentProjectId = activeProject?.id;
    setReturningProjectId(currentProjectId ?? null);
    withTransition(() => {
      setActiveProject(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    if (!reducedMotion && typeof document.startViewTransition === 'function') {
      window.setTimeout(() => setReturningProjectId(null), 800);
    } else {
      setReturningProjectId(null);
    }
  }, [activeProject, reducedMotion, withTransition]);

  const nextProject = useCallback((project: PortfolioProject, _source: HTMLElement) => {
    withTransition(() => {
      setActiveProject(project);
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }, [withTransition]);

  const activeIndex = activeProject
    ? PORTFOLIO_CONTENT.projects.findIndex((project) => project.id === activeProject.id)
    : -1;
  const nextProjectData = PORTFOLIO_CONTENT.projects[(activeIndex + 1) % PORTFOLIO_CONTENT.projects.length];

  return (
    <div className={`portfolio-shell${darkMode ? ' portfolio-shell--dark' : ''}`}>
      <header className="site-header">
        <a
          className="brand-mark"
          href="#home"
          aria-label={`${PORTFOLIO_CONTENT.name} home`}
          onClick={activeProject ? (event) => {
            event.preventDefault();
            closeProject(event.currentTarget);
          } : undefined}
        >
          <span className="brand-symbol">d.</span>
          <span className="brand-name">{PORTFOLIO_CONTENT.name}<small>DESIGNER / ART DIRECTOR</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href={activeProject ? '#case-work' : '#work'}>Work <span>03</span></a>
          <a href={activeProject ? '#case-about' : '#about'}>About</a>
          <a href={activeProject ? '#case-contact' : '#contact'}>Contact</a>
        </nav>
        <a className="availability-pill" href={`mailto:${PORTFOLIO_CONTENT.email}`}>
          <span className="availability-dot" /> Open to work
        </a>
      </header>

      {activeProject ? (
        <CaseStudyPage
          project={activeProject}
          nextProject={nextProjectData}
          onBack={closeProject}
          onNext={nextProject}
        />
      ) : (
        <>
          <main className="portfolio-main" id="home">
            <section className="bento-grid" id="work" aria-label="Portfolio overview">
              <article
                ref={aboutReveal.ref}
                style={aboutReveal.style}
                className={`bento-card about-card ${aboutReveal.className}`}
                id="about"
              >
                <span className="card-eyebrow">A LITTLE ABOUT ME</span>
                <div className="about-card__body">
                  <img src={PORTFOLIO_CONTENT.portrait} alt={`${PORTFOLIO_CONTENT.name}, designer`} />
                  <div><h2>{PORTFOLIO_CONTENT.name}</h2><p>{PORTFOLIO_CONTENT.about}</p></div>
                </div>
                <span className="about-card__footer">DESIGNING WITH INTENTION <ArrowUpRight size={13} /></span>
              </article>

              <LocationCard order={1} />

              <ThemeCard order={2} darkMode={darkMode} onToggle={() => setDarkMode((value) => !value)} />

              <ProjectCard project={PORTFOLIO_CONTENT.projects[0]} order={4} returning={returningProjectId === PORTFOLIO_CONTENT.projects[0].id} reducedMotion={reducedMotion} onOpen={openProject} />

              <article ref={heroReveal.ref} style={heroReveal.style} className={`bento-card hero-card ${heroReveal.className}`}>
                <span className="hero-card__mark" aria-hidden="true">d<span>.</span></span>
                <span className="card-eyebrow">INDEPENDENT DESIGNER / INDIA</span>
                <h1>
                  Hi, I’m Dharmendra.<br />
                  I design <span className="hero-rotating-word" key={PORTFOLIO_CONTENT.rotatingWords[wordIndex]}>
                    {PORTFOLIO_CONTENT.rotatingWords[wordIndex]}
                  </span><br />interfaces.
                </h1>
                <p className="hero-card__intro">{PORTFOLIO_CONTENT.introduction}</p>
                <div className="hero-card__pills">
                  <span className="glass-pill"><i className="pill-dot pill-dot--orange" /> Currently: independent</span>
                  <span className="glass-pill"><i className="pill-dot pill-dot--green" /> Open to work</span>
                </div>
                <span className="hero-card__services">{PORTFOLIO_CONTENT.services.join(' · ')}</span>
                <a className="hero-card__scroll" href="#work">Explore work <ArrowDownRight size={15} /></a>
                <span className="hero-card__decor" aria-hidden="true">✳</span>
              </article>

              <ProjectCard project={PORTFOLIO_CONTENT.projects[1]} order={5} returning={returningProjectId === PORTFOLIO_CONTENT.projects[1].id} reducedMotion={reducedMotion} onOpen={openProject} />

              <ExperienceCard order={6} reducedMotion={reducedMotion} />
              <ToolsCard order={7} />
              <ClockCard order={8} />

              <ProjectCard project={PORTFOLIO_CONTENT.projects[2]} order={9} returning={returningProjectId === PORTFOLIO_CONTENT.projects[2].id} reducedMotion={reducedMotion} onOpen={openProject} />

              <ContactCard order={10} onToast={showToast} />
              <BookingCard order={11} />
            </section>
          </main>
          <footer className="site-footer">
            <span>© {new Date().getFullYear()} {PORTFOLIO_CONTENT.name}</span>
            <span>Made with curiosity, in India.</span>
            <a href="#home">Back to top ↑</a>
          </footer>
        </>
      )}

      {toast && <div className="toast-message" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}
