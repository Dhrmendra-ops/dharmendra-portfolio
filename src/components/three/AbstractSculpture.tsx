import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AbstractSculptureProps {
  introReady: boolean;
  reducedMotion: boolean;
}

function createSculptureGeometry(
  path: (angle: number) => THREE.Vector3,
  tubularSegments: number,
  radialSegments: number,
  radius: number,
  phase: number
) {
  const controlPoints = Array.from({ length: 48 }, (_, index) =>
    path((index / 48) * Math.PI * 2)
  );
  const curve = new THREE.CatmullRomCurve3(controlPoints, true, 'catmullrom', 0.5);
  const frames = curve.computeFrenetFrames(tubularSegments, true);
  const positions = new Float32Array((tubularSegments + 1) * (radialSegments + 1) * 3);
  const indices: number[] = [];

  for (let ring = 0; ring <= tubularSegments; ring += 1) {
    const t = ring / tubularSegments;
    const center = curve.getPointAt(t);
    const twist = t * Math.PI * 2 + 0.22 * Math.sin(4 * t * Math.PI + phase);
    const organicRadius =
      radius * (1 + 0.18 * Math.sin(3 * t * Math.PI * 2 + phase) + 0.07 * Math.cos(5 * t * Math.PI * 2));

    for (let side = 0; side <= radialSegments; side += 1) {
      const angle = (side / radialSegments) * Math.PI * 2 + twist;
      const normalOffset = Math.cos(angle) * organicRadius;
      const binormalOffset = Math.sin(angle) * organicRadius * 0.82;
      const point = center
        .clone()
        .addScaledVector(frames.normals[ring], normalOffset)
        .addScaledVector(frames.binormals[ring], binormalOffset);
      const vertex = (ring * (radialSegments + 1) + side) * 3;

      positions[vertex] = point.x;
      positions[vertex + 1] = point.y;
      positions[vertex + 2] = point.z;
    }
  }

  for (let ring = 0; ring < tubularSegments; ring += 1) {
    for (let side = 0; side < radialSegments; side += 1) {
      const a = ring * (radialSegments + 1) + side;
      const b = (ring + 1) * (radialSegments + 1) + side;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}

function createSculptureGeometries(tubularSegments: number, radialSegments: number) {
  const paths = [
    {
      radius: 0.15,
      phase: 0.3,
      path: (angle: number) =>
        new THREE.Vector3(
          1.05 * Math.cos(angle),
          0.67 * Math.sin(angle),
          0.36 * Math.sin(2 * angle + 0.35)
        ),
    },
    {
      radius: 0.13,
      phase: 1.4,
      path: (angle: number) =>
        new THREE.Vector3(
          0.68 * Math.sin(angle + 0.45),
          0.78 * Math.cos(angle),
          0.72 * Math.sin(angle) + 0.14 * Math.cos(2 * angle + 0.5)
        ),
    },
    {
      radius: 0.115,
      phase: 2.2,
      path: (angle: number) =>
        new THREE.Vector3(
          0.77 * Math.cos(angle + 1.1) - 0.12,
          0.34 + 0.56 * Math.sin(angle + 1.1),
          0.6 * Math.cos(angle + 1.1)
        ),
    },
  ];

  return paths.map(({ path, radius, phase }) =>
    createSculptureGeometry(path, tubularSegments, radialSegments, radius, phase)
  );
}

export const AbstractSculpture: React.FC<AbstractSculptureProps> = ({
  introReady,
  reducedMotion,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const introScale = useRef({ value: 0 });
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
  const baseX = isMobile ? -viewport.width * 0.16 : -viewport.width * 0.24;
  const baseY = isMobile ? 0.65 : -0.05;
  const baseScale = isMobile
    ? THREE.MathUtils.clamp(viewport.width * 0.17, 0.42, 0.65)
    : 1;
  const geometries = useMemo(
    () => createSculptureGeometries(isMobile ? 96 : 144, isMobile ? 10 : 14),
    [isMobile]
  );

  useEffect(
    () => () => geometries.forEach((geometry) => geometry.dispose()),
    [geometries]
  );

  useEffect(() => {
    if (reducedMotion) return;

    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.current.x = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerTarget.current.y = -((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    const resetPointer = () => {
      pointerTarget.current.x = 0;
      pointerTarget.current.y = 0;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === 'touch') resetPointer();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', resetPointer);
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('blur', resetPointer);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', resetPointer);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('blur', resetPointer);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootGroupRef.current;
    const spin = spinGroupRef.current;
    if (!root || !spin) return;

    if (!introReady) {
      introScale.current.value = 0;
      return;
    }

    if (reducedMotion) {
      introScale.current.value = baseScale;
      return;
    }

    const timeline = gsap.timeline();
    timeline
      .fromTo(
        introScale.current,
        { value: 0.001 },
        { value: baseScale, duration: 1.15, ease: 'back.out(1.45)' }
      )
      .fromTo(
        spin.rotation,
        { y: -Math.PI * 1.4 },
        { y: 0.15, duration: 1.3, ease: 'power3.out' },
        '<'
      );

    return () => {
      timeline.kill();
    };
  }, [introReady, reducedMotion, baseScale]);

  useEffect(() => {
    const heroElement = document.getElementById('hero');
    if (!heroElement) return;

    const context = gsap.context(() => {
      gsap.to(scrollState.current, {
        posX: -5.5,
        posY: 0.4,
        posZ: 3.4,
        scale: 1.65,
        extraSpin: reducedMotion ? 0.6 : Math.PI * 3.2,
        opacityScale: 0,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: heroElement,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    });

    return () => context.revert();
  }, [reducedMotion]);

  useFrame((state, delta) => {
    const root = rootGroupRef.current;
    const spin = spinGroupRef.current;
    if (!root || !spin) return;

    const scroll = scrollState.current;
    const scale = Math.max(
      0.0001,
      introScale.current.value * scroll.scale * (scroll.opacityScale < 0.03 ? 0.0001 : 1)
    );

    root.scale.setScalar(THREE.MathUtils.damp(root.scale.x, scale, 8, delta));
    root.position.x = baseX + scroll.posX;
    root.position.y =
      baseY + scroll.posY + (reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.1) * 0.035);
    root.position.z = scroll.posZ;
    root.visible = scroll.opacityScale > 0.02;

    if (!reducedMotion) {
      spin.rotation.y += delta * 0.16;
      root.rotation.x = THREE.MathUtils.damp(
        root.rotation.x,
        -pointerTarget.current.y * 0.2,
        3.5,
        delta
      );
      root.rotation.z = THREE.MathUtils.damp(
        root.rotation.z,
        -pointerTarget.current.x * 0.14,
        3.5,
        delta
      );
    }

    root.rotation.y = scroll.extraSpin;
  });

  return (
    <group ref={rootGroupRef} position={[baseX, baseY, 0]}>
      <group ref={spinGroupRef}>
        {geometries.map((geometry, index) => (
          <mesh key={index} geometry={geometry} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#e5e9f0"
              metalness={0.98}
              roughness={0.12}
              clearcoat={0.8}
              clearcoatRoughness={0.1}
              iridescence={0.18}
              iridescenceIOR={1.3}
              iridescenceThicknessRange={[140, 420]}
              envMapIntensity={1.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
