'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/components/Loader';

const HorizontalScroll = dynamic(() => import('@/components/HorizontalScroll'), { ssr: false });
const HeroIsland = dynamic(() => import('@/components/islands/HeroIsland'));
const LearningIsland = dynamic(() => import('@/components/islands/LearningIsland'));
const FreelanceIsland = dynamic(() => import('@/components/islands/FreelanceIsland'));
const ProductionIsland = dynamic(() => import('@/components/islands/ProductionIsland'));
const ProjectsIsland = dynamic(() => import('@/components/islands/ProjectsIsland'));
const ScalingIsland = dynamic(() => import('@/components/islands/ScalingIsland'));
const ArchitectureIsland = dynamic(() => import('@/components/islands/ArchitectureIsland'));
const ReliabilityIsland = dynamic(() => import('@/components/islands/ReliabilityIsland'));
const WorkingStyleIsland = dynamic(() => import('@/components/islands/WorkingStyleIsland'));
const FutureIsland = dynamic(() => import('@/components/islands/FutureIsland'));

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative">
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <HorizontalScroll>
          <HeroIsland />
          <LearningIsland />
          <FreelanceIsland />
          <ProductionIsland />
          <ProjectsIsland />
          <ScalingIsland />
          <ArchitectureIsland />
          <ReliabilityIsland />
          <WorkingStyleIsland />
          <FutureIsland />
        </HorizontalScroll>
      )}
    </main>
  );
}
