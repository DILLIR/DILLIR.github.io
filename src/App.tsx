import { Suspense, useLayoutEffect } from 'react';
import { Route, Routes, useLocation, useMatch } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import Navigation from './components/Navigation';
import PageErrorBoundary from './components/PageErrorBoundary';
import { Contacts, Experience, Project, Work } from './lib/pages';
import About from './pages/About';
import NotFound from './pages/NotFound';

const loadingPage = <p role="status">Loading…</p>;

export default function App() {
  const location = useLocation();
  const isHome = useMatch('/') !== null;
  const isProject = useMatch('/work/:slug') !== null;
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className={`app portfolio${isHome ? ' is-home' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1} className={`main-content${isProject ? ' is-project' : ''}`}>
        <AnimatePresence mode="sync" initial={false}>
          <m.div
            className="page-content"
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.16, ease: 'easeOut' }}
          >
            <PageErrorBoundary>
              <Suspense fallback={loadingPage}>
                <Routes location={location}>
                  <Route path="/" element={<About />} />
                  <Route path="/work" element={<Work />} />
                  <Route path="/work/:slug" element={<Project />} />
                  <Route path="/experience" element={<Experience />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </PageErrorBoundary>
          </m.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
