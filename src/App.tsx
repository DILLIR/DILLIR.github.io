import { useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Navigation from './components/Navigation';
import { useTheme } from './hooks/useTheme';
import { topics } from './data/portfolio';
import About from './pages/About';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import Project from './pages/Project';

export default function App() {
  const { pathname } = useLocation();
  const segment = pathname.split('/')[1];
  const variant = segment === 'variant-b' ? 'b' : 'a';
  const base = segment === 'variant-a' || segment === 'variant-b' ? `/variant-${variant}` : '';
  const page = pathname.slice(base.length).replace(/\/$/, '');
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const topic = page.startsWith('/work/') ? topics.find(topic => topic.slug === page.split('/')[2]) : undefined;
  const knownPage = ['', '/about', '/work', '/experience', '/contact'].includes(page) || !!topic;
  const pageName = topic?.title ?? ({ '': 'About', '/about': 'About', '/work': 'Work', '/experience': 'Experience', '/contact': 'Contact' }[page] ?? 'Page not found');

  useLayoutEffect(() => {
    document.title = `${pageName} — Yurii Soma`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page, variant, pageName]);

  return <div className={`app variant-${variant}`}>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="variant-switcher" aria-label="Design variant">
      <Link to={`/variant-a${page}`} className={variant === 'a' ? 'selected' : ''} aria-current={variant === 'a' ? 'true' : undefined} title="Variant A — Quiet Index">A</Link>
      <span>/</span>
      <Link to={`/variant-b${page}`} className={variant === 'b' ? 'selected' : ''} aria-current={variant === 'b' ? 'true' : undefined} title="Variant B — Soft Pixel">B</Link>
    </div>
    <Navigation variant={variant} base={base} page={page} theme={theme} onTheme={toggleTheme} />
    <main id="main" tabIndex={-1} className={`main-content ${topic ? 'is-project' : ''}`}>
      <AnimatePresence mode="sync" initial={false}>
        <motion.div className="page-content" key={`${variant}${page}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .16, ease: 'easeOut' }}>
          {topic ? <Project topic={topic} variant={variant} base={base} /> :
            page === '/work' ? <Work base={base} variant={variant} /> :
            page === '/experience' ? <Experience variant={variant} /> :
            page === '/contact' ? <Contact variant={variant} /> :
            knownPage ? <About variant={variant} /> :
            <section className="not-found"><h1>Page not found</h1><Link className="text-link" to={base || '/'}>Back to About</Link></section>}
        </motion.div>
      </AnimatePresence>
    </main>
  </div>;
}
