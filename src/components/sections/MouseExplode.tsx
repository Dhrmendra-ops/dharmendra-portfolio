import { type FC, useCallback, useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 235;
const MAX_PARALLEL_LOADS = 8;

function frameUrl(frame: number, mobile: boolean) {
  const sequence = String(frame + 1).padStart(3, '0');
  const variant = mobile ? 'mobile' : 'desktop';
  return `/frames/mouse/${variant}/mouse-${sequence}.webp`;
}

interface MouseExplodeProps {
  reducedMotion: boolean;
}

export const MouseExplode: FC<MouseExplodeProps> = ({ reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [mobile, setMobile] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches
  );

  const drawCurrentFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const imageIndex = Math.round(currentProgressRef.current * (FRAME_COUNT - 1));
    const image = framesRef.current[imageIndex];
    if (!canvas || !image?.complete || !image.naturalWidth) return;

    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(bounds.width * pixelRatio);
    const height = Math.round(bounds.height * pixelRatio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      console.error('Unable to create the mouse animation canvas context.');
      return;
    }

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, bounds.width, bounds.height);

    const coverScale = Math.max(
      bounds.width / image.naturalWidth,
      bounds.height / image.naturalHeight
    );
    const scale = coverScale * 1.12;
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.drawImage(
      image,
      (bounds.width - drawWidth) / 2 + bounds.width * 0.06,
      (bounds.height - drawHeight) / 2,
      drawWidth,
      drawHeight
    );
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateVariant = (event: MediaQueryListEvent) => setMobile(event.matches);
    mediaQuery.addEventListener('change', updateVariant);
    return () => mediaQuery.removeEventListener('change', updateVariant);
  }, []);

  useEffect(() => {
    const frames = Array<HTMLImageElement | null>(FRAME_COUNT).fill(null);
    const requestedImages: HTMLImageElement[] = [];
    let cancelled = false;
    let nextFrame = 1;
    let activeLoads = 0;
    let completedLoads = 0;
    framesRef.current = frames;
    setLoadedFrames(0);

    const loadRemainingFrames = () => {
      while (
        !cancelled &&
        activeLoads < MAX_PARALLEL_LOADS &&
        nextFrame < FRAME_COUNT
      ) {
        const frameNumber = nextFrame;
        nextFrame += 1;
        activeLoads += 1;

        const image = new Image();
        image.decoding = 'async';
        frames[frameNumber] = image;
        requestedImages.push(image);
        image.onload = () => {
          activeLoads -= 1;
          completedLoads += 1;
          if (cancelled) return;
          if (completedLoads % 12 === 0 || completedLoads === FRAME_COUNT - 1) {
            setLoadedFrames(completedLoads + 1);
          }
          drawCurrentFrame();
          loadRemainingFrames();
        };
        image.onerror = () => {
          activeLoads -= 1;
          completedLoads += 1;
          console.error(`Unable to load mouse animation frame ${frameNumber + 1}.`);
          if (cancelled) return;
          if (completedLoads % 12 === 0 || completedLoads === FRAME_COUNT - 1) {
            setLoadedFrames(completedLoads + 1);
          }
          loadRemainingFrames();
        };
        image.src = frameUrl(frameNumber, mobile);
      }
    };

    const firstFrame = new Image();
    firstFrame.decoding = 'async';
    frames[0] = firstFrame;
    requestedImages.push(firstFrame);
    firstFrame.onload = () => {
      if (cancelled) return;
      setLoadedFrames(1);
      drawCurrentFrame();
      if (!reducedMotion) loadRemainingFrames();
    };
    firstFrame.onerror = () => {
      console.error('Unable to load the first mouse animation frame.');
      if (!cancelled) {
        setLoadedFrames(1);
        if (!reducedMotion) loadRemainingFrames();
      }
    };
    firstFrame.src = frameUrl(0, mobile);

    return () => {
      cancelled = true;
      requestedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [drawCurrentFrame, mobile, reducedMotion]);

  useEffect(() => {
    const section = document.getElementById('hero');
    if (!section || reducedMotion) return;

    let animationFrame = 0;
    const animate = () => {
      animationFrame = 0;
      const difference = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += difference * 0.18;
      if (Math.abs(difference) < 0.001) {
        currentProgressRef.current = targetProgressRef.current;
      }
      drawCurrentFrame();

      if (Math.abs(targetProgressRef.current - currentProgressRef.current) >= 0.001) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };
    const onScroll = () => {
      const start = section.offsetTop;
      const scrollLength = Math.max(1, section.offsetHeight - window.innerHeight);
      targetProgressRef.current = Math.min(
        1,
        Math.max(0, (window.scrollY - start) / scrollLength)
      );
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animate);
    };
    const onResize = () => {
      drawCurrentFrame();
      onScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [drawCurrentFrame, reducedMotion]);

  return (
    <figure className="mouse-explode">
      <div className="mouse-explode__stage">
        <canvas
          ref={canvasRef}
          className="mouse-explode__canvas"
          aria-label="Scroll-driven exploded view of a computer mouse"
          role="img"
        />
      </div>
      <figcaption className="mouse-explode__caption">
        <span>FIG. 01 // DISASSEMBLY</span>
        <span aria-live="polite">
          {String(loadedFrames).padStart(3, '0')} / {FRAME_COUNT}
        </span>
      </figcaption>
    </figure>
  );
};
