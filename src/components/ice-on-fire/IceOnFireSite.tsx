import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Play,
  X,
} from 'lucide-react';
import {
  CSSProperties,
  FormEvent,
  PointerEvent as ReactPointerEvent,
  TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import { CAMPAIGN_WALL, ICE_ASSETS, MENU_FILTERS, SIGNATURE_MENU } from '../../data/assets.js';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ImageAsset {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
}

interface RevealProps {
  order: number;
}

function useReveal<T extends HTMLElement>({ order }: RevealProps) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.unobserve(node);
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    className: `scroll-reveal${visible ? ' is-visible' : ''}`,
    style: { '--reveal-order': order } as CSSProperties,
  };
}

function AssetPicture({
  asset,
  className,
  loading = 'lazy',
}: {
  asset: ImageAsset;
  className?: string;
  loading?: 'lazy' | 'eager';
}) {
  return (
    <picture className={className ? undefined : 'asset-picture'}>
      <source type="image/webp" srcSet={asset.srcSet} sizes={asset.sizes} />
      <img
        className={className}
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}

function StatusPill({ children, color = 'green' }: { children: ReactNode; color?: 'green' | 'blue' | 'orange' }) {
  return <span className={`status-pill status-pill--${color}`}><i />{children}</span>;
}

function SiteHeader({ homeHref }: { homeHref: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="iof-header">
      <a className="iof-brand" href={homeHref} onClick={closeMenu} aria-label="Ice on Fire home">
        <span className="iof-brand__mark"><Flame size={15} fill="currentColor" /></span>
        <span>ICE ON FIRE<small>LIVE FIRE · CRYO CRAFT</small></span>
      </a>
      <button
        className="iof-menu-toggle"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={18} /> : <span>MENU</span>}
      </button>
      <nav className={`iof-nav${menuOpen ? ' iof-nav--open' : ''}`} aria-label="Main navigation">
        <a href="#signature-menu" onClick={closeMenu}>Signature Menu</a>
        <a href="#craft" onClick={closeMenu}>3D Experience</a>
        <a href="#philosophy" onClick={closeMenu}>Kitchen &amp; Craft</a>
        <a href="#reservations" onClick={closeMenu}>Reservations</a>
      </nav>
      <div className="iof-header__actions">
        <a href="#signature-menu" className="header-order-link"><Flame size={12} /> Order</a>
        <a href="#reservations" className="header-book-link">Book Table <ArrowUpRight size={13} /></a>
      </div>
    </header>
  );
}

function Ticker({ reverse = false }: { reverse?: boolean }) {
  const items = ['SMOKY BITES', 'HEAVENLY DELIGHTS', 'ENDLESS FLAVOUR', 'CRYO ELIXIRS', 'LIVE HEARTH GRILL'];
  return (
    <div className={`ticker${reverse ? ' ticker--reverse' : ''}`} aria-label="Smoky bites, heavenly delights, endless flavour">
      <div className="ticker__track">
        {[0, 1, 2, 3].map((copy) => (
          <span className="ticker__group" key={copy} aria-hidden={copy > 0}>
            {items.map((item) => <span key={`${copy}-${item}`}>{item}<i>◆</i></span>)}
          </span>
        ))}
      </div>
    </div>
  );
}

function FilmModal({ onClose }: { onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playMessage, setPlayMessage] = useState('');

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      const playback = video.play();
      if (playback) {
        playback.catch(() => setPlayMessage('Press play to start the film with sound.'));
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
      videoRef.current?.pause();
    };
  }, [onClose]);

  return (
    <div className="film-modal modal-backdrop" role="dialog" aria-modal="true" aria-label="Ice on Fire campaign film" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <button type="button" className="modal-close" onClick={onClose} aria-label="Close film"><X size={20} /></button>
      <video
        ref={videoRef}
        className="film-modal__video"
        controls
        autoPlay
        playsInline
        poster={ICE_ASSETS.video.poster}
        onPlay={() => setPlayMessage('')}
      >
        <source src={ICE_ASSETS.video.src} type="video/mp4" />
      </video>
      {playMessage && <p className="film-modal__message" role="status">{playMessage}</p>}
    </div>
  );
}

