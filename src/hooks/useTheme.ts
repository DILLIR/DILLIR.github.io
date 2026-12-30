import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import {
  applyTheme,
  readThemePreference,
  saveThemePreference,
  SYSTEM_THEME_QUERY,
  THEME_STORAGE_KEY,
} from '../lib/theme';
import type { Theme } from '../lib/theme';
import { revealTheme } from '../lib/themeTransition';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );
  const preference = useRef<Theme | null>(null);

  useEffect(() => {
    preference.current = readThemePreference();
    const systemTheme = matchMedia(SYSTEM_THEME_QUERY);

    function syncTheme() {
      const next = preference.current ?? (systemTheme.matches ? 'dark' : 'light');
      applyTheme(next);
      setTheme(next);
    }

    function handleStorageChange(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      preference.current = readThemePreference();
      syncTheme();
    }

    syncTheme();
    systemTheme.addEventListener('change', syncTheme);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      systemTheme.removeEventListener('change', syncTheme);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = theme === 'light' ? 'dark' : 'light';

    return revealTheme(event.currentTarget, () => {
      preference.current = next;
      applyTheme(next);
      saveThemePreference(next);
      flushSync(() => setTheme(next));
    });
  }

  return { theme, toggleTheme };
}
