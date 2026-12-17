import {
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Clock3,
  Figma,
  Image,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  PanelsTopLeft,
  PenTool,
  X,
} from 'lucide-react';
import {
  CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { PORTFOLIO_CONTENT } from '../../data/portfolioContent';
import { WorkCarousel } from './WorkCarousel';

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

function AIToolsCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article ref={reveal.ref} style={reveal.style} className={`bento-card ai-tools-card ${reveal.className}`}>
      <div className="card-heading">
        <div><span className="card-eyebrow">AI IN MY WORKFLOW</span><h2>AI tools I use.</h2></div>
        <AudioLines size={18} aria-hidden="true" />
      </div>
      <div className="ai-tool-list">
        {PORTFOLIO_CONTENT.aiTools.map((tool) => (
          <div className="ai-tool" key={tool.name}>
            <span className="ai-tool__mark" style={{ '--ai-tool-color': tool.color } as CSSProperties}>{tool.mark}</span>
            <span><strong>{tool.name}</strong><small>{tool.detail}</small></span>
          </div>
        ))}
      </div>
    </article>
  );
}

function ToolsCard({ order }: { order: number }) {
  const reveal = useReveal<HTMLElement>(order);
  return (
    <article id="services" ref={reveal.ref} style={reveal.style} className={`bento-card tools-card ${reveal.className}`}>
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
        <a
          className="contact-whatsapp"
          href="https://wa.me/?text=Hi%20Dharmendra%2C%20I%27d%20like%20to%20discuss%20a%20brand%20project."
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} /> WhatsApp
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
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const aboutReveal = useReveal<HTMLElement>(0);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    document.title = 'Dharmendra — Independent UI/UX & Visual Designer';
    return () => {
      document.title = 'Dharmendra — Independent UI/UX & Visual Designer';
    };
  }, []);

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a
          className="brand-mark"
          href="#home"
          aria-label={`${PORTFOLIO_CONTENT.name} home`}
        >
          <span className="brand-symbol">d.</span>
          <span className="brand-name">{PORTFOLIO_CONTENT.name}<small>DESIGNER / ART DIRECTOR</small></span>
        </a>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href={`mailto:${PORTFOLIO_CONTENT.email}?subject=Let%27s%20start%20a%20project`}>
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main className="portfolio-main" id="home">
            <section className="bento-grid" aria-label="Portfolio overview">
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

              <section className="hero-card" aria-labelledby="hero-title">
                <div className="hero-copy">
                  <span className="hero-status"><i /> Open for projects</span>
                  <span className="hero-label">BRAND VISUALS &amp; AI ADS · INDIA</span>
                  <h1 id="hero-title">
                    I build brands that <span>look as good</span> as they taste.
                  </h1>
                  <p className="hero-card__intro">
                    Logos, posters and AI commercials for restaurants and local brands that want to stand out.
                  </p>
                  <div className="hero-actions">
                    <a className="hero-primary" href={`mailto:${PORTFOLIO_CONTENT.email}?subject=I%27d%20like%20to%20start%20a%20project`}>
                      Start a project <ArrowUpRight size={17} />
                    </a>
                    <a className="hero-secondary" href="#services">
                      View work <ArrowDownRight size={17} />
                    </a>
                  </div>
                  <a className="whatsapp-link" href="https://wa.me/?text=Hi%20Dharmendra%2C%20I%27d%20like%20to%20discuss%20a%20brand%20project." target="_blank" rel="noreferrer">
                    Chat on WhatsApp <ArrowUpRight size={13} />
                  </a>
                  <p className="hero-trust">Logos • Posters • AI Commercials • Social Media Kits</p>
                </div>

                <div className="hero-collage" aria-label="Selected brand work">
                  <article className="hero-work hero-work--soniq" aria-label="SONIQ headphone poster">
                    <span className="collage-eyebrow">SONIQ / 2026</span>
                    <div className="hero-work__image" role="img" aria-label="SONIQ headphone poster image slot" />
                    <strong>HEAR<br />BEYOND.</strong>
                  </article>
                  <article className="hero-work hero-work--ice" aria-label="Ice on Fire food poster">
                    <span className="collage-eyebrow">ICE ON FIRE</span>
                    <div className="hero-work__image" role="img" aria-label="Ice on Fire poster image slot" />
                    <strong>HOT<br />MEETS COLD</strong>
                  </article>
                  <article className="hero-work hero-work--noire" aria-label="NOIRE Perfume brand project">
                    <span className="collage-eyebrow">NOIRE PERFUME</span>
                    <div className="hero-work__image" role="img" aria-label="NOIRE perfume packaging">
                      <img src="/assets/noire-hand-perfume.png" alt="" loading="lazy" />
                    </div>
                    <strong>QUIET<br />CONFIDENCE</strong>
                  </article>
                </div>
              </section>
              <div className="hero-marquee" aria-label="Design services">
                <div>
                  <span>Brand Identity</span><i>•</i>
                  <span>Poster Design</span><i>•</i>
                  <span>AI Ads</span><i>•</i>
                  <span>Logo Design</span><i>•</i>
                  <span>Social Media</span><i>•</i>
                  <span>Brand Identity</span><i>•</i>
                  <span>Poster Design</span><i>•</i>
                  <span>AI Ads</span><i>•</i>
                  <span>Logo Design</span><i>•</i>
                  <span>Social Media</span><i>•</i>
                </div>
              </div>

              <WorkCarousel />

              <AIToolsCard order={6} />
              <ToolsCard order={7} />

              <ContactCard order={10} onToast={showToast} />
              <BookingCard order={11} />
            </section>
          </main>
          <footer className="site-footer">
            <span>© {new Date().getFullYear()} {PORTFOLIO_CONTENT.name}</span>
            <span>Made with curiosity, in India.</span>
            <a href="#home">Back to top ↑</a>
          </footer>

      {toast && <div className="toast-message" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}
