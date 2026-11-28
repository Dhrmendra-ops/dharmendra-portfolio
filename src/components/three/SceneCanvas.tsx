import React, { lazy, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';

// Lazy-load heavy 3D model components so initial bundle & loading screen mount immediately
const AbstractSculpture = lazy(() =>
  import('./AbstractSculpture').then((m) => ({ default: m.AbstractSculpture }))
);
const Handcuffs = lazy(() =>
  import('./Handcuffs').then((m) => ({ default: m.Handcuffs }))
);

interface SceneCanvasProps {
  introReady: boolean;
  reducedMotion: boolean;
  oAnchorOffset: { x: number; y: number } | null;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  introReady,
  reducedMotion,
  oAnchorOffset,
}) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Studio + crime-noir lighting rig */}
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
        {/* Cool metallic fill */}
        <directionalLight position={[-5, 2, 4]} intensity={1.1} color="#e2e8f0" />
        {/* Signature deep-red rim light around the sculpture & cuffs */}
        <spotLight
          position={[-4, -2, -2]}
          angle={0.7}
          penumbra={0.8}
          intensity={3.5}
          color="#ff2a2a"
        />
        <pointLight position={[2, -3, 3]} intensity={1.2} color="#a81010" />

        <Suspense fallback={null}>
          <Environment preset="studio" environmentIntensity={0.65} />
          <AbstractSculpture introReady={introReady} reducedMotion={reducedMotion} />
          <Handcuffs
            introReady={introReady}
            reducedMotion={reducedMotion}
            oAnchorOffset={oAnchorOffset}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
