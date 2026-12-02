import React, { useState, useEffect, Suspense } from 'react';
import { defaultAvatarConfig, AvatarConfig } from '../../data/avatar';
import { AvatarCanvas } from '../avatar/AvatarCanvas';
import { AvatarControls } from '../avatar/AvatarControls';

interface HeroObjectProps {
  config?: AvatarConfig;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const HeroObject: React.FC<HeroObjectProps> = ({ config }) => {
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>(config || defaultAvatarConfig);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  const staticFallback = (
    <img
      src={`${import.meta.env.BASE_URL}portrait.png`}
      alt="Satvik Ganda - AI Engineer & Systems Builder"
      className="w-full h-full object-contain object-bottom pointer-events-none select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
      loading="eager"
    />
  );

  if (!webglReady) {
    return staticFallback;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-visible">
      <CanvasErrorBoundary fallback={staticFallback}>
        <Suspense fallback={staticFallback}>
          <AvatarCanvas config={avatarConfig} className="w-full h-full" />
        </Suspense>
      </CanvasErrorBoundary>

      {import.meta.env.DEV && (
        <AvatarControls config={avatarConfig} onChange={setAvatarConfig} />
      )}
    </div>
  );
};
