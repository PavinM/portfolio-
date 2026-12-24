import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'day' | 'dusk' | 'night';

const STORAGE_KEY = 'pavin-portfolio-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'day';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'day' || saved === 'dusk' || saved === 'night') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'day';
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        'content',
        theme === 'night' ? '#111317' : theme === 'dusk' ? '#eee4d5' : '#faf9f6'
      );
    }
  }, [theme]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  return { theme, setTheme };
}
