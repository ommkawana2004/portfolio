import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { DataParticlesBackground } from './components/DataParticlesBackground';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';

// Lazy-load heavy Recharts bundle for optimal initial page load
const AnalyticsLabSection = lazy(() =>
  import('./components/AnalyticsLabSection').then((m) => ({
    default: m.AnalyticsLabSection,
  })),
);

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'analytics-lab',
  'journey',
  'services',
  'contact',
];

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  // Sync theme class on <html>
  useEffect(() => {
    const saved = localStorage.getItem('om-portfolio-theme');
    if (saved === 'light') {
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('om-portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('om-portfolio-theme', 'light');
    }
  }, [isDark]);

  // Listen to browser history popstate for 404 handling
  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track active section in viewport
  useEffect(() => {
    if (pathname !== '/') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname, isLoading]);

  const navigateTo = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isNotFound = pathname !== '/' && pathname !== '/index.html';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AnimatePresence>
          {isLoading && (
            <LoadingScreen onComplete={() => setIsLoading(false)} />
          )}
        </AnimatePresence>

        <CustomCursor />
        <DataParticlesBackground isDark={isDark} />

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          activeSection={activeSection}
        />

        <AnimatePresence mode="wait">
          {isNotFound ? (
            <NotFoundPage
              key="404"
              pathname={pathname}
              onReturnHome={() => navigateTo('/')}
            />
          ) : (
            <motion.main
              key="home"
              id="main-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative z-10"
            >
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <Suspense
                fallback={
                  <section
                    id="analytics-lab"
                    className="mx-auto max-w-7xl px-4 py-20 text-center font-mono text-xs text-cyan-400"
                  >
                    Loading Interactive Analytics Lab...
                  </section>
                }
              >
                <AnalyticsLabSection />
              </Suspense>
              <JourneySection />
              <ServicesSection />
              <ContactSection />
            </motion.main>
          )}
        </AnimatePresence>

        <Footer onNavigate404={() => navigateTo('/404')} />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}

export default App;
