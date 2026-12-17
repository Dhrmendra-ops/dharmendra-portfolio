import { ChevronLeft, ChevronRight, ArrowUpRight, X } from 'lucide-react';
import { type CSSProperties, type KeyboardEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { NOIRE_CASE_STUDY } from '../../data/noireCaseStudy';

interface NoireCaseStudyProps {
  closeButtonRef: RefObject<HTMLButtonElement>;
  onClose: () => void;
  onNextProject: () => void;
}

function NoireSymbol() {
  return (
    <svg className="noire-logo__mark" viewBox="0 0 180 220" aria-hidden="true">
      <path className="noire-logo__cap" d="M78 12h24v28H78z M72 46h36 M68 54h44v15H68z" />
      <path className="noire-logo__symbol" d="M69 72 34 119l55 82 57-69-34-60M48 99l47 79 39-58" />
    </svg>
  );
}

function NoireLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`noire-logo${compact ? ' noire-logo--compact' : ''}`}
      role="img"
      aria-label={NOIRE_CASE_STUDY.project.logoAlt}
    >
      <NoireSymbol />
      <span className="noire-logo__wordmark">{NOIRE_CASE_STUDY.project.name}</span>
      <span className="noire-logo__descriptor">{NOIRE_CASE_STUDY.hero.descriptor}</span>
    </div>
  );
}

function ConstructionArtwork({ step, alt }: { step: number; alt: string }) {
  if (step === 2) {
    return <NoireLogo compact />;
  }

  if (step === 1) {
    return (
      <svg className="noire-construction__drawing noire-construction__drawing--n" viewBox="0 0 220 250" role="img" aria-label={alt}>
        <path className="noire-construction__line" d="M47 61 19 108l73 119 110-126-36-68" />
        <path className="noire-construction__line noire-construction__line--delay" d="m44 83 77 119 52-83" />
      </svg>
    );
  }

  return (
    <svg className="noire-construction__drawing" viewBox="0 0 220 250" role="img" aria-label={alt}>
      <path className="noire-construction__line" d="M88 18h44v35H88zM80 61h60M66 74h88v23H66zM69 99 24 153l75 82 101-83-49-53" />
      <path className="noire-construction__line noire-construction__line--delay" d="M69 108c-9 45 4 87 30 127m52-136c28 37 31 79 18 115" />
    </svg>
  );
}

