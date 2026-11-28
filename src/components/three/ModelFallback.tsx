import React, { Component, ReactNode, Suspense } from 'react';
import { useTexture } from '@react-three/drei';

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

/**
 * ErrorBoundary wrapping GLB model loaders so any missing/corrupt .glb
 * seamlessly falls back to a textured PNG plane with identical animations.
 */
export class ModelErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface FallbackPlaneProps {
  textureUrl: string;
  width?: number;
  height?: number;
  position?: [number, number, number];
}

export const FallbackPlane: React.FC<FallbackPlaneProps> = ({
  textureUrl,
  width = 2.2,
  height = 3.2,
  position = [0, 0, 0],
}) => {
  const texture = useTexture(textureUrl);
  return (
    <mesh position={position} castShadow receiveShadow>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial
        map={texture}
        transparent
        alphaTest={0.05}
        roughness={0.35}
        metalness={0.25}
      />
    </mesh>
  );
};

export const ModelSuspenseWrapper: React.FC<{
  fallback: ReactNode;
  children: ReactNode;
}> = ({ fallback, children }) => (
  <ModelErrorBoundary fallback={fallback}>
    <Suspense fallback={null}>{children}</Suspense>
  </ModelErrorBoundary>
);
