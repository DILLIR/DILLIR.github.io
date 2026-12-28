import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Navigation from './components/Navigation';
import { topics } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Experience from './pages/Experience';
import NotFound from './pages/NotFound';
import Project from './pages/Project';
import Work from './pages/Work';
import type { Topic } from './data/portfolio';

const PAGE_TITLES: Record<string, string> = {
  '': 'About',
  '/work': 'Work',
  '/experience': 'Experience',
  '/contacts': 'Contacts',
};

function renderPage(path: string, topic: Topic | undefined) {
  if (topic) return <Project topic={topic} />;

  switch (path) {
    case '':
      return <About />;
    case '/work':
      return <Work />;
    case '/experience':
      return <Experience />;
    case '/contacts':
      return <Contacts />;
    default:
      return <NotFound />;
  }
}

export default function App() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '');
  const projectSlug = /^\/work\/([^/]+)$/.exec(path)?.[1];
  const topic = topics.find((item) => item.slug === projectSlug);
  const title = topic?.title ?? PAGE_TITLES[path] ?? 'Page not found';
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    document.title = `${title} — Yurii Soma`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path, title]);

  return (
    <div className={`app portfolio${path === '' ? ' is-home' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation page={path} theme={theme} onTheme={toggleTheme} />
      <main id="main" tabIndex={-1} className={`main-content${topic ? ' is-project' : ''}`}>
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            className="page-content"
            key={path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16, ease: 'easeOut' }}
          >
            {renderPage(path, topic)}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
