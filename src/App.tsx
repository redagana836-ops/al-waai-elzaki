import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import type { Lang, PageRoute, SectorId } from './types';
import { AnimatedBackground } from './components/AnimatedBackground';
import { SectorThemedBackground } from './components/SectorThemedBackground';
import { Layout } from './components/Layout';
import { FloatingChatbot } from './components/FloatingChatbot';
import { AccessibilityMenu } from './components/AccessibilityMenu';
import { HomePage } from './pages/HomePage';
import { SectorsOverviewPage } from './pages/SectorsOverviewPage';
import { SectorDetailPage } from './pages/SectorDetailPage';
import { SearchPage } from './pages/SearchPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { SmartScalePage } from './pages/SmartScalePage';
import { InternationalDocsPage } from './pages/InternationalDocsPage';
import { LibraryMediaPage } from './pages/LibraryMediaPage';
import { QuizPage } from './pages/QuizPage';
import { LearningJourneyPage } from './pages/LearningJourneyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SupportPage } from './pages/SupportPage';
import { AuthPage } from './pages/AuthPage';

const VALID_SECTORS: SectorId[] = [
  'education',
  'research',
  'media',
  'deepfake',
  'cybersecurity',
  'privacy',
];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };
  const [segment, sub] = raw.split('/');
  if (segment === 'sectors') return { page: 'sectors' };
  if (segment === 'sector' && VALID_SECTORS.includes(sub as SectorId)) {
    return { page: 'sector', sectorId: sub as SectorId };
  }
  if (segment === 'search') return { page: 'search' };
  if (segment === 'chatbot') return { page: 'chatbot' };
  if (segment === 'smart-scale') return { page: 'smart-scale' };
  if (segment === 'reports') return { page: 'reports' };
  if (segment === 'library') return { page: 'library' };
  if (segment === 'quiz') return { page: 'quiz' };
  if (segment === 'journey') {
    const idx = Number(sub);
    const validIdx = Number.isInteger(idx) && idx >= 0 && idx < 9 ? idx : 0;
    return { page: 'journey', lessonIndex: validIdx };
  }
  if (segment === 'about') return { page: 'about' };
  if (segment === 'contact') return { page: 'contact' };
  if (segment === 'support') return { page: 'support' };
  if (segment === 'auth') return { page: 'auth', mode: sub === 'signup' ? 'signup' : 'login' };
  return { page: 'home' };
}

function toHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'sectors':
      return '#/sectors';
    case 'sector':
      return `#/sector/${route.sectorId}`;
    case 'search':
      return '#/search';
    case 'chatbot':
      return '#/chatbot';
    case 'smart-scale':
      return '#/smart-scale';
    case 'reports':
      return '#/reports';
    case 'library':
      return '#/library';
    case 'quiz':
      return '#/quiz';
    case 'journey':
      return `#/journey/${route.lessonIndex ?? 0}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'support':
      return '#/support';
    case 'auth':
      return `#/auth/${route.mode ?? 'login'}`;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('waai_lang');
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('waai_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [, setAuthToken] = useState<string | null>(null);
  const [stopAnimations, setStopAnimations] = useState<boolean>(() => {
    try {
      return localStorage.getItem('waai_a11y_stop_anim') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('waai_a11y_stop_anim', String(stopAnimations));
    } catch {
      // Ignore storage errors
    }
  }, [stopAnimations]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('waai_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('waai_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    const targetHash = toHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (!('highlightId' in next && next.highlightId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => {
      const next: Lang = prev === 'ar' ? 'en' : 'ar';
      document.documentElement.lang = next;
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
      return next;
    });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAuthSuccess = (nextUser: { name: string; email: string }, token: string) => {
    setUser(nextUser);
    setAuthToken(token);
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken(null);
  };

  const pageTransitionKey =
    route.page === 'sector'
      ? `sector-${route.sectorId}`
      : route.page === 'journey'
        ? 'journey'
        : route.page === 'auth'
          ? `auth-${route.mode ?? 'login'}`
          : route.page;

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage lang={lang} onNavigate={navigate} />;
      case 'sectors':
        return <SectorsOverviewPage lang={lang} onNavigate={navigate} />;
      case 'sector':
        return (
          <SectorDetailPage
            lang={lang}
            sectorId={route.sectorId}
            highlightId={route.highlightId}
            onNavigate={navigate}
          />
        );
      case 'search':
        return (
          <SearchPage
            lang={lang}
            initialQuery={route.initialQuery}
            onNavigate={navigate}
          />
        );
      case 'chatbot':
        return <ChatbotPage lang={lang} onNavigate={navigate} />;
      case 'smart-scale':
        return <SmartScalePage lang={lang} />;
      case 'reports':
        return <InternationalDocsPage lang={lang} />;
      case 'library':
        return <LibraryMediaPage lang={lang} />;
      case 'quiz':
        return <QuizPage lang={lang} onNavigate={navigate} />;
      case 'journey':
        return (
          <LearningJourneyPage
            lang={lang}
            initialLessonIndex={route.lessonIndex}
          />
        );
      case 'about':
        return <AboutPage lang={lang} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage lang={lang} />;
      case 'support':
        return <SupportPage lang={lang} onNavigate={navigate} />;
      case 'auth':
        return (
          <AuthPage
            lang={lang}
            initialMode={route.mode}
            user={user}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion={stopAnimations ? 'always' : 'user'}>
      {/* Top Scroll Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: lang === 'ar' ? '100% 50%' : '0% 50%' }}
        className="fixed top-0 inset-x-0 h-[3px] z-50 bg-gradient-to-r from-[#0288D1] via-[#38BDF8] to-[#D9A441] pointer-events-none no-print"
      />

      {route.page === 'sector' ? (
        <SectorThemedBackground sectorId={route.sectorId} />
      ) : (
        <AnimatedBackground page={route.page} />
      )}
      <Layout
        lang={lang}
        onToggleLang={handleToggleLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        route={route}
        onNavigate={navigate}
        user={user}
        onLogout={handleLogout}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={pageTransitionKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </Layout>
      <FloatingChatbot
        lang={lang}
        onNavigate={navigate}
        hiddenOnChatbotPage={route.page === 'chatbot'}
      />
      <AccessibilityMenu
        lang={lang}
        theme={theme}
        onSetTheme={setTheme}
        stopAnimations={stopAnimations}
        onSetStopAnimations={setStopAnimations}
        routeKey={pageTransitionKey}
      />
    </MotionConfig>
  );
}