function HeroSection({ homeId }: { homeId: string }) {
  const [filmOpen, setFilmOpen] = useState(false);
  const filmRef = useRef<HTMLVideoElement>(null);
  const closeFilm = () => setFilmOpen(false);

  return (
    <>
      <section className="hero-section" id={homeId}>
        <div className="hero-copy">
          <StatusPill color="orange">SMOKY BITES · HEAVENLY DELIGHTS</StatusPill>
          <h1>ICE ON<br /><span>FIRE</span></h1>
          <p className="hero-quote">“Endless flavour, forged in ember &amp; served on ice.”</p>
          <p className="hero-description">
            A modern culinary playground where blistered tandoori skewers, golden checkerboard fries, and hand-carved crystal elixirs collide in a dramatic 3D sensory theatre.
          </p>
          <div className="hero-actions">
            <a className="button-hot" href="#signature-menu"><Flame size={14} /> Explore menu</a>
            <a className="button-glass" href="#craft"><span className="live-dot" /> 3D artifact studio</a>
          </div>
          <div className="hero-tags">
            <span>3D CORE MODE</span><span className="hero-tag-hot">✦ Ice + Fire</span><span>Inferno</span><span>+ Cryo Frost</span>
          </div>
          <a className="scroll-cue" href="#signature-menu"><ArrowDown size={12} /> Scroll to taste</a>
        </div>

        <div className="hero-art">
          <div className="hero-art__spark hero-art__spark--one" />
          <div className="hero-art__spark hero-art__spark--two" />
          <div className="hero-art__spark hero-art__spark--three" />
          <StatusPill color="orange">{ICE_ASSETS.frenchFry.caption}</StatusPill>
          <div className="flame-crystal" aria-hidden="true">
            <span className="flame-crystal__top" />
            <span className="flame-crystal__body"><i /></span>
            <span className="flame-crystal__base" />
          </div>
          <div className="floating-menu-note"><Flame size={13} fill="currentColor" /><span><b>{ICE_ASSETS.paneerSkewers.caption}</b><small>SIGNATURE PANEER TIKKA</small></span></div>
          <div className="hero-film-card">
            <video
              ref={filmRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={ICE_ASSETS.video.poster}
              aria-label={ICE_ASSETS.video.alt}
            >
              <source src={ICE_ASSETS.video.src} type="video/mp4" />
            </video>
            <button type="button" className="watch-film-button" onClick={() => setFilmOpen(true)}>
              <Play size={12} fill="currentColor" /> Watch the film
            </button>
            <StatusPill>Shipped</StatusPill>
          </div>
        </div>
      </section>
      {filmOpen && <FilmModal onClose={closeFilm} />}
    </>
  );
}

function MenuViewer({ onClose }: { onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  const touchStart = useRef<number | null>(null);
  const menus = [ICE_ASSETS.menuRed, ICE_ASSETS.menuBlack];
  const previous = () => setSlide((value) => (value + menus.length - 1) % menus.length);
  const next = () => setSlide((value) => (value + 1) % menus.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  const onTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 40) (delta > 0 ? previous : next)();
    touchStart.current = null;
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Ice on Fire menu" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        className="menu-modal"
        style={{ '--brand-pattern': `url("${ICE_ASSETS.pattern.srcSet.split(',')[0].split(' ')[0]}")` } as CSSProperties}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={onTouchEnd}
      >
        <div className="menu-modal__header">
          <div><StatusPill color="orange">THE MENU</StatusPill><h2>Good food.<br /><span>Great mood.</span></h2></div>
          <button type="button" className="modal-close-inline" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="menu-viewer">
          <AssetPicture asset={menus[slide]} className="menu-viewer__image" />
          <button className="viewer-arrow viewer-arrow--left" onClick={previous} type="button" aria-label="Previous menu"><ChevronLeft size={20} /></button>
          <button className="viewer-arrow viewer-arrow--right" onClick={next} type="button" aria-label="Next menu"><ChevronRight size={20} /></button>
        </div>
        <div className="menu-modal__footer">
          <span>{slide + 1} / {menus.length} <i /> {slide === 0 ? 'FIRE MENU' : 'ILLUSTRATED MENU'}</span>
          <div className="viewer-dots">
            {menus.map((menu, index) => <button key={menu.src} type="button" aria-label={`Show menu ${index + 1}`} aria-pressed={slide === index} onClick={() => setSlide(index)} />)}
          </div>
          <span className="keyboard-hint">SWIPE OR USE ← →</span>
        </div>
      </div>
    </div>
  );
}

function MenuCard({
  item,
  index,
  onAdd,
}: {
  item: (typeof SIGNATURE_MENU)[number];
  index: number;
  onAdd: (name: string) => void;
}) {
  const reveal = useReveal<HTMLElement>({ order: index });
  return (
    <article
      ref={reveal.ref}
      style={{ ...reveal.style, '--brand-pattern': `url("${ICE_ASSETS.pattern.srcSet.split(',')[0].split(' ')[0]}")` } as CSSProperties}
      className={`menu-card ${reveal.className}`}
    >
      <div className="menu-card__image">
        <AssetPicture asset={item.image} />
        <span className="menu-card__label">{item.label}</span>
        <span className="menu-card__price">{item.price}</span>
      </div>
      <div className="menu-card__body">
        <span className="menu-card__category">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card__footer">
          <span className="heat-meter" aria-label="Spice level"><i /><i /><i /><i /><i /></span>
          <button type="button" onClick={() => onAdd(item.name)}>＋ ADD PLATE</button>
        </div>
      </div>
    </article>
  );
}

function SignatureMenu() {
  const [filter, setFilter] = useState(MENU_FILTERS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const filteredItems = filter === MENU_FILTERS[0]
    ? SIGNATURE_MENU
    : SIGNATURE_MENU.filter((item) => item.category === filter);
  const closeMenu = () => setMenuOpen(false);

  const addPlate = (name: string) => {
    setNotice(`${name} added to your plate`);
    window.setTimeout(() => setNotice(''), 2400);
  };

  return (
    <>
      <section className="section menu-section" id="signature-menu">
        <div className="section-heading menu-heading">
          <div>
            <StatusPill color="orange">SMOKY BITES · HEAVENLY DELIGHTS</StatusPill>
            <h2>THE SIGNATURE<br /><span>MENU</span></h2>
            <p>Every plate balances blistering hearth char with crisp glacial contrast—crafted from bold street-food classics and modern frostcraft.</p>
          </div>
          <div className="menu-tools">
            <div className="menu-filters" aria-label="Filter menu items">
              {MENU_FILTERS.map((category) => (
                <button key={category} type="button" className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>
                  {category}
                </button>
              ))}
            </div>
            <button type="button" className="download-menu-button" onClick={() => setMenuOpen(true)}>
              <span>▤</span> Download menu <ArrowUpRight size={12} />
            </button>
          </div>
        </div>
        <div className="menu-grid">
          {filteredItems.map((item, index) => <MenuCard key={item.id} item={item} index={index} onAdd={addPlate} />)}
        </div>
        <div className="menu-bottom-row">
          <span>MADE FRESH · SERVED HOT · FINISHED ON ICE</span>
          <a href="#reservations">Reserve your table <ArrowUpRight size={13} /></a>
        </div>
        {notice && <div className="menu-toast" role="status" aria-live="polite">{notice}</div>}
      </section>
      <Ticker reverse />
      {menuOpen && <MenuViewer onClose={closeMenu} />}
    </>
  );
}

function FryBox3D() {
  const [rotation, setRotation] = useState(-17);
  const dragStart = useRef<{ x: number; rotation: number } | null>(null);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = { x: event.clientX, rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    setRotation(dragStart.current.rotation + (event.clientX - dragStart.current.x) * 0.8);
  };

  const stopDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      className="frybox-scene"
      role="group"
      aria-label="Interactive checkerboard fry box model. Drag horizontally or use the arrow keys to rotate."
      tabIndex={0}
      style={{ '--box-rotation': `${rotation}deg` } as CSSProperties}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') setRotation((value) => value - 12);
        if (event.key === 'ArrowRight') setRotation((value) => value + 12);
      }}
    >
      <div className="frybox-glow" />
      <div className="fries">
        {Array.from({ length: 10 }, (_, index) => <span key={index} style={{ '--fry-index': index } as CSSProperties} />)}
      </div>
      <div className="frybox">
        <div className="frybox__front"><span>ICE<br />ON FIRE</span></div>
        <div className="frybox__side" />
        <div className="frybox__rim" />
      </div>
      <span className="frybox-ground" />
    </div>
  );
}

