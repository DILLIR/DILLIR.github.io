import { useLayoutEffect } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Navigation from './components/Navigation';
import { useTheme } from './hooks/useTheme';
import { topics, location } from './data/portfolio';
import About from './pages/About';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contacts from './pages/Contacts';
import Project from './pages/Project';

export default function App() {
  const { pathname } = useLocation();
  const legacyPage = pathname.replace(/^\/variant-[ab](?=\/|$)/, '');
  const normalizedPage = legacyPage.replace(/\/$/, '');
  const page = normalizedPage === '/contact' ? '/contacts' : normalizedPage === '/about' ? '' : normalizedPage;
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const topic = page.startsWith('/work/') ? topics.find(topic => topic.slug === page.split('/')[2]) : undefined;
  const knownPage = ['', '/about', '/work', '/experience', '/contacts'].includes(page) || !!topic;
  const pageName = topic?.title ?? ({ '': 'About', '/about': 'About', '/work': 'Work', '/experience': 'Experience', '/contacts': 'Contacts' }[page] ?? 'Page not found');

  useLayoutEffect(() => {
    document.title = `${pageName} — Yurii Soma`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page, pageName]);

  if (legacyPage !== pathname || normalizedPage !== page) return <Navigate to={page || '/'} replace />;

  return <div className={`app portfolio${page === '' ? ' is-home' : ''}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation page={page} theme={theme} onTheme={toggleTheme} />
    <main id="main" tabIndex={-1} className={`main-content ${topic ? 'is-project' : ''}`}>
      <AnimatePresence mode="sync" initial={false}>
        <motion.div className="page-content" key={page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .16, ease: 'easeOut' }}>
          {topic ? <Project topic={topic} /> :
            page === '/work' ? <Work /> :
            page === '/experience' ? <Experience /> :
            page === '/contacts' ? <Contacts /> :
            knownPage ? <About /> :
            <section className="not-found"><h1>Page not found</h1><Link className="text-link" to="/">Back to About</Link></section>}
        </motion.div>
      </AnimatePresence>
    </main>
    <footer className="site-footer"><p className="footer-location">{location}</p></footer>
  </div>;
}
