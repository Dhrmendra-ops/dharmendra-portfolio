import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FallbackPlane, ModelSuspenseWrapper } from './ModelFallback';
import { soundEngine } from '../../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

interface HandcuffsProps {
  introReady: boolean;
  reducedMotion: boolean;
  oAnchorOffset: { x: number; y: number } | null;
}

const HandcuffsGLB: React.FC<{ jawRef: React.MutableRefObject<THREE.Object3D | null> }> = ({
  jawRef,
}) => {
  const { scene } = useGLTF('/models/handcuffs.glb');
  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
      if (obj.name === 'LowerJaw') {
        jawRef.current = obj;
      }
    });
    return copy;
  }, [scene, jawRef]);

  return <primitive object={cloned} scale={0.92} />;
};

export const Handcuffs: React.FC<HandcuffsProps> = ({
  introReady,
  reducedMotion,
  oAnchorOffset,
}) => {
  const pivotRef = useRef<THREE.Group>(null);
  const modelHolderRef = useRef<THREE.Group>(null);
  const jawRef = useRef<THREE.Object3D | null>(null);

  const cursorSway = useRef({ target: 0, current: 0 });
  const bailUnlockedPlayed = useRef(false);

  // GSAP-driven state across Hero -> Exit -> Contact Return
  const animState = useRef({
    dropY: 4.5, // starts above screen for intro drop-in
    scrollYOffset: 0, // flies off top when leaving Hero, returns in Contact
    swingBoost: 0, // widens swing before unlock
    jawOpenAngle: 0, // radians to open LowerJaw on unlock
    visible: 1,
    contactMode: 0, // 0 = Hero ("o" anchor), 1 = Contact ("POST YOUR BAIL")
  });

  const { viewport } = useThree();
  const isMobile = viewport.width < 5.5;

  // Compute world X/Y pivot from the DOM bounding box of the "o" in "port"
  // Model geometry has lower cuff ring centered at y ~ 0.12 and top chain at y ~ 1.65.
  // With pivot at top of chain (y = 1.65 in model space), we offset modelHolder down by -1.53
  // so the lower cuff ring sits at local y = -1.41 from pivot.
  const heroTarget = useMemo(() => {
    if (oAnchorOffset) {
      const ringWorldX = oAnchorOffset.x * (viewport.width / 2);
      const ringWorldY = oAnchorOffset.y * (viewport.height / 2);
      return {
        x: ringWorldX,
        y: ringWorldY + 1.38,
      };
    }
    return {
      x: isMobile ? 0.15 : viewport.width * 0.12,
      y: viewport.height * 0.48,
    };
  }, [oAnchorOffset, viewport.width, viewport.height, isMobile]);

  // Pointer reaction: subtle sway nudge when moving cursor
  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      cursorSway.current.target = nx * 0.085; // ~5° subtle cursor reaction
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  // Intro drop-in & bounce once loading wipe completes
  useEffect(() => {
    const state = animState.current;
    if (!introReady) {
      state.dropY = 4.5;
      return;
    }

    if (reducedMotion) {
      state.dropY = 0;
      return;
    }

    const tween = gsap.fromTo(
      state,
      { dropY: 4.2 },
      {
        dropY: 0,
        duration: 1.25,
        delay: 0.25,
        ease: 'bounce.out',
      }
    );

    return () => {
      tween.kill();
    };
  }, [introReady, reducedMotion]);

  // ScrollTrigger timelines:
  // 1) Hero scroll exit: swing wide -> unlock jaw -> fly off top
  // 2) Contact section arrival: handcuffs return from top and unlock with a click!
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const contactEl = document.getElementById('contact');
    if (!heroEl) return;

    const state = animState.current;
    const ctx = gsap.context(() => {
      // Timeline 1: Hero exit
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      exitTl
        .to(state, {
          swingBoost: reducedMotion ? 0 : 0.42,
          jawOpenAngle: 0.65,
          duration: 0.45,
          ease: 'power1.out',
        })
        .to(state, {
          scrollYOffset: 6.5,
          visible: 0,
          duration: 0.55,
          ease: 'power2.in',
        });

      // Timeline 2: Contact section return & unlock click
      if (contactEl) {
        const returnTl = gsap.timeline({
          scrollTrigger: {
            trigger: contactEl,
            start: 'top 72%',
            end: 'top 20%',
            scrub: 0.6,
            onEnter: () => {
              if (!bailUnlockedPlayed.current) {
                bailUnlockedPlayed.current = true;
                soundEngine.playHandcuffClick();
              }
            },
            onLeaveBack: () => {
              bailUnlockedPlayed.current = false;
            },
          },
        });

        returnTl
          .set(state, { contactMode: 1, visible: 1 })
          .fromTo(
            state,
            { scrollYOffset: 6.5, jawOpenAngle: 0, swingBoost: 0 },
            {
              scrollYOffset: 0.2,
              jawOpenAngle: 0.95, // snappy unlocked latch!
              swingBoost: reducedMotion ? 0 : 0.12,
              duration: 1,
              ease: 'back.out(1.3)',
            }
          );
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  useFrame((state) => {
    const pivot = pivotRef.current;
    const holder = modelHolderRef.current;
    if (!pivot || !holder) return;

    const anim = animState.current;
    pivot.visible = anim.visible > 0.02;

    // Anchor position interpolates between Hero "o" and Contact top-right
    const contactX = isMobile ? 0 : viewport.width * 0.24;
    const contactY = viewport.height * 0.44;
    const activeX = THREE.MathUtils.lerp(heroTarget.x, contactX, anim.contactMode);
    const activeY = THREE.MathUtils.lerp(heroTarget.y, contactY, anim.contactMode);

    pivot.position.x = activeX;
    pivot.position.y = activeY + anim.dropY + anim.scrollYOffset;
    pivot.position.z = 0.75;

    // Pendulum swing: ease-in-out sine, ~3s loop, 12-15° amplitude (~0.24 rad)
    cursorSway.current.current = THREE.MathUtils.lerp(
      cursorSway.current.current,
      cursorSway.current.target,
      0.06
    );

    if (reducedMotion) {
      pivot.rotation.z = 0;
    } else {
      const t = state.clock.elapsedTime;
      const baseAmplitude = 0.235; // ~13.5 degrees
      const omega = (Math.PI * 2) / 3.0; // ~3s full pendulum cycle
      const swing = Math.sin(t * omega) * (baseAmplitude + anim.swingBoost);
      pivot.rotation.z = swing + cursorSway.current.current;
    }

    // Unlock jaw animation on the GLB node if present
    if (jawRef.current) {
      jawRef.current.rotation.z = THREE.MathUtils.lerp(
        jawRef.current.rotation.z,
        anim.jawOpenAngle,
        0.18
      );
    }

    const targetScale = isMobile ? 0.68 : 0.95;
    holder.scale.setScalar(targetScale);
  });

  return (
    <group ref={pivotRef}>
      {/* Offset down from top chain anchor so pivot rotates cleanly at the top edge */}
      <group ref={modelHolderRef} position={[0, -1.5, 0]}>
        <ModelSuspenseWrapper
          fallback={
            <FallbackPlane textureUrl="/assets/handcuffs-fallback.png" width={1.8} height={2.7} />
          }
        >
          <HandcuffsGLB jawRef={jawRef} />
        </ModelSuspenseWrapper>
      </group>
    </group>
  );
};
