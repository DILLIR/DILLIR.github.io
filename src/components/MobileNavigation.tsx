import { useEffect, useRef, useState } from 'react';
import type { MouseEventHandler } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { Theme } from '../lib/theme';
import NavigationLinks from './NavigationLinks';
import PageLink from './PageLink';
import ThemeButton from './ThemeButton';

type MobileNavigationProps = {
  theme: Theme;
  onTheme: MouseEventHandler<HTMLButtonElement>;
};

export default function MobileNavigation({ theme, onTheme }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const desktop = matchMedia('(min-width: 761px)');
    const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const first = links[0];
    const last = links.at(-1);
    const menuButton = menuButtonRef.current;

    document.body.style.overflow = 'hidden';
    first?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const focused = document.activeElement;
      if ((event.shiftKey && focused === first) || (!event.shiftKey && focused === last)) {
        event.preventDefault();
        menuButton?.focus();
      } else if (focused === menuButton) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }

    function handleViewportChange() {
      if (desktop.matches) setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleViewportChange);
    };
  }, [open]);

  return (
    <>
      <header className="mobile-header">
        <PageLink to="/" className="mobile-name" aria-label="Yurii Soma, home">
          Yurii Soma
        </PageLink>
        <div className="mobile-controls">
          <ThemeButton theme={theme} onToggle={onTheme} />
          <button
            type="button"
            ref={menuButtonRef}
            className={`menu-toggle${open ? ' is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open ? (
          <m.div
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
            <nav aria-label="Mobile navigation">
              <NavigationLinks variant="mobile" onNavigate={() => setOpen(false)} />
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
