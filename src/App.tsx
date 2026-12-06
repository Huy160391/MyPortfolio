import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Toaster } from './components/ui/sonner';
import { Navigation, type PortfolioPage } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { MyLife } from './components/MyLife';
import { ScrollTypewriter } from './components/ScrollTypewriter';

const SplashCursor = lazy(() => import('./components/SplashCursor'));

export default function App() {
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [cursorTheme, setCursorTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );
  const [activePage, setActivePage] = useState<PortfolioPage>(() => {
    const query = new URLSearchParams(window.location.search);
    return query.has('code') || query.has('error') ? 'life' : 'work';
  });

  useEffect(() => {
    const root = document.documentElement;
    const updateCursorTheme = () => {
      setCursorTheme(root.classList.contains('dark') ? 'dark' : 'light');
    };
    const observer = new MutationObserver(updateCursorTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    updateCursorTheme();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    const updatePointerSupport = () => setHasFinePointer(pointerQuery.matches);
    updatePointerSupport();
    pointerQuery.addEventListener('change', updatePointerSupport);
    return () => pointerQuery.removeEventListener('change', updatePointerSupport);
  }, []);

  const changePage = (page: PortfolioPage) => {
    if (page === activePage) return;
    window.scrollTo(0, 0);
    setActivePage(page);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation
        activePage={activePage}
        onPageChange={changePage}
      />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {activePage === 'work' ? (
              <>
                <div id="home">
                  <Hero />
                </div>
                <About />
                <Skills />
                <Projects />
              </>
            ) : (
              <MyLife />
            )}
            <Footer onPageChange={changePage} />
          </motion.div>
        </AnimatePresence>
        <ScrollTypewriter />
      </main>

      <Toaster position="top-right" richColors />
      {hasFinePointer && (
        <Suspense fallback={null}>
          <SplashCursor
            rainbow
            size={0.5}
            force={0.35}
            swirl={2}
            trail={0.25}
            clickSplash
            intensity={0.35}
            quality="low"
            intro={false}
            theme={cursorTheme}
            zIndex={40}
          />
        </Suspense>
      )}
    </div>
  );
}
