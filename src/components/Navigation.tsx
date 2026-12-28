import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import type { MouseEvent } from 'react';
import ThemeButton from './ThemeButton';
import type { Theme } from '../lib/theme';
import { navigation } from '../data/portfolio';

type NavigationProps = {
  page: string;
  theme: Theme;
  onTheme: (event: MouseEvent<HTMLButtonElement>) => void;
};

export default function Navigation({ page, theme, onTheme }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (event.key !== 'Tab') return;
      const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
      const first = links[0];
      const last = links.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        menuButton.current?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menuButton.current?.focus();
      } else if (document.activeElement === menuButton.current) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [page]);

  const links = navigation.map((item) => {
    const active = item.path === '' ? page === '' : page.startsWith(item.path);
    return (
      <Link
        key={item.label}
        to={item.path || '/'}
        className={`nav-link${active ? ' active' : ''}`}
        aria-current={active ? 'page' : undefined}
      >
        {item.label}
        {active && (
          <motion.span
            className="nav-underline"
            layoutId="active-page"
            transition={{ duration: 0.18, ease: 'easeOut' }}
          />
        )}
      </Link>
    );
  });

  return (
    <>
      <header className="mobile-header">
        <Link to="/" className="mobile-name" aria-label="Yurii Soma, home">
          Yurii Soma
        </Link>
        <div className="mobile-controls">
          <ThemeButton theme={theme} onToggle={onTheme} />
          <button
            ref={menuButton}
            className={`menu-toggle${open ? ' is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <nav aria-label="Mobile navigation">{links}</nav>
          </motion.div>
        )}
      </AnimatePresence>
      <header className="desktop-navigation">
        <nav aria-label="Main navigation">{links}</nav>
        <ThemeButton theme={theme} onToggle={onTheme} />
      </header>
    </>
  );
}
