'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

const CHAPTERS = [
  'Awal Ketertarikan',
  'Fase Eksperimen',
  'Freelance',
  'Produksi Nyata',
  'Project & Dampak',
];

export default function Loader({ onComplete }: LoaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'chapters' | 'ready'>('intro');

  useEffect(() => {
    // Phase 1: Intro (0-1s)
    const introTimer = setTimeout(() => {
      setPhase('chapters');
    }, 1000);

    // Progress animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1.5;
      });
    }, 30);

    // Chapter cycling
    const chapterInterval = setInterval(() => {
      setCurrentChapter(prev => (prev + 1) % CHAPTERS.length);
    }, 400);

    // Phase 2: Ready (2.5s)
    const readyTimer = setTimeout(() => {
      setPhase('ready');
      clearInterval(chapterInterval);
    }, 2500);

    // Complete (3.2s)
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600);
    }, 3200);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(readyTimer);
      clearTimeout(completeTimer);
      clearInterval(interval);
      clearInterval(chapterInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
          className="fixed inset-0 z-[100] bg-[#070F36] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute inset-0">
            {/* Gradient orbs */}
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full"
              style={{
                top: '10%',
                left: '10%',
                background: 'radial-gradient(circle, rgba(141, 201, 244, 0.08) 0%, transparent 70%)',
                filter: 'blur(80px)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 30, 0],
                y: [0, -20, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full"
              style={{
                bottom: '10%',
                right: '10%',
                background: 'radial-gradient(circle, rgba(255, 245, 140, 0.05) 0%, transparent 70%)',
                filter: 'blur(60px)',
              }}
              animate={{
                scale: [1.2, 1, 1.2],
                x: [0, -20, 0],
                y: [0, 30, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            
            {/* Grid lines */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(rgba(141, 201, 244, 0.5) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(141, 201, 244, 0.5) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
              }} />
            </div>
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Chapter number */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="text-[#8DC9F4]/40 text-xs font-mono tracking-[0.3em]">
                {phase === 'ready' ? '010 CHAPTERS' : `00${currentChapter + 1}`}
              </span>
            </motion.div>

            {/* Brand name with split animation */}
            <div className="relative overflow-hidden mb-4">
              <motion.h1
                initial={{ y: 120 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
                className="text-6xl md:text-8xl text-white/95 tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Riko Arik
              </motion.h1>
            </div>

            {/* Role with typewriter effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-8"
            >
              <span className="text-[#fff58c]/70 text-sm md:text-base tracking-[0.2em] uppercase">
                Mobile Developer
              </span>
            </motion.div>

            {/* Chapter preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase === 'chapters' ? 1 : 0, y: phase === 'chapters' ? 0 : 20 }}
              transition={{ duration: 0.4 }}
              className="h-6 mb-8"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentChapter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-white/40 text-sm"
                >
                  {CHAPTERS[currentChapter]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="w-64 md:w-80"
            >
              <div className="h-[1px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #8DC9F4 0%, #fff58c 100%)',
                    width: `${progress}%`,
                  }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              
              {/* Progress indicators */}
              <div className="flex justify-between mt-3">
                <span className="text-white/20 text-[10px] font-mono">
                  {phase === 'ready' ? 'READY' : 'LOADING'}
                </span>
                <span className="text-white/30 text-[10px] font-mono">
                  {Math.round(progress)}%
                </span>
              </div>
            </motion.div>

            {/* Ready message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'ready' ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-[#8DC9F4]/60 text-xs tracking-[0.2em] uppercase"
              >
                Scroll to explore
              </motion.p>
            </motion.div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-8 left-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="w-8 h-8 border-l border-t border-white/10"
            />
          </div>
          <div className="absolute top-8 right-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="w-8 h-8 border-r border-t border-white/10"
            />
          </div>
          <div className="absolute bottom-8 left-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-8 h-8 border-l border-b border-white/10"
            />
          </div>
          <div className="absolute bottom-8 right-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="w-8 h-8 border-r border-b border-white/10"
            />
          </div>

          {/* Bottom info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 text-[10px] text-white/20"
          >
            <span>2025</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>PORTFOLIO</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>INDONESIA</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
