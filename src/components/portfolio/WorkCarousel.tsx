import { gsap } from 'gsap';
import { X } from 'lucide-react';
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { createPortal } from 'react-dom';
import { NOIRE_CASE_STUDY } from '../../data/noireCaseStudy';
import { NoireCaseStudy } from './NoireCaseStudy';

type Project = {
  name: string;
  category: string;
  art: 'soniq' | 'ice' | 'sarkar' | 'madhusala' | 'noire';
  posterText: string;
  coverImage?: string;
  coverAlt?: string;
  badge?: string;
};

type CursorMode = 'dot' | 'drag' | 'view' | 'view-project';

const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const PROJECTS: Project[] = [
  { name: 'SONIQ', category: 'Product campaign', art: 'soniq', posterText: 'HEAR BEYOND.' },
  { name: 'Ice on Fire', category: 'Food poster', art: 'ice', posterText: 'HOT MEETS COLD' },
  { name: 'Sarkar Regal', category: 'Fragrance visual', art: 'sarkar', posterText: 'SCENT OF PRESENCE' },
  { name: 'Madhusala', category: 'Restaurant branding', art: 'madhusala', posterText: 'MADHUSALA' },
  NOIRE_CASE_STUDY.project,
];

function ProjectArtwork({ project, sharedTransition = false }: { project: Project; sharedTransition?: boolean }) {
  return (
    <div
      className={`work-poster work-poster--${project.art}`}
      role="img"
      aria-label={project.art === 'noire' ? `${project.name}: ${project.coverAlt}` : `${project.name} poster artwork`}
    >
      {project.art === 'noire' ? (
        <>
          {project.coverImage && (
            <img
              className={`noire-poster-image${sharedTransition ? ' noire-shared-image' : ''}`}
              src={project.coverImage}
              alt=""
              loading="lazy"
            />
          )}
          <div className="noire-poster-shade" />
          <span className="noire-card-badge">{project.badge}</span>
          <div className="noire-poster-copy">
            <strong>{project.name}</strong>
            <span>{project.category}</span>
          </div>
        </>
      ) : (
        <>
          <span className="work-poster__overline">{project.category}</span>
          <div className="work-poster__art" aria-hidden="true">
            {project.art === 'soniq' && <span className="soniq-orbit" />}
            {project.art === 'ice' && <span className="ice-mark"><span>ICE</span><i>×</i><span>FIRE</span></span>}
            {project.art === 'sarkar' && <span className="sarkar-bottle"><i /><b /></span>}
            {project.art === 'madhusala' && <span className="madhusala-seal">M</span>}
          </div>
          <strong className="work-poster__title">{project.posterText}</strong>
        </>
      )}
    </div>
  );
}

function WorkCard({
  project,
  index,
  onOpen,
  sharedTransition,
}: {
  project: Project;
  index: number;
  onOpen: (index: number, element: HTMLElement, detail: number) => void;
  sharedTransition: boolean;
}) {
  const openFromClick = (event: MouseEvent<HTMLElement>) =>
    onOpen(index, event.currentTarget, event.detail);
  const openFromKeyboard = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onOpen(index, event.currentTarget, 0);
  };

  return (
    <article
      className="work-card"
      role="button"
      tabIndex={0}
      data-project-index={index}
      aria-label={`View ${project.name} project`}
      onClick={openFromClick}
      onKeyDown={openFromKeyboard}
    >
      <ProjectArtwork project={project} sharedTransition={sharedTransition} />
      <div className="work-card__caption">
        <span className="work-card__index">{String(index + 1).padStart(2, '0')}</span>
        <h3>{project.name}</h3>
        <span className="work-card__category">{project.category}</span>
      </div>
    </article>
  );
}

