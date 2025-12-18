export interface ColorPalette {
  id: string;
  name: string;
  category: string;
  colors: {
    background: string;
    foreground: string;
    accent: string;
    accentSecondary: string;
    accentWarm: string;
    accentGreen: string;
  };
  preview: string[];
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'sage-green',
    name: 'Sage Green',
    category: 'green',
    colors: {
      background: '#285430',
      foreground: '#e5d9b6',
      accent: '#5f8d4e',
      accentSecondary: '#a4be7b',
      accentWarm: '#e5d9b6',
      accentGreen: '#285430',
    },
    preview: ['#e5d9b6', '#a4be7b', '#5f8d4e', '#285430'],
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    category: 'blue',
    colors: {
      background: '#0a2647',
      foreground: '#2c74b3',
      accent: '#205295',
      accentSecondary: '#144272',
      accentWarm: '#2c74b3',
      accentGreen: '#0a2647',
    },
    preview: ['#0a2647', '#144272', '#205295', '#2c74b3'],
  },
  {
    id: 'sunset-warm',
    name: 'Sunset Warm',
    category: 'warm',
    colors: {
      background: '#ff6b6b',
      foreground: '#ffd93d',
      accent: '#ffa500',
      accentSecondary: '#6bcf7f',
      accentWarm: '#ffd93d',
      accentGreen: '#ff6b6b',
    },
    preview: ['#ff6b6b', '#ffa500', '#ffd93d', '#6bcf7f'],
  },
  {
    id: 'purple-dream',
    name: 'Purple Dream',
    category: 'purple',
    colors: {
      background: '#2d1b69',
      foreground: '#b8a9d9',
      accent: '#8b7fb8',
      accentSecondary: '#5b4b8a',
      accentWarm: '#b8a9d9',
      accentGreen: '#2d1b69',
    },
    preview: ['#2d1b69', '#5b4b8a', '#8b7fb8', '#b8a9d9'],
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    category: 'dark',
    colors: {
      background: '#1a1a2e',
      foreground: '#533483',
      accent: '#0f3460',
      accentSecondary: '#16213e',
      accentWarm: '#533483',
      accentGreen: '#1a1a2e',
    },
    preview: ['#1a1a2e', '#16213e', '#0f3460', '#533483'],
  },
  {
    id: 'earth-tones',
    name: 'Earth Tones',
    category: 'brown',
    colors: {
      background: '#8b4513',
      foreground: '#deb887',
      accent: '#cd853f',
      accentSecondary: '#a0522d',
      accentWarm: '#deb887',
      accentGreen: '#8b4513',
    },
    preview: ['#8b4513', '#a0522d', '#cd853f', '#deb887'],
  },
  {
    id: 'mint-fresh',
    name: 'Mint Fresh',
    category: 'green',
    colors: {
      background: '#0d7377',
      foreground: '#a8e6cf',
      accent: '#5fd068',
      accentSecondary: '#14a085',
      accentWarm: '#a8e6cf',
      accentGreen: '#0d7377',
    },
    preview: ['#0d7377', '#14a085', '#5fd068', '#a8e6cf'],
  },
  {
    id: 'dark-mode-blue',
    name: 'Dark Mode Blue',
    category: 'blue',
    colors: {
      background: '#0f172a',
      foreground: '#475569',
      accent: '#334155',
      accentSecondary: '#1e293b',
      accentWarm: '#475569',
      accentGreen: '#0f172a',
    },
    preview: ['#0f172a', '#1e293b', '#334155', '#475569'],
  },
  {
    id: 'warm-sunset',
    name: 'Warm Sunset',
    category: 'warm',
    colors: {
      background: '#c44569',
      foreground: '#ff9a56',
      accent: '#ff6a88',
      accentSecondary: '#6c5ce7',
      accentWarm: '#ff9a56',
      accentGreen: '#c44569',
    },
    preview: ['#ff9a56', '#ff6a88', '#c44569', '#6c5ce7'],
  },
  {
    id: 'nature-green',
    name: 'Nature Green',
    category: 'green',
    colors: {
      background: '#18230f',
      foreground: '#1f7d53',
      accent: '#255f38',
      accentSecondary: '#27391c',
      accentWarm: '#1f7d53',
      accentGreen: '#18230f',
    },
    preview: ['#18230f', '#27391c', '#255f38', '#1f7d53'],
  },
];

export const getPaletteById = (id: string): ColorPalette | undefined => {
  return COLOR_PALETTES.find(p => p.id === id);
};

export const getDefaultPalette = (): ColorPalette => {
  return COLOR_PALETTES[0]; // Sage Green as default
};

