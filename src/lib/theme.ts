export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)';

export function readThemePreference(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    // Private browsing or browser settings may disable storage.
    return null;
  }
}

export function saveThemePreference(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The chosen theme still applies for this visit when persistence is unavailable.
  }
}

export function applyTheme(theme: Theme): void {
  const isDark = theme === 'dark';

  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', isDark ? '#000000' : '#ffffff');
  document
    .querySelector('link[rel="icon"]')
    ?.setAttribute('href', isDark ? '/favicon-dark.svg' : '/favicon.svg');
}