export function WorkCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const offsetRef = useRef(0);
  const snapOffsetsRef = useRef<number[]>([]);
  const activeIndexRef = useRef(0);
  const dragStartRef = useRef({ x: 0, offset: 0 });
  const pointerSampleRef = useRef({ x: 0, time: 0 });
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
  const pressedCardRef = useRef<HTMLElement | null>(null);
  const pointerClickHandledRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);
  const cursorTargetRef = useRef({ x: -100, y: -100 });
  const cursorPositionRef = useRef({ x: -100, y: -100 });
  const cursorInitializedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorMode, setCursorMode] = useState<CursorMode>('dot');
  const [cursorVisible, setCursorVisible] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const clampOffset = useCallback((value: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return 0;
    return Math.max(Math.min(0, viewport.clientWidth - track.scrollWidth), Math.min(0, value));
  }, []);

  const updateActiveIndex = useCallback((value: number) => {
    const offsets = snapOffsetsRef.current;
    if (!offsets.length) return;
    const nextIndex = offsets.reduce(
      (nearest, candidate, index) =>
        Math.abs(candidate - value) < Math.abs(offsets[nearest] - value) ? index : nearest,
      0
    );
    if (activeIndexRef.current === nextIndex) return;
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
  }, []);

  const applyOffset = useCallback((value: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = clampOffset(value);
    offsetRef.current = next;
    track.style.transform = `translate3d(${next}px, 0, 0)`;
    updateActiveIndex(next);
  }, [clampOffset, updateActiveIndex]);

  const getSnapOffsets = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return [];
    const trackRect = track.getBoundingClientRect();
    const cards = Array.from(track.querySelectorAll<HTMLElement>('.work-card-frame'));
    const firstCard = cards[0];
    if (!firstCard) return [];
    const firstCardLeft = firstCard.getBoundingClientRect().left - trackRect.left;
    return cards.map((card) => {
      const cardLeft = card.getBoundingClientRect().left - trackRect.left;
      return clampOffset(firstCardLeft - cardLeft);
    });
  }, [clampOffset]);

  const nearestSnapOffset = useCallback((value: number) => {
    const offsets = snapOffsetsRef.current;
    return offsets.reduce(
      (nearest, candidate) => Math.abs(candidate - value) < Math.abs(nearest - value) ? candidate : nearest,
      offsets[0] ?? 0
    );
  }, []);

  const cancelMotion = useCallback(() => {
    if (animationFrameRef.current === null) return;
    window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = null;
  }, []);

  const animateToSnap = useCallback((initialVelocity = 0, forcedTarget?: number) => {
    cancelMotion();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      applyOffset(forcedTarget ?? nearestSnapOffset(offsetRef.current));
      return;
    }

    let velocity = initialVelocity;
    let target = forcedTarget;
    const tick = () => {
      if (Math.abs(velocity) > 0.45) {
        const proposed = offsetRef.current + velocity;
        const next = clampOffset(proposed);
        if (next !== proposed) velocity = 0;
        else velocity *= 0.92;
        applyOffset(next);
      } else {
        target ??= nearestSnapOffset(offsetRef.current);
        const distance = target - offsetRef.current;
        if (Math.abs(distance) < 0.5) {
          applyOffset(target);
          animationFrameRef.current = null;
          return;
        }
        applyOffset(offsetRef.current + distance * 0.2);
      }
      animationFrameRef.current = window.requestAnimationFrame(tick);
    };

    animationFrameRef.current = window.requestAnimationFrame(tick);
  }, [applyOffset, cancelMotion, clampOffset, nearestSnapOffset]);

  const animateCardHover = useCallback((activeCard: HTMLElement | null) => {
    const track = trackRef.current;
    if (!track) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.querySelectorAll<HTMLElement>('.work-card').forEach((card) => {
      const isActive = card === activeCard;
      gsap.to(card, {
        scale: isActive ? 1.03 : 1,
        opacity: activeCard && !isActive ? 0.55 : 1,
        duration: reducedMotion ? 0 : 0.5,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      const image = card.querySelector<HTMLElement>('.work-poster__art');
      if (image) {
        gsap.to(image, {
          scale: isActive ? 1.06 : 1,
          duration: reducedMotion ? 0 : 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }, []);

  const setProjectWithTransition = (index: number | null) => {
    const update = () => flushSync(() => setSelectedProject(index));
    if (
      document.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.startViewTransition(update);
    } else {
      update();
    }
  };

  const openProject = (index: number, element: HTMLElement) => {
    returnFocusRef.current = element;
    setCursorVisible(false);
    setProjectWithTransition(index);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    cancelMotion();
    draggingRef.current = true;
    didDragRef.current = false;
    pressedCardRef.current = event.target instanceof Element
      ? event.target.closest<HTMLElement>('.work-card')
      : null;
    dragStartRef.current = { x: event.clientX, offset: offsetRef.current };
    pointerSampleRef.current = { x: event.clientX, time: event.timeStamp };
    velocityRef.current = 0;
    event.currentTarget.classList.add('is-dragging');
    cursorRef.current?.classList.add('is-dragging');
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const delta = event.clientX - dragStartRef.current.x;
    if (Math.abs(delta) > 6) didDragRef.current = true;
    applyOffset(dragStartRef.current.offset + delta);
    const elapsed = Math.max(1, event.timeStamp - pointerSampleRef.current.time);
    velocityRef.current = ((event.clientX - pointerSampleRef.current.x) / elapsed) * 16;
    pointerSampleRef.current = { x: event.clientX, time: event.timeStamp };
  };

  const finishPointer = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    event.currentTarget.classList.remove('is-dragging');
    cursorRef.current?.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const pressedCard = pressedCardRef.current;
    pressedCardRef.current = null;
    if (!cancelled && !didDragRef.current && pressedCard) {
      const index = Number(pressedCard.dataset.projectIndex);
      if (Number.isInteger(index) && index >= 0 && index < PROJECTS.length) {
        pointerClickHandledRef.current = true;
        openProject(index, pressedCard);
        window.setTimeout(() => {
          pointerClickHandledRef.current = false;
        }, 0);
      }
    }
    if (cancelled) didDragRef.current = true;
    animateToSnap(velocityRef.current);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => finishPointer(event);
  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => finishPointer(event, true);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const offsets = snapOffsetsRef.current;
    if (!offsets.length) return;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(offsets.length - 1, activeIndexRef.current + direction));
    animateToSnap(0, offsets[nextIndex]);
  };

  const handleCarouselEnter = () => {
    if (!hasFinePointer()) return;
    setCursorMode('drag');
    setCursorVisible(true);
  };

  const handleCardEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasFinePointer() || draggingRef.current) return;
    const index = Number(event.currentTarget.querySelector<HTMLElement>('.work-card')?.dataset.projectIndex);
    setCursorMode(PROJECTS[index]?.art === 'noire' ? 'view-project' : 'view');
    animateCardHover(event.currentTarget.querySelector<HTMLElement>('.work-card'));
  };

  const handleCardLeave = () => {
    if (!hasFinePointer() || draggingRef.current) return;
    setCursorMode('drag');
    animateCardHover(null);
  };

  useEffect(() => {
    const section = document.querySelector<HTMLElement>('.work-section');
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.unobserve(section);
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const updateTrackBounds = () => {
      const firstCard = track.querySelector<HTMLElement>('.work-card-frame');
      if (firstCard) {
        track.style.paddingRight = `${Math.max(0, viewport.clientWidth - firstCard.clientWidth - 8)}px`;
      }
      snapOffsetsRef.current = getSnapOffsets();
      applyOffset(offsetRef.current);
    };
    updateTrackBounds();
    const observer = new ResizeObserver(updateTrackBounds);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [applyOffset, getSnapOffsets]);

  useEffect(() => {
    const finePointer = hasFinePointer();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursor = cursorRef.current;
    if (!finePointer || reducedMotion || !cursor) return;

    let frameId = 0;
    let animationPending = false;
    const handleMove = (event: WindowEventMap['pointermove']) => {
      if (event.pointerType === 'touch') return;
      cursorTargetRef.current = { x: event.clientX, y: event.clientY };
      if (!cursorInitializedRef.current) {
        cursorPositionRef.current = cursorTargetRef.current;
        cursorInitializedRef.current = true;
      }
      if (!animationPending) {
        animationPending = true;
        frameId = window.requestAnimationFrame(animateCursor);
      }
    };

    const animateCursor = () => {
      const current = cursorPositionRef.current;
      const target = cursorTargetRef.current;
      const deltaX = target.x - current.x;
      const deltaY = target.y - current.y;
      if (Math.abs(deltaX) > 0.1 || Math.abs(deltaY) > 0.1) {
        current.x += deltaX * 0.15;
        current.y += deltaY * 0.15;
      } else {
        current.x = target.x;
        current.y = target.y;
      }
      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(target.x - current.x) > 0.1 || Math.abs(target.y - current.y) > 0.1) {
        frameId = window.requestAnimationFrame(animateCursor);
      } else {
        animationPending = false;
      }
    };

    window.addEventListener('pointermove', handleMove);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (selectedProject === null) return;
    document.body.classList.add('modal-open');
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: WindowEventMap['keydown']) => {
      if (event.key === 'Escape') setSelectedProject(null);
      if (event.key === 'Tab') {
        const caseStudy = document.querySelector<HTMLElement>('.noire-case-study');
        const dialog =
          caseStudy?.querySelector<HTMLElement>('.noire-lightbox__dialog') ??
          caseStudy ??
          document.querySelector<HTMLElement>('.work-modal__dialog');
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled])');
        const first = focusable?.[0];
        const last = focusable?.[focusable.length - 1];
        if (!first || !last) {
          event.preventDefault();
          closeButtonRef.current?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    const track = trackRef.current;
    return () => {
      if (track) {
        gsap.killTweensOf(track.querySelectorAll('.work-card, .work-poster__art'));
      }
      cancelMotion();
    };
  }, [cancelMotion]);

  const selected = selectedProject === null ? null : PROJECTS[selectedProject];

  return (
    <>
      <section
        className={`work-section${visible ? ' is-visible' : ''}`}
        id="work"
        aria-labelledby="work-title"
      >
        <div className="work-section__heading">
          <h2 id="work-title">Selected <em>Work</em></h2>
          <span className="work-section__counter" aria-live="polite" aria-atomic="true">
            {String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>
        <div
          ref={viewportRef}
          className="work-carousel__viewport"
          role="region"
          aria-label="Project carousel. Use the left and right arrow keys to browse."
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerEnter={handleCarouselEnter}
          onPointerLeave={() => {
            if (hasFinePointer()) {
              setCursorMode('dot');
              setCursorVisible(false);
            }
            animateCardHover(null);
          }}
        >
          <div ref={trackRef} className="work-carousel__track">
            {PROJECTS.map((project, index) => (
              <div
                className="work-card-frame"
                key={project.name}
                style={{ '--card-index': index } as CSSProperties}
                onPointerEnter={handleCardEnter}
                onPointerLeave={handleCardLeave}
              >
                <WorkCard
                  project={project}
                  index={index}
                  sharedTransition={selectedProject === null}
                  onOpen={(projectIndex, element, detail) => {
                    if (detail > 0 && pointerClickHandledRef.current) {
                      pointerClickHandledRef.current = false;
                      return;
                    }
                    if (detail > 0 && didDragRef.current) {
                      didDragRef.current = false;
                      return;
                    }
                    openProject(projectIndex, element);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      {createPortal(
        <div
          ref={cursorRef}
          className={`work-cursor${cursorVisible ? ' is-visible' : ''}${cursorMode !== 'dot' ? ' is-active' : ''}${cursorMode === 'view-project' ? ' work-cursor--project' : ''}`}
          aria-hidden="true"
        >
          <span>{cursorMode === 'dot' ? '' : cursorMode === 'view-project' ? NOIRE_CASE_STUDY.project.cursorLabel : cursorMode}</span>
        </div>,
        document.body
      )}
      {selected?.art === 'noire' && createPortal(
        <NoireCaseStudy
          closeButtonRef={closeButtonRef}
          onClose={() => setProjectWithTransition(null)}
          onNextProject={() => {
            const nextCard = trackRef.current?.querySelector<HTMLElement>('.work-card[data-project-index="1"]');
            if (nextCard) returnFocusRef.current = nextCard;
            setSelectedProject(nextCard ? 1 : null);
          }}
        />,
        document.body
      )}
      {selected && selected.art !== 'noire' && createPortal(
        <div
          className="work-modal"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setProjectWithTransition(null);
          }}
        >
          <section
            className="work-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
          >
            <button
              ref={closeButtonRef}
              className="work-modal__close"
              type="button"
              aria-label="Close project details"
              onClick={() => setProjectWithTransition(null)}
            >
              <X size={19} aria-hidden="true" />
            </button>
            <div className="work-modal__artwork">
              <ProjectArtwork project={selected} />
            </div>
            <div className="work-modal__copy">
              <span className="work-card__index">
                {String(PROJECTS.indexOf(selected) + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
              </span>
              <h2 id="work-modal-title">{selected.name}</h2>
              <p>{selected.category}</p>
            </div>
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
