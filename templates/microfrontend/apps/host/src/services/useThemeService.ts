import type { Theme, ThemeService } from '@repo/shell-context';
import { useCallback, useEffect, useState } from 'react';

/**
 * Host-provided theme service
 * Manages theme state and applies it to the document
 */
export function useThemeService(): ThemeService {
  const [theme, setTheme] = useState<Theme>({
    mode: 'light',
    primaryColor: '#0066cc',
    accentColor: '#ff6b6b',
  });

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme.mode);
    root.style.setProperty('--primary-color', theme.primaryColor);
    root.style.setProperty('--accent-color', theme.accentColor);
  }, [theme]);

  const setMode = useCallback((mode: 'light' | 'dark') => {
    setTheme((prev) => ({ ...prev, mode }));
  }, []);

  const toggleMode = useCallback(() => {
    setTheme((prev) => ({
      ...prev,
      mode: prev.mode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setPrimaryColor = useCallback((color: string) => {
    setTheme((prev) => ({ ...prev, primaryColor: color }));
  }, []);

  const setAccentColor = useCallback((color: string) => {
    setTheme((prev) => ({ ...prev, accentColor: color }));
  }, []);

  return {
    theme,
    setMode,
    toggleMode,
    setPrimaryColor,
    setAccentColor,
  };
}
