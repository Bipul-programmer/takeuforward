import { useState, useEffect, useCallback } from 'react';
import { themes, Theme } from '@/lib/themes';

export function useTheme() {
  const [activeTheme, setActiveTheme] = useState<Theme>(themes[0]);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const storedThemeId = localStorage.getItem('calendar_theme');
      if (storedThemeId) {
        const found = themes.find(t => t.id === storedThemeId);
        if (found) setActiveTheme(found);
      }
    } catch (e) {
      console.error('Error loading theme from localStorage:', e);
    }
  }, []);

  const changeTheme = useCallback((themeId: string) => {
    const found = themes.find(t => t.id === themeId);
    if (found) {
      setActiveTheme(found);
      localStorage.setItem('calendar_theme', themeId);
      
      // Update CSS variables on document root
      const root = document.documentElement;
      root.style.setProperty('--accent', found.colors.accent);
      root.style.setProperty('--selection', found.colors.selection);
      root.style.setProperty('--ring', found.colors.ring);
    }
  }, []);

  // Initialize CSS variables on mount
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', activeTheme.colors.accent);
    root.style.setProperty('--selection', activeTheme.colors.selection);
    root.style.setProperty('--ring', activeTheme.colors.ring);
  }, [activeTheme]);

  return {
    activeTheme,
    changeTheme,
    themes,
  };
}
