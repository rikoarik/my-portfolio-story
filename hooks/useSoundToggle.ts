'use client';

import { useState, useCallback, useEffect } from 'react';

export function useSoundToggle() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sound');
    if (saved === 'on') {
      setIsSoundEnabled(true);
    }
  }, []);

  const toggle = useCallback(() => {
    setIsSoundEnabled(prev => {
      const newValue = !prev;
      localStorage.setItem('sound', newValue ? 'on' : 'off');
      return newValue;
    });
  }, []);

  const playClick = useCallback(() => {
    if (!isSoundEnabled) return;
    // Create a simple click sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.1;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch {
      // Audio not supported
    }
  }, [isSoundEnabled]);

  const playHover = useCallback(() => {
    if (!isSoundEnabled) return;
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 600;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.05;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
      oscillator.stop(audioContext.currentTime + 0.05);
    } catch {
      // Audio not supported
    }
  }, [isSoundEnabled]);

  return { isSoundEnabled, toggle, playClick, playHover };
}

