import { useLayoutEffect, useState } from 'react';

export type Theme = 'dark' | 'light';
const preferenceKey = 'auth-protocol-playground.theme';
function initialTheme(): Theme {
  try {
    return localStorage.getItem(preferenceKey) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}
export function useAppearance() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      // Appearance still changes when browser storage is unavailable.
    }
  }
  return { theme, toggleTheme };
}