function CraftSection() {
  const reveal = useReveal<HTMLElement>({ order: 0 });
  const [active, setActive] = useState(0);
  const craftItems = [
    { title: 'Checkerboard Fry Box', subtitle: 'Signature packaging · Cream & flame' },
    { title: 'Paneer Tikka Skewer', subtitle: 'Fire · Fresh herbs · Char' },
    { title: 'Crimson Frost Elixir', subtitle: 'Cold-crafted · House pour' },
  ];

  return (
    <section ref={reveal.ref} className={`section craft-section ${reveal.className}`} id="craft">
      <div className="craft-copy">
        <StatusPill color="orange">INTERACTIVE 3D TASTING STUDIO</StatusPill>
        <h2>TOUCH THE<br /><span>CHECKERBOARD</span><br />CRAFT</h2>
        <p>Explore our signature Ice on Fire table artefacts in an interactive 3D-inspired display. Drag to turn our iconic checkerboard fry packaging and discover the details of our live-fire craft.</p>
        <div className="craft-list">
          {craftItems.map((item, index) => (
            <button key={item.title} type="button" className={active === index ? 'craft-list__item active' : 'craft-list__item'} onClick={() => setActive(index)}>
              <span className="craft-list__number">0{index + 1}</span>
              <span><b>{item.title}</b><small>{item.subtitle}</small></span>
              <ArrowUpRight size={13} />
            </button>
          ))}
        </div>
      </div>
      <div className="craft-stage">
        <div className="craft-stage__top"><span><i /> 3D MODEL + CHECKERBOARD FRY BOX</span><span>DRAG TO SPIN 360°</span></div>
        <FryBox3D />
        <div className="craft-stage__floor" />
        <div className="packaging-float">
          <AssetPicture asset={ICE_ASSETS.packaging} />
          <span><b>{ICE_ASSETS.packaging.caption}</b><small>{CAMPAIGN_WALL.find((entry) => entry.id === 'brand-packaging')?.detail}</small></span>
        </div>
        <span className="craft-stage__edge" />
      </div>
    </section>
  );
}

