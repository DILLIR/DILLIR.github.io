import { useState } from 'react';
import { flushSync } from 'react-dom';
import type { MouseEvent } from 'react';

type ViewTransition = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => ViewTransition };

export function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = theme === 'light' ? 'dark' : 'light';
    const update = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#000000' : '#ffffff');
      try { localStorage.setItem('portfolio-theme', next); } catch { /* Storage can be disabled. */ }
      flushSync(() => setTheme(next));
    };
    const doc = document as TransitionDocument;
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = doc.startViewTransition(update);
    try {
      await transition.ready;
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(.45,0,.17,1)', pseudoElement: '::view-transition-new(root)' },
      );
    } catch { /* The new theme is still applied if the browser skips its transition. */ }
  }

  return { theme, toggleTheme };
}
