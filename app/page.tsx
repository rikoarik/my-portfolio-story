'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/components/Loader';

const HorizontalScroll = dynamic(() => import('@/components/HorizontalScroll'), { ssr: false });
const HeroIsland = dynamic(() => import('@/components/islands/HeroIsland'));
const SkillsIsland = dynamic(() => import('@/components/islands/SkillsIsland'));
const ProjectsIsland = dynamic(() => import('@/components/islands/ProjectsIsland'));
const TimelineIsland = dynamic(() => import('@/components/islands/TimelineIsland'));
const TestimonialsIsland = dynamic(() => import('@/components/islands/TestimonialsIsland'));
const ContactIsland = dynamic(() => import('@/components/islands/ContactIsland'));
const SecretIsland = dynamic(() => import('@/components/islands/SecretIsland'));

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative">
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      
      {!isLoading && (
        <HorizontalScroll>
          <HeroIsland />
          <SkillsIsland />
          <ProjectsIsland />
          <TimelineIsland />
          <TestimonialsIsland />
          <ContactIsland />
          <SecretIsland />
        </HorizontalScroll>
      )}
    </main>
  );
}