function PhilosophySection({ reducedMotion }: { reducedMotion: boolean }) {
  const reveal = useReveal<HTMLElement>({ order: 0 });
  const collageRef = useRef<HTMLDivElement>(null);

  const moveCollage = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    collageRef.current?.style.setProperty('--parallax-x', `${x * 12}px`);
    collageRef.current?.style.setProperty('--parallax-y', `${y * 12}px`);
  };

  const resetCollage = () => {
    collageRef.current?.style.setProperty('--parallax-x', '0px');
    collageRef.current?.style.setProperty('--parallax-y', '0px');
  };

  return (
    <section ref={reveal.ref} className={`section philosophy-section ${reveal.className}`} id="philosophy">
      <div className="philosophy-collage" ref={collageRef} onPointerMove={moveCollage} onPointerLeave={resetCollage}>
        <div className="philosophy-photo philosophy-photo--apron">
          <AssetPicture asset={ICE_ASSETS.apron} />
          <span>{ICE_ASSETS.apron.caption}</span>
        </div>
        <div className="philosophy-photo philosophy-photo--fries">
          <AssetPicture asset={ICE_ASSETS.frenchFry} />
        </div>
        <div className="philosophy-photo philosophy-photo--pattern">
          <AssetPicture asset={ICE_ASSETS.paneerSkewers} />
          <span>{ICE_ASSETS.paneerSkewers.caption}</span>
        </div>
        <div className="philosophy-photo philosophy-photo--woman" role="group">
          <AssetPicture asset={ICE_ASSETS.womanTable} />
          <span className="photo-caption">{ICE_ASSETS.womanTable.caption}</span>
        </div>
      </div>
      <div className="philosophy-copy">
        <StatusPill color="blue">OUR PHILOSOPHY</StatusPill>
        <h2>WHERE <span className="text-ice">GLACIAL CHILL</span><br />MEETS <span>BLISTERING HEAT</span></h2>
        <p>Born from a love of bold street-corner comfort and theatrical live-fire dining, Ice on Fire pairs vibrant crimson energy, crisp yellow-gold crunch, and sub-zero sensory finishes into an unforgettable evening ritual.</p>
        <div className="philosophy-points">
          <article><b>01</b><span><strong>500°F LIVE EMBER GRILL</strong><small>Open hardwood char-grilling locks smoky caramelization onto every skewer and sear.</small></span><i>FIRE</i></article>
          <article><b>02</b><span><strong>-196°C CRYO CONTRAST</strong><small>Hand-carved crystal ice blocks, chilled foams, and frost-kissed aromatics balance the heat.</small></span><i>ICE</i></article>
          <article><b>03</b><span><strong>CHECKERBOARD CRAFT</strong><small>Bold street-food soul elevated with precision plating, custom packaging, and zero shortcuts.</small></span><i>SOUL</i></article>
        </div>
      </div>
    </section>
  );
}

