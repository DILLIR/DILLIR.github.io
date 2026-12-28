import type { MouseEventHandler } from 'react';
import type { Theme } from '../lib/theme';

type ThemeButtonProps = {
  theme: Theme;
  onToggle: MouseEventHandler<HTMLButtonElement>;
};

export default function ThemeButton({ theme, onToggle }: ThemeButtonProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      aria-pressed={isDark}
      onClick={onToggle}
    >
      <img
        className="theme-sensitive"
        src="/assets/theme-toggle.svg"
        alt=""
        width="20"
        height="20"
      />
    </button>
  );
}
