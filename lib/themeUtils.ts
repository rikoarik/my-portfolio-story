/**
 * Utility functions for working with CSS theme variables
 */

/**
 * Get CSS variable value with optional opacity
 */
export function getThemeColor(variable: string, opacity: number = 1): string {
  if (typeof window === 'undefined') return '';
  const root = getComputedStyle(document.documentElement);
  const color = root.getPropertyValue(variable).trim();
  
  if (!color) return '';
  
  // If it's already a hex color, convert to rgba
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  
  // If it's already rgba, extract and modify opacity
  if (color.startsWith('rgba')) {
    return color.replace(/[\d.]+\)$/g, `${opacity})`);
  }
  
  return color;
}

/**
 * Create style object for theme color with opacity
 */
export function themeColorStyle(variable: string, opacity: number = 1): React.CSSProperties {
  return {
    [variable.includes('--') ? 'color' : 'backgroundColor']: `var(${variable})`,
    opacity: opacity,
  } as React.CSSProperties;
}