function CampaignLightbox({
  initialIndex,
  onClose,
}: {
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const touchStart = useRef<number | null>(null);
  const item = CAMPAIGN_WALL[index];
  const previous = () => setIndex((value) => (value + CAMPAIGN_WALL.length - 1) % CAMPAIGN_WALL.length);
  const next = () => setIndex((value) => (value + 1) % CAMPAIGN_WALL.length);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  const onTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) (distance > 0 ? previous : next)();
    touchStart.current = null;
  };

  return (
    <div className="modal-backdrop lightbox-backdrop" role="dialog" aria-modal="true" aria-label={`${item.caption}, campaign image`} onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <button className="modal-close" type="button" onClick={onClose} aria-label="Close image"><X size={20} /></button>
      <button className="lightbox-arrow lightbox-arrow--prev" type="button" onClick={previous} aria-label="Previous image"><ChevronLeft size={24} /></button>
      <div className="lightbox-content" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
        <AssetPicture asset={item.image} className="lightbox-content__image" />
        <div className="lightbox-content__caption"><span>{String(index + 1).padStart(2, '0')} / {String(CAMPAIGN_WALL.length).padStart(2, '0')}</span><h2>{item.caption}</h2><p>{item.detail}</p></div>
      </div>
      <button className="lightbox-arrow lightbox-arrow--next" type="button" onClick={next} aria-label="Next image"><ChevronRight size={24} /></button>
    </div>
  );
}

function CampaignWall() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeLightbox = () => setActiveIndex(null);

  return (
    <>
      <section className="section campaign-section" id="campaign-wall">
        <div className="campaign-heading">
          <div><StatusPill color="orange">THE CAMPAIGN WALL</StatusPill><h2>SEEN EVERYWHERE,<br /><span>SERVED EVERYWHERE</span></h2></div>
          <p>Good food deserves a little drama. A look at the posters, people, and packaging bringing the Ice on Fire feeling out into the world.</p>
        </div>
        <div className="campaign-grid">
          {CAMPAIGN_WALL.map((item, index) => (
            <CampaignCard key={item.id} item={item} index={index} onOpen={() => setActiveIndex(index)} />
          ))}
        </div>
      </section>
      {activeIndex !== null && <CampaignLightbox initialIndex={activeIndex} onClose={closeLightbox} />}
    </>
  );
}

function CampaignCard({
  item,
  index,
  onOpen,
}: {
  item: (typeof CAMPAIGN_WALL)[number];
  index: number;
  onOpen: () => void;
}) {
  const reveal = useReveal<HTMLElement>({ order: index % 3 });
  return (
    <figure ref={reveal.ref} className={`campaign-card campaign-card--${item.id} ${reveal.className}`} style={reveal.style}>
      <button type="button" onClick={onOpen} aria-label={`Open ${item.caption} campaign image`}>
        <AssetPicture asset={item.image} />
        <span className="campaign-card__zoom"><ArrowUpRight size={17} /></span>
        <figcaption><span>{item.detail}</span><strong>{item.caption}</strong></figcaption>
      </button>
    </figure>
  );
}

