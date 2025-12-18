'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, STORY } from '@/lib/constants';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import ConnectedCard from '../ui/ConnectedCard';
import ProjectCard from './ProjectCard';

type TabValue = 'all' | 'featured' | 'mobile' | 'web';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
  }
};

export default function ProjectsIsland() {
  const [activeTab, setActiveTab] = useState<TabValue>('all');

  const getFilteredProjects = () => {
    switch (activeTab) {
      case 'featured':
        return PROJECTS.filter((p) => p.id === 1);
      case 'mobile':
        return PROJECTS;
      case 'web':
        return [];
      default:
        return PROJECTS;
    }
  };

  const filteredProjects = getFilteredProjects();

  return (
    <section id="island-4" className="island relative overflow-hidden">
      <div className="absolute top-1/2 left-8 -translate-y-1/2 z-0 opacity-[0.03] pointer-events-none select-none">
        <span className="text-[10vw] font-bold text-white tracking-tight whitespace-nowrap">
          Project & Dampak
        </span>
      </div>
      <div className="relative z-10 max-w-[90vw] 2xl:max-w-screen-2xl w-full flex flex-col pt-12 pb-[calc(104px+10rem)] md:pt-16 md:pb-[calc(104px+12rem)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-100px' }}
          className="space-y-8 md:space-y-10"
        >
          {/* Header */}
          <ConnectedCard delay={0.1} isLast={false}>
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-white/90 text-3xl md:text-4xl font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                Showcase Projects
              </h2>
              <p className="text-white/55 leading-relaxed text-base sm:text-lg max-w-3xl">
                {STORY.projects.narrative}
              </p>
            </motion.div>
          </ConnectedCard>

          {/* Tabs & Projects */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
              <TabsList className="bg-white/[0.02] border border-white/10 p-1.5 backdrop-blur-sm">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-white/[0.08] data-[state=active]:text-white data-[state=active]:border-[var(--accent)]/40 text-white/60 text-sm px-4 py-2"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="featured"
                  className="data-[state=active]:bg-white/[0.08] data-[state=active]:text-white data-[state=active]:border-[var(--accent)]/40 text-white/60 text-sm px-4 py-2"
                >
                  Featured
                </TabsTrigger>
                <TabsTrigger
                  value="mobile"
                  className="data-[state=active]:bg-white/[0.08] data-[state=active]:text-white data-[state=active]:border-[var(--accent)]/40 text-white/60 text-sm px-4 py-2"
                >
                  Mobile
                </TabsTrigger>
                <TabsTrigger
                  value="web"
                  className="data-[state=active]:bg-white/[0.08] data-[state=active]:text-white data-[state=active]:border-[var(--accent)]/40 text-white/60 text-sm px-4 py-2"
                >
                  Web
                </TabsTrigger>
              </TabsList>

              {/* Projects Grid */}
              <TabsContent value={activeTab} className="mt-6">
                {filteredProjects.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {filteredProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.05,
                          ease: [0.4, 0, 0.2, 1] 
                        }}
                      >
                        <ProjectCard
                          title={project.title}
                          subtitle={project.subtitle}
                          description={project.description}
                          tech={project.tech}
                          isFeatured={project.id === 1}
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center">
                    <p className="text-white/40 text-sm">No projects in this category.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        </motion.div>
      </div>

      {/* Manual Connector for Grid Layout to bridge gap to next island */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-[30vh] -mb-[30vh] z-0"
        style={{
          background:
            'linear-gradient(to bottom, var(--accent), var(--accent), transparent)',
          opacity: 0.25,
        }}
      />
    </section>
  );
}
