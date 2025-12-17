'use client';

import SpaceBackground from '../decorations/SpaceBackground';

interface ParallaxBgProps {
  progress: number;
  isMobile?: boolean;
}

export default function ParallaxBg({ progress, isMobile }: ParallaxBgProps) {
  return <SpaceBackground scrollProgress={isMobile ? 0 : progress} />;
}