function ReservationSection() {
  const [guests, setGuests] = useState(2);
  const [confirmation, setConfirmation] = useState('');
  const dateMin = new Date().toISOString().slice(0, 10);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setConfirmation('This preview is not connected to a booking service yet. Please contact the restaurant directly.');
  };

  return (
    <section className="section reservation-section" id="reservations">
      <div className="reservation-panel">
        <div className="reservation-intro">
          <div className="reservation-intro__background" role="img" aria-label={ICE_ASSETS.womanTable.alt} style={{ backgroundImage: `linear-gradient(180deg, rgb(142 14 9 / 40%), rgb(142 14 9 / 97%)), url("${ICE_ASSETS.womanTable.srcSet.split(',')[1].split(' ')[0]}")` }} />
          <div className="reservation-intro__content">
            <StatusPill color="orange">RESERVE YOUR FLAME</StatusPill>
            <h2>BOOK THE HEAT.<br />CHILL IN STYLE.</h2>
            <p>Walk-ins are welcome at the Cryo Counter, or reserve a dedicated Ember Hearth table for tableside flame-kissed elixirs and smoking Paneer Tikka platters.</p>
            <div className="reservation-contact"><span>⌖</span> Restaurant location details coming soon</div>
            <div className="reservation-contact"><span>◷</span> Tue – Sun · 5:00 PM – 10:00 PM</div>
            <div className="reservation-contact"><span>☎</span> Contact details coming soon</div>
            <span className="reservation-flame" aria-hidden="true">✹</span>
          </div>
        </div>
        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-eyebrow">SELECT DINING EXPERIENCE</div>
          <div className="experience-options">
            <label><input type="radio" name="experience" value="ember" defaultChecked /><span><b>EMBER HEARTH TABLE</b><small>Live-fire dining &amp; tableside pours</small></span></label>
            <label><input type="radio" name="experience" value="cryo" /><span><b>CRYO ELIXIR BAR</b><small>Frostcraft cocktails, front row</small></span></label>
            <label><input type="radio" name="experience" value="lounge" /><span><b>CHECKERBOARD LOUNGE</b><small>Playful comfort, big flavour</small></span></label>
          </div>
          <div className="reservation-form__row">
            <label className="form-field"><span><CalendarDays size={12} /> DATE</span><input type="date" name="date" min={dateMin} required /></label>
            <fieldset className="party-size"><legend>PARTY SIZE</legend>{[2, 4, 6, 8].map((count) => <button type="button" key={count} className={guests === count ? 'active' : ''} onClick={() => setGuests(count)} aria-pressed={guests === count}>{count}</button>)}</fieldset>
          </div>
          <fieldset className="time-slots"><legend><Clock3 size={12} /> SEATING TIME</legend><div>{['6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM', '10:30 PM'].map((time, index) => <label key={time}><input type="radio" name="time" value={time} defaultChecked={index === 2} /><span>{time}</span></label>)}</div></fieldset>
          <div className="reservation-form__row reservation-form__row--inputs">
            <label><span className="sr-only">Your full name</span><input type="text" name="name" placeholder="Your Full Name" required /></label>
            <label><span className="sr-only">Email or phone</span><input type="text" name="contact" placeholder="Email or Phone" required /></label>
          </div>
          <input type="hidden" name="guests" value={guests} />
          <button className="reservation-submit" type="submit"><Flame size={14} /> Confirm Ice on Fire reservation <ArrowUpRight size={14} /></button>
          {confirmation && <p className="reservation-confirmation" role="status" aria-live="polite">{confirmation}</p>}
        </form>
      </div>
    </section>
  );
}

function SiteFooter({ homeHref }: { homeHref: string }) {
  const patternSource = ICE_ASSETS.pattern.srcSet.split(',')[0].split(' ')[0];
  return (
    <>
      <div className="footer-pattern" role="img" aria-label={ICE_ASSETS.pattern.alt} style={{ backgroundImage: `url("${patternSource}")` }} />
      <footer className="iof-footer">
        <div className="iof-footer__main">
          <a className="iof-brand" href={homeHref} aria-label="Ice on Fire home">
            <span className="iof-brand__mark"><Flame size={15} fill="currentColor" /></span>
            <span>ICE ON FIRE<small>LIVE FIRE · CRYO CRAFT</small></span>
          </a>
          <p>Smoky bites. Heavenly delights.<br />Crafted with fire, served with a chill.</p>
          <div className="footer-socials"><a href="https://www.instagram.com/dhrmendrparaste.in?dmpr=MjI2NWgyMHdnbXlm" aria-label="Instagram" target="_blank" rel="noreferrer">◎</a><a href="#tiktok" aria-label="TikTok">♪</a></div>
        </div>
        <nav className="iof-footer__nav" aria-label="Footer navigation">
          <a href="#signature-menu">Menu</a><a href="#craft">3D Studio</a><a href="#philosophy">Craft</a><a href="#reservations">Reservations</a>
        </nav>
        <div className="iof-footer__bottom"><span>© 2026 Ice on Fire Restaurant. All rights reserved.</span><span>FIRE MEETS ICE · EMBER HEARTH · CRYO ELIXIRS</span></div>
      </footer>
    </>
  );
}

export function IceOnFireSite({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion();
  const homeId = embedded ? 'ice-on-fire-home' : 'home';
  const MainContent = embedded ? 'div' : 'main';

  return (
    <div className="ice-on-fire-site">
      <SiteHeader homeHref={`#${homeId}`} />
      <MainContent>
        <HeroSection homeId={homeId} />
        <Ticker />
        <SignatureMenu />
        <CraftSection />
        <PhilosophySection reducedMotion={reducedMotion} />
        <CampaignWall />
        <ReservationSection />
      </MainContent>
      <SiteFooter homeHref={`#${homeId}`} />
    </div>
  );
}
