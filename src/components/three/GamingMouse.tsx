import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FallbackPlane, ModelSuspenseWrapper } from './ModelFallback';

gsap.registerPlugin(ScrollTrigger);

interface GamingMouseProps {
  introReady: boolean;
  reducedMotion: boolean;
}

const MouseGLBContent: React.FC = () => {
  const { scene } = useGLTF('/models/mouse.glb');
  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  return <primitive object={cloned} scale={1.15} />;
};

export const GamingMouse: React.FC<GamingMouseProps> = ({
  introReady,
  reducedMotion,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  // Scroll-driven offset state controlled by GSAP ScrollTrigger
  const scrollState = useRef({
    posX: 0,
    posY: 0,
    posZ: 0,
    scale: 1,
    extraSpin: 0,
    opacityScale: 1,
  });

  const { viewport } = useThree();
  const isMobile = viewport.width < 5.5;
  const baseX = isMobile ? -viewport.width * 0.25 : -viewport.width * 0.24;
  const baseY = isMobile ? 0.65 : -0.05;
  const baseScale = isMobile ? THREE.MathUtils.clamp(viewport.width * 0.17, 0.42, 0.65) : 1.0;

  // Track global pointer for subtle cursor parallax tilt
  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  // Intro animation: mouse scales up with a celebratory spin once loading wipe finishes
  useEffect(() => {
    const root = rootGroupRef.current;
    const spin = spinGroupRef.current;
    if (!root || !spin) return;

    if (!introReady) {
      root.scale.setScalar(0.001);
      return;
    }

    if (reducedMotion) {
      root.scale.setScalar(baseScale);
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      root.scale,
      { x: 0.01, y: 0.01, z: 0.01 },
      {
        x: baseScale,
        y: baseScale,
        z: baseScale,
        duration: 1.15,
        ease: 'back.out(1.45)',
      }
    ).fromTo(
      spin.rotation,
      { y: -Math.PI * 1.4 },
      { y: 0.15, duration: 1.3, ease: 'power3.out' },
      '<'
    );

    return () => {
      tl.kill();
    };
  }, [introReady, reducedMotion, baseScale]);

  // ScrollTrigger: mouse spins faster, approaches camera, scales up and exits left
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const ctx = gsap.context(() => {
      const state = scrollState.current;
      gsap.to(state, {
        posX: -5.5,
        posY: 0.4,
        posZ: 3.4,
        scale: 1.65,
        extraSpin: reducedMotion ? 0.6 : Math.PI * 3.2,
        opacityScale: 0,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  // Per-frame slow Y rotation + cursor parallax + scroll transform application
  useFrame((state, delta) => {
    const root = rootGroupRef.current;
    const spin = spinGroupRef.current;
    if (!root || !spin) return;

    const s = scrollState.current;

    if (introReady) {
      const targetScale = Math.max(0.0001, baseScale * s.scale * (s.opacityScale < 0.03 ? 0.0001 : 1));
      root.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.18);
    }

    root.position.x = baseX + s.posX;
    root.position.y = baseY + s.posY + (reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.3) * 0.05);
    root.position.z = s.posZ;
    root.visible = s.opacityScale > 0.02;

    if (!reducedMotion) {
      // Continuous slow Y-axis rotation + scroll-accelerated spin
      spin.rotation.y += delta * 0.42;
      const targetTiltX = -pointerTarget.current.y * 0.24;
      const targetTiltZ = -pointerTarget.current.x * 0.16;
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetTiltX, 0.08);
      root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, targetTiltZ, 0.08);
    }

    // Apply scroll extra spin smoothly on root Y
    root.rotation.y = s.extraSpin;
  });

  return (
    <group ref={rootGroupRef} position={[baseX, baseY, 0]}>
      <group ref={spinGroupRef}>
        <ModelSuspenseWrapper
          fallback={
            <FallbackPlane textureUrl="/assets/mouse-fallback.png" width={1.9} height={2.85} />
          }
        >
          <MouseGLBContent />
        </ModelSuspenseWrapper>
      </group>

      {/* Soft floor shadow receiver beneath the mouse */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]} receiveShadow>
        <circleGeometry args={[1.6, 32]} />
        <shadowMaterial opacity={0.32} color="#280202" />
      </mesh>
    </group>
  );
};