export function NoireCaseStudy({
  closeButtonRef,
  onClose,
  onNextProject,
}: NoireCaseStudyProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxOpenRef = useRef(false);
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const revealItems = Array.from(scroller.querySelectorAll<HTMLElement>('[data-noire-reveal]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver: IntersectionObserver | null = null;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-in'));
    } else {
      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          });
        },
        { root: scroller, threshold: 0.14 }
      );
      revealObserver = observer;
      revealItems.forEach((item) => observer.observe(item));
    }

    const markers = Array.from(scroller.querySelectorAll<HTMLElement>('[data-step-marker]'));
    let stepObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      stepObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            if (entry.target instanceof HTMLElement) setActiveStep(Number(entry.target.dataset.stepMarker));
          });
        },
        { root: scroller, threshold: 0.5 }
      );
      markers.forEach((marker) => stepObserver?.observe(marker));
    } else {
      setActiveStep(NOIRE_CASE_STUDY.construction.steps.length - 1);
    }

    const parallaxImages = reducedMotion
      ? []
      : Array.from(scroller.querySelectorAll<HTMLElement>('[data-parallax]'));
    let frame = 0;
    const updateParallax = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const bounds = scroller.getBoundingClientRect();
        parallaxImages.forEach((image) => {
          const rect = image.getBoundingClientRect();
          const offset = Math.max(-18, Math.min(18, (bounds.height / 2 - (rect.top + rect.height / 2)) * 0.035));
          image.style.setProperty('--parallax-y', `${offset}px`);
        });
      });
    };
    if (parallaxImages.length) {
      scroller.addEventListener('scroll', updateParallax, { passive: true });
      updateParallax();
    }

    return () => {
      stepObserver?.disconnect();
      revealObserver?.disconnect();
      scroller.removeEventListener('scroll', updateParallax);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex !== null && !lightboxOpenRef.current) {
      lightboxOpenRef.current = true;
      lightboxCloseRef.current?.focus();
    } else if (lightboxIndex === null && lightboxOpenRef.current) {
      lightboxOpenRef.current = false;
      lightboxTriggerRef.current?.focus();
    }
  }, [lightboxIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (lightboxIndex === null) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
      return;
    }

    if (event.key === 'Escape') {
      event.stopPropagation();
      setLightboxIndex(null);
    } else if (event.key === 'ArrowLeft') {
      event.stopPropagation();
      setLightboxIndex((current) => ((current ?? 0) - 1 + NOIRE_CASE_STUDY.products.length) % NOIRE_CASE_STUDY.products.length);
    } else if (event.key === 'ArrowRight') {
      event.stopPropagation();
      setLightboxIndex((current) => ((current ?? 0) + 1) % NOIRE_CASE_STUDY.products.length);
    } else if (event.key === 'Tab') {
      const dialog = event.currentTarget.querySelector<HTMLElement>('.noire-lightbox__dialog');
      const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled])');
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first && last) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last && first) {
        event.preventDefault();
        first.focus();
      }
      event.stopPropagation();
    }
  };

  return (
    <div
      ref={scrollerRef}
      className="noire-case-study"
      role="dialog"
      aria-modal="true"
      aria-labelledby="noire-case-title"
      onKeyDown={handleKeyDown}
    >
      <header className="noire-case-study__header">
        <span>{NOIRE_CASE_STUDY.header}</span>
        <button ref={closeButtonRef} type="button" className="noire-case-study__close" aria-label={NOIRE_CASE_STUDY.controls.close} onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <main>
        <section className="noire-hero" aria-labelledby="noire-case-title">
          <img
            className="noire-hero__image noire-shared-image"
            src={NOIRE_CASE_STUDY.project.coverImage}
            alt={NOIRE_CASE_STUDY.project.coverAlt}
          />
          <div className="noire-hero__shade" />
          <div className="noire-hero__content">
            <NoireLogo />
            <span className="noire-hero__tagline">{NOIRE_CASE_STUDY.hero.subtitle}</span>
            <h1 id="noire-case-title" className="sr-only">{NOIRE_CASE_STUDY.project.name} — {NOIRE_CASE_STUDY.project.category}</h1>
          </div>
          <span className="noire-hero__index">{NOIRE_CASE_STUDY.hero.index}</span>
          <span className="noire-hero__scroll">{NOIRE_CASE_STUDY.scrollPrompt} <i /></span>
        </section>

        <section className="noire-info-row" aria-label={NOIRE_CASE_STUDY.projectDetailsLabel}>
          {NOIRE_CASE_STUDY.info.map((item, index) => (
            <div
              className="noire-info-row__item"
              data-noire-reveal
              key={item.label}
              style={{ '--reveal-order': index } as CSSProperties}
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="noire-intro noire-section-wrap">
          <article data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.overview}</span>
            <h2>{NOIRE_CASE_STUDY.overview.title}</h2>
            <p>{NOIRE_CASE_STUDY.overview.text}</p>
          </article>
          <article data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.challenge}</span>
            <h2>{NOIRE_CASE_STUDY.challenge.title}</h2>
            <p>{NOIRE_CASE_STUDY.challenge.text}</p>
          </article>
        </section>

        <section className="noire-strategy noire-section-wrap" aria-labelledby="noire-strategy-title">
          <div className="noire-section-heading" data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.strategyEyebrow}</span>
            <h2 id="noire-strategy-title">{NOIRE_CASE_STUDY.sections.strategyTitle}</h2>
          </div>
          <div className="noire-strategy__track" aria-label={NOIRE_CASE_STUDY.sections.strategyCardsAria}>
            {NOIRE_CASE_STUDY.strategy.map((item, index) => (
              <article className="noire-glass-card" data-noire-reveal key={item.title} style={{ '--reveal-order': index } as CSSProperties}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="noire-construction noire-section-wrap" aria-labelledby="noire-construction-title">
          <div className="noire-section-heading" data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.constructionEyebrow}</span>
            <h2 id="noire-construction-title">{NOIRE_CASE_STUDY.sections.constructionTitle}</h2>
          </div>
          <div className="noire-construction__sequence">
            <div className="noire-construction__sticky">
              <div className="noire-construction__scene">
                <div className={`noire-construction__art noire-construction__art--step-${activeStep + 1}`}>
                  <ConstructionArtwork step={activeStep} alt={NOIRE_CASE_STUDY.construction.steps[activeStep].alt} />
                </div>
                <div className="noire-construction__caption" aria-live="polite">
                  <span>{NOIRE_CASE_STUDY.construction.steps[activeStep].title}</span>
                  <p>{NOIRE_CASE_STUDY.construction.steps[activeStep].caption}</p>
                </div>
                <span className="noire-construction__counter">0{activeStep + 1} <i>/</i> 03</span>
                <figure className="noire-construction__reference">
                  <img src={NOIRE_CASE_STUDY.construction.sourceImage} alt={NOIRE_CASE_STUDY.construction.sourceAlt} loading="lazy" />
                  <figcaption>{NOIRE_CASE_STUDY.construction.sourceCaption}</figcaption>
                </figure>
                {activeStep === 2 && (
                  <figure className="noire-construction__final-reference">
                    <img src={NOIRE_CASE_STUDY.construction.finalImage} alt={NOIRE_CASE_STUDY.construction.finalAlt} loading="lazy" />
                    <figcaption>{NOIRE_CASE_STUDY.construction.finalCaption}</figcaption>
                  </figure>
                )}
              </div>
            </div>
            <div className="noire-construction__markers" aria-hidden="true">
              {NOIRE_CASE_STUDY.construction.steps.map((step, index) => (
                <div className="noire-construction__marker" data-step-marker={index} key={step.title} />
              ))}
            </div>
          </div>
          <aside className="noire-small-mark" data-noire-reveal>
            <div>
              <span className="noire-eyebrow">{NOIRE_CASE_STUDY.construction.smallMarkTitle}</span>
              <p>{NOIRE_CASE_STUDY.construction.smallMarkText}</p>
            </div>
            <div className="noire-small-mark__sizes" aria-label={NOIRE_CASE_STUDY.construction.smallMarkAlt}>
              {[24, 48, 96].map((size) => (
                <span key={size}>
                  <i style={{ width: size, height: size }}><NoireSymbol /></i>
                  <small>{size}px</small>
                </span>
              ))}
            </div>
          </aside>
        </section>

        <section className="noire-icon-meaning noire-section-wrap" aria-labelledby="noire-icon-title">
          <figure className="noire-icon-meaning__image" data-noire-reveal>
            <img src={NOIRE_CASE_STUDY.iconMeaning.image} alt={NOIRE_CASE_STUDY.iconMeaning.imageAlt} loading="lazy" />
          </figure>
          <div className="noire-icon-meaning__copy" data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.iconEyebrow}</span>
            <h2 id="noire-icon-title">{NOIRE_CASE_STUDY.iconMeaning.title}</h2>
            {NOIRE_CASE_STUDY.iconMeaning.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className="noire-products noire-section-wrap" aria-labelledby="noire-products-title">
          <div className="noire-section-heading" data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.productsEyebrow}</span>
            <h2 id="noire-products-title">{NOIRE_CASE_STUDY.sections.productsTitle}</h2>
          </div>
          <div className="noire-products__grid">
            {NOIRE_CASE_STUDY.products.map((item, index) => (
              <button
                type="button"
                className={`noire-product noire-product--${index + 1}`}
                data-noire-reveal
                data-parallax
                key={item.src}
                aria-label={`${NOIRE_CASE_STUDY.controls.openImage} ${item.title} image`}
                onClick={(event) => {
                  lightboxTriggerRef.current = event.currentTarget;
                  setLightboxIndex(index);
                }}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span>{item.title}<i>↗</i></span>
              </button>
            ))}
          </div>
        </section>

        <section className="noire-campaign" aria-label={NOIRE_CASE_STUDY.sections.campaignAria}>
          <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.campaignEyebrow}</span>
          <div className="noire-campaign__marquee">
            {[0, 1].map((copy) => (
              <div className="noire-campaign__group" aria-hidden={copy === 1} key={copy}>
                {NOIRE_CASE_STUDY.campaignImages.map((item) => (
                  <figure key={`${copy}-${item.src}`}>
                    <img src={item.src} alt={copy === 0 ? item.alt : ''} loading="lazy" />
                    <figcaption>{NOIRE_CASE_STUDY.project.name} / {NOIRE_CASE_STUDY.hero.descriptor}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="noire-outcome noire-section-wrap">
          <div data-noire-reveal>
            <span className="noire-eyebrow">{NOIRE_CASE_STUDY.sections.outcomeEyebrow}</span>
            <p>{NOIRE_CASE_STUDY.outcome}</p>
          </div>
          <a
            href="#work"
            className="noire-next-project"
            aria-label={NOIRE_CASE_STUDY.sections.nextProjectAria}
            onClick={(event) => {
              event.preventDefault();
              onNextProject();
            }}
          >
            <span><small>{NOIRE_CASE_STUDY.sections.nextProjectLabel}</small><strong>{NOIRE_CASE_STUDY.sections.nextProjectTitle}</strong></span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        </section>
      </main>

      <footer className="noire-case-study__footer">
        <span>{NOIRE_CASE_STUDY.sections.footer}</span>
        <button type="button" onClick={onClose}>{NOIRE_CASE_STUDY.sections.backToPortfolio}</button>
      </footer>

      {lightboxIndex !== null && (
        <div
          className="noire-lightbox"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <section className="noire-lightbox__dialog" role="dialog" aria-modal="true" aria-labelledby="noire-lightbox-title">
            <button ref={lightboxCloseRef} type="button" className="noire-lightbox__close" aria-label={NOIRE_CASE_STUDY.controls.closeImage} onClick={() => setLightboxIndex(null)}>
              <X size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="noire-lightbox__arrow"
              aria-label={NOIRE_CASE_STUDY.controls.previousImage}
              onClick={() => setLightboxIndex((lightboxIndex - 1 + NOIRE_CASE_STUDY.products.length) % NOIRE_CASE_STUDY.products.length)}
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <img src={NOIRE_CASE_STUDY.products[lightboxIndex].src} alt={NOIRE_CASE_STUDY.products[lightboxIndex].alt} />
            <button
              type="button"
              className="noire-lightbox__arrow"
              aria-label={NOIRE_CASE_STUDY.controls.nextImage}
              onClick={() => setLightboxIndex((lightboxIndex + 1) % NOIRE_CASE_STUDY.products.length)}
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
            <h2 id="noire-lightbox-title">{NOIRE_CASE_STUDY.products[lightboxIndex].title}</h2>
          </section>
        </div>
      )}
    </div>
  );
}
