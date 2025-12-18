'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ColorPalette, COLOR_PALETTES, getPaletteById, getDefaultPalette } from '@/lib/colorPalettes';

interface ThemeContextType {
  currentPalette: ColorPalette;
  palettes: ColorPalette[];
  setPalette: (id: string) => void;
  applyPalette: (palette: ColorPalette) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentPalette, setCurrentPalette] = useState<ColorPalette>(getDefaultPalette());
  const [mounted, setMounted] = useState(false);

  // Load saved theme from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedThemeId = localStorage.getItem('portfolio-theme');
    if (savedThemeId) {
      const savedPalette = getPaletteById(savedThemeId);
      if (savedPalette) {
        setCurrentPalette(savedPalette);
        applyPalette(savedPalette);
      } else {
        // Invalid saved theme, apply default
        applyPalette(getDefaultPalette());
      }
    } else {
      // No saved theme, apply default
      applyPalette(getDefaultPalette());
    }
  }, []);

  // Apply palette to CSS variables
  const applyPalette = (palette: ColorPalette) => {
    const root = document.documentElement;
    
    // Apply main colors
    root.style.setProperty('--background', palette.colors.background);
    root.style.setProperty('--foreground', palette.colors.foreground);
    root.style.setProperty('--accent', palette.colors.accent);
    root.style.setProperty('--accent-secondary', palette.colors.accentSecondary);
    root.style.setProperty('--accent-warm', palette.colors.accentWarm);
    root.style.setProperty('--accent-green', palette.colors.accentGreen);
    
    // Also update derived colors for backward compatibility
    root.style.setProperty('--color-deep-sea', palette.colors.background);
    root.style.setProperty('--color-sky-blue', palette.colors.accent);
    root.style.setProperty('--color-sun-yellow', palette.colors.accentSecondary);
    root.style.setProperty('--color-earth-brown', palette.colors.accentWarm);
    root.style.setProperty('--color-deep-green', palette.colors.accentGreen);
  };

  // Set palette and persist to localStorage
  const setPalette = (id: string) => {
    const palette = getPaletteById(id);
    if (palette) {
      setCurrentPalette(palette);
      applyPalette(palette);
      localStorage.setItem('portfolio-theme', id);
    }
  };

  // Apply palette when currentPalette changes (after mount)
  useEffect(() => {
    if (mounted) {
      applyPalette(currentPalette);
    }
  }, [currentPalette, mounted]);

  return (
    <ThemeContext.Provider
      value={{
        currentPalette,
        palettes: COLOR_PALETTES,
        setPalette,
        applyPalette,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

