import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  Globe,
  Home,
  Info,
  Layers,
  Library,
  LogIn,
  LogOut,
  Mail,
  Menu,
  Moon,
  Scale,
  Search,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { UI_STRINGS } from '../data/uiStrings';
import { CONTACT_EMAILS, copyEmailAddress } from '../data/contactEmails';
import { SECTORS_DATA } from '../data/sectorsData';
import { Logo } from './Logo';
import { SkipSectionButton } from './SkipSectionButton';

interface LayoutProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  route,
  onNavigate,
  user,
  onLogout,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [activeSocialChannel, setActiveSocialChannel] = useState<string | null>(null);
  const [copiedFooterEmail, setCopiedFooterEmail] = useState<string | null>(null);
  const skipTopRef = useRef<HTMLButtonElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onCloseDrawer = () => setDrawerOpen(false);
    window.addEventListener('waai:close-drawer', onCloseDrawer);
    return () => window.removeEventListener('waai:close-drawer', onCloseDrawer);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        window.setTimeout(() => drawerTriggerRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleCopyFooterEmail = async (addr: string) => {
    const ok = await copyEmailAddress(addr);
    if (ok) {
      setCopiedFooterEmail(addr);
      window.setTimeout(() => {
        setCopiedFooterEmail((curr) => (curr === addr ? null : curr));
      }, 2500);
    }
  };

  const navigateAndClose = (r: PageRoute) => {
    onNavigate(r);
    setDrawerOpen(false);
    if (!(r.page === 'sector' && r.highlightId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: UI_STRINGS.brandName[lang],
          text: UI_STRINGS.brandSubtitle[lang],
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShareToast(true);
        setTimeout(() => setShareToast(false), 2500);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  const getBreadcrumbs = (): { label: string; route?: PageRoute }[] => {
    const crumbs: { label: string; route?: PageRoute }[] = [
      { label: UI_STRINGS.nav.home[lang], route: { page: 'home' } },
    ];
    switch (route.page) {
      case 'home':
        return [];
      case 'sectors':
        crumbs.push({ label: UI_STRINGS.nav.sectors[lang] });
        break;
      case 'sector': {
        crumbs.push({ label: UI_STRINGS.nav.sectors[lang], route: { page: 'sectors' } });
        const sec = SECTORS_DATA.find((s) => s.id === route.sectorId);
        crumbs.push({ label: sec ? sec.name[lang] : route.sectorId });
        break;
      }
      case 'search':
        crumbs.push({ label: UI_STRINGS.nav.search[lang] });
        break;
      case 'chatbot':
        crumbs.push({ label: UI_STRINGS.nav.chatbot[lang] });
        break;
      case 'smart-scale':
        crumbs.push({ label: UI_STRINGS.nav.smartScale[lang] });
        break;
      case 'library':
        crumbs.push({ label: UI_STRINGS.nav.library[lang] });
        break;
      case 'reports':
        crumbs.push({ label: UI_STRINGS.nav.reports[lang] });
        break;
      case 'quiz':
        crumbs.push({ label: UI_STRINGS.nav.quiz[lang] });
        break;
      case 'journey':
        crumbs.push({ label: UI_STRINGS.nav.journey[lang] });
        break;
      case 'about':
        crumbs.push({ label: UI_STRINGS.nav.about[lang] });
        break;
      case 'contact':
        crumbs.push({ label: UI_STRINGS.nav.contact[lang] });
        break;
      case 'support':
        crumbs.push({ label: UI_STRINGS.nav.support[lang] });
        break;
      case 'auth':
        crumbs.push({
          label: route.mode === 'signup' ? UI_STRINGS.nav.signup[lang] : UI_STRINGS.nav.login[lang],
        });
        break;
    }
    return crumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  const isNavActive = (pageName: string) =>
    route.page === pageName || (pageName === 'sectors' && route.page === 'sector');

  const themeToggleLabel =
    theme === 'dark'
      ? lang === 'ar'
        ? 'الوضع النهاري'
        : 'Light mode'
      : lang === 'ar'
        ? 'الوضع الليلي'
        : 'Dark mode';

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
      {/* Global Skip to Main Content Trigger (First Tab Stop) */}
      <button
        ref={skipTopRef}
        type="button"
        data-skip-to-main-trigger="true"
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent('waai:trigger-skip', { detail: { sourceEl: skipTopRef.current } })
          )
        }
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[70] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#0D47A1] focus:text-white focus:border-[3px] focus:border-[#38BDF8] focus:font-display focus:font-bold focus:text-sm focus:shadow-2xl cursor-pointer"
      >
        {lang === 'ar' ? 'تخطي المحتوى ALT + M' : 'Skip to content ALT + M'}
      </button>

      {/* Fixed/Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#08152B]/95 backdrop-blur-md border-b-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm transition-colors duration-200">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 lg:gap-4">
          {/* Zone 1: Site Map Trigger + Brand Wordmark (Right in AR/RTL, Left in EN/LTR) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <motion.button
              ref={drawerTriggerRef}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={UI_STRINGS.nav.allPages[lang]}
              aria-expanded={drawerOpen}
              title={UI_STRINGS.nav.allPages[lang]}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0D47A1] hover:bg-[#0288D1] dark:bg-[#0288D1] dark:hover:bg-[#0091EA] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden md:inline lg:hidden 2xl:inline">{UI_STRINGS.nav.allPages[lang]}</span>
            </motion.button>

            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'home' })}
              aria-label={
                lang === 'ar'
                  ? 'العودة إلى الصفحة الرئيسية - الوعي الذكي'
                  : 'Return to Home - Smart Awareness'
              }
              className="text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0288D1] rounded-lg shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Logo lang={lang} size="sm" />
            </button>
          </div>

          {/* Zone 2: Single-Line Primary Nav Links (Desktop) */}
          <nav className="hidden lg:flex flex-1 min-w-0 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="mx-auto flex items-center gap-2.5 xl:gap-3.5 2xl:gap-5 text-xs xl:text-[13px] font-bold px-1">
              {[
                { label: UI_STRINGS.nav.home[lang], r: { page: 'home' } as PageRoute, key: 'home' },
                { label: UI_STRINGS.nav.sectors[lang], r: { page: 'sectors' } as PageRoute, key: 'sectors' },
                { label: UI_STRINGS.nav.chatbot[lang], r: { page: 'chatbot' } as PageRoute, key: 'chatbot' },
                { label: UI_STRINGS.nav.smartScale[lang], r: { page: 'smart-scale' } as PageRoute, key: 'smart-scale' },
                { label: UI_STRINGS.nav.journey[lang], r: { page: 'journey', lessonIndex: 0 } as PageRoute, key: 'journey' },
                { label: UI_STRINGS.nav.library[lang], r: { page: 'library' } as PageRoute, key: 'library' },
                { label: UI_STRINGS.nav.reports[lang], r: { page: 'reports' } as PageRoute, key: 'reports' },
                { label: UI_STRINGS.nav.quiz[lang], r: { page: 'quiz' } as PageRoute, key: 'quiz' },
              ].map((item) => {
                const active = isNavActive(item.key);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => navigateAndClose(item.r)}
                    className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#0D47A1] dark:text-[#7DD3FC]'
                        : 'text-[#222222] dark:text-[#DCE7F5] hover:text-[#0288D1] dark:hover:text-[#7DD3FC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="header-nav-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#0288D1] to-[#0D47A1] dark:from-[#38BDF8] dark:to-[#7DD3FC]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Zone 3: Search Icon, Theme Switch, Language Switch, Auth Action, and Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => navigateAndClose({ page: 'search' })}
              aria-label={UI_STRINGS.nav.search[lang]}
              title={UI_STRINGS.nav.search[lang]}
              className={`inline-flex items-center justify-center p-2 rounded-lg transition-colors shrink-0 cursor-pointer ${
                isNavActive('search')
                  ? 'bg-[#0288D1] text-white shadow-sm'
                  : 'bg-[#E3F2FD] hover:bg-[#B3E5FC] dark:bg-[#102544] dark:hover:bg-[#1A355E] text-[#0D47A1] dark:text-[#7DD3FC]'
              }`}
            >
              <Search className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onToggleTheme}
              aria-label={themeToggleLabel}
              title={themeToggleLabel}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#E3F2FD] hover:bg-[#B3E5FC] dark:bg-[#102544] dark:hover:bg-[#1A355E] text-[#0D47A1] dark:text-[#FFE082] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden 2xl:inline">{themeToggleLabel}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-[#E3F2FD] hover:bg-[#B3E5FC] dark:bg-[#102544] dark:hover:bg-[#1A355E] text-[#0D47A1] dark:text-[#E3F2FD] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </motion.button>

            {user ? (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onLogout}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#D64545] hover:text-white text-[#0D47A1] dark:text-[#E3F2FD] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="max-w-[90px] truncate">{user.name}</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => navigateAndClose({ page: 'auth', mode: 'login' })}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white text-xs font-bold shadow-sm transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{UI_STRINGS.nav.login[lang]}</span>
              </motion.button>
            )}
          </div>
        </div>
      </header>

      {/* Collapsible Sidebar Drawer (Desktop & Mobile Hamburger) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#061F4D]/60 dark:bg-black/70 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
        )}
        {drawerOpen && (
          <motion.aside
            key={`drawer-panel-${lang}`}
            role="dialog"
            aria-modal="true"
            aria-label={UI_STRINGS.nav.allPages[lang]}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            style={lang === 'ar' ? { right: 0, left: 'auto' } : { left: 0, right: 'auto' }}
            className={`fixed top-0 bottom-0 z-50 w-80 max-w-[85vw] h-full bg-white dark:bg-[#0A182E] shadow-2xl border-[#B3E5FC] dark:border-[#1E3A63] overflow-y-auto flex flex-col ${
              lang === 'ar' ? 'right-0 border-l-2 text-right' : 'left-0 border-r-2 text-left'
            }`}
          >
            <div className="p-4 bg-gradient-to-r from-[#0D47A1] to-[#0288D1] text-white flex items-center justify-between">
              <Logo lang={lang} darkText={false} size="sm" />
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  window.setTimeout(() => drawerTriggerRef.current?.focus(), 20);
                }}
                aria-label={UI_STRINGS.common.close[lang]}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

              <div className="p-4 space-y-5 flex-1 text-sm">
                {/* Quick Theme Toggle inside Drawer */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] text-[#0D47A1] dark:text-[#E3F2FD] font-bold transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-[#FFE082]" />
                    ) : (
                      <Moon className="w-4 h-4 text-[#0288D1]" />
                    )}
                    <span>{themeToggleLabel}</span>
                  </span>
                  <span className="text-xs text-[#0288D1] dark:text-[#7DD3FC]">
                    {theme === 'dark' ? (lang === 'ar' ? 'داكن' : 'Dark') : lang === 'ar' ? 'فاتح' : 'Light'}
                  </span>
                </button>

                <div>
                  <p className="text-xs font-bold text-[#0288D1] dark:text-[#7DD3FC] mb-2">
                    {lang === 'ar' ? 'الصفحات الرئيسية' : 'Main Pages'}
                  </p>
                  <div className="space-y-1">
                    {[
                      { icon: Home, label: UI_STRINGS.nav.home[lang], r: { page: 'home' } as PageRoute },
                      { icon: Layers, label: UI_STRINGS.nav.sectors[lang], r: { page: 'sectors' } as PageRoute },
                      { icon: Search, label: UI_STRINGS.nav.search[lang], r: { page: 'search' } as PageRoute },
                      { icon: Bot, label: UI_STRINGS.nav.chatbot[lang], r: { page: 'chatbot' } as PageRoute },
                      { icon: Scale, label: UI_STRINGS.nav.smartScale[lang], r: { page: 'smart-scale' } as PageRoute },
                      { icon: Compass, label: UI_STRINGS.nav.journey[lang], r: { page: 'journey', lessonIndex: 0 } as PageRoute },
                      { icon: Library, label: UI_STRINGS.nav.library[lang], r: { page: 'library' } as PageRoute },
                      { icon: FileText, label: UI_STRINGS.nav.reports[lang], r: { page: 'reports' } as PageRoute },
                      { icon: CheckCircle2, label: UI_STRINGS.nav.quiz[lang], r: { page: 'quiz' } as PageRoute },
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => navigateAndClose(item.r)}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[#222222] dark:text-[#E6EEF8] hover:bg-[#E3F2FD] dark:hover:bg-[#132C52] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] font-medium transition-colors cursor-pointer text-start"
                        >
                          <Icon className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
                  <p className="text-xs font-bold text-[#0288D1] dark:text-[#7DD3FC] mb-2">
                    {lang === 'ar' ? 'صفحات القطاعات الستة' : 'Individual Sector Pages'}
                  </p>
                  <div className="space-y-1">
                    {SECTORS_DATA.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => navigateAndClose({ page: 'sector', sectorId: sec.id })}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#222222] dark:text-[#E6EEF8] hover:bg-[#E3F2FD] dark:hover:bg-[#132C52] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] font-medium transition-colors cursor-pointer text-start"
                      >
                        <BookOpen className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                        <span>{sec.name[lang]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
                  <p className="text-xs font-bold text-[#0288D1] dark:text-[#7DD3FC] mb-2">
                    {lang === 'ar' ? 'المشروع والحساب' : 'Project & Account'}
                  </p>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => navigateAndClose({ page: 'about' })}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#222222] dark:text-[#E6EEF8] hover:bg-[#E3F2FD] dark:hover:bg-[#132C52] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] font-medium transition-colors cursor-pointer text-start"
                    >
                      <Info className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                      <span>{UI_STRINGS.nav.about[lang]}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAndClose({ page: 'contact' })}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#222222] dark:text-[#E6EEF8] hover:bg-[#E3F2FD] dark:hover:bg-[#132C52] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] font-medium transition-colors cursor-pointer text-start"
                    >
                      <Mail className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                      <span>{UI_STRINGS.nav.contact[lang]}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateAndClose({ page: 'auth', mode: 'login' })}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#222222] dark:text-[#E6EEF8] hover:bg-[#E3F2FD] dark:hover:bg-[#132C52] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] font-medium transition-colors cursor-pointer text-start"
                    >
                      <LogIn className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                      <span>{UI_STRINGS.nav.login[lang]} / {UI_STRINGS.nav.signup[lang]}</span>
                    </button>
                  </div>
                </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Breadcrumbs + Share Bar */}
      {breadcrumbs.length > 0 && (
        <div className="relative z-10 bg-[#E3F2FD]/85 dark:bg-[#0B1B34]/90 border-b border-[#B3E5FC] dark:border-[#1E3A63] no-print transition-colors duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-medium text-[#0D47A1] dark:text-[#7DD3FC]">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-[#0288D1] dark:text-[#38BDF8]">/</span>}
                  {crumb.route ? (
                    <button
                      type="button"
                      onClick={() => navigateAndClose(crumb.route!)}
                      className="hover:underline text-[#0288D1] dark:text-[#38BDF8] font-bold cursor-pointer"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-[#0D47A1] dark:text-[#E3F2FD] font-bold">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white border border-[#B3E5FC] dark:border-[#1E3A63] text-xs font-bold transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{shareToast ? UI_STRINGS.common.shareCopied[lang] : UI_STRINGS.common.share[lang]}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 w-full focus:outline-none">{children}</main>

      {/* Footer */}
      <footer
        id="site-footer"
        data-a11y-section={lang === 'ar' ? 'تذييل الصفحة وروابط التواصل' : 'Page Footer and Contact Links'}
        aria-label={lang === 'ar' ? 'تذييل الصفحة وروابط التواصل' : 'Page Footer and Contact Links'}
        className="relative z-10 bg-gradient-to-br from-[#0D47A1] via-[#0B3C8A] to-[#062863] dark:from-[#040E20] dark:via-[#071630] dark:to-[#040B1A] text-white border-t-4 border-[#0288D1] dark:border-[#1E3A63] mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3">
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'تذييل الصفحة' : 'Page Footer'}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo lang={lang} showSubtitle darkText={false} size="md" />
            <p className="mt-4 text-sm text-[#E3F2FD] leading-relaxed">
              {UI_STRINGS.footer.about[lang]}
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-base text-[#B3E5FC] mb-3">
              {UI_STRINGS.footer.quickLinks[lang]}
            </h4>
            <ul className="space-y-2 text-sm text-[#E3F2FD]">
              {[
                { label: UI_STRINGS.nav.home[lang], r: { page: 'home' } as PageRoute },
                { label: UI_STRINGS.nav.sectors[lang], r: { page: 'sectors' } as PageRoute },
                { label: UI_STRINGS.nav.reports[lang], r: { page: 'reports' } as PageRoute },
                { label: UI_STRINGS.nav.library[lang], r: { page: 'library' } as PageRoute },
                { label: UI_STRINGS.nav.about[lang], r: { page: 'about' } as PageRoute },
                { label: UI_STRINGS.nav.contact[lang], r: { page: 'contact' } as PageRoute },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => navigateAndClose(link.r)}
                    className="hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-base text-[#B3E5FC] mb-3">
              {UI_STRINGS.footer.academicLinks[lang]}
            </h4>
            <ul className="space-y-2 text-sm text-[#E3F2FD]">
              {[
                { label: UI_STRINGS.nav.smartScale[lang], r: { page: 'smart-scale' } as PageRoute },
                { label: UI_STRINGS.nav.journey[lang], r: { page: 'journey', lessonIndex: 0 } as PageRoute },
                { label: UI_STRINGS.nav.quiz[lang], r: { page: 'quiz' } as PageRoute },
                { label: UI_STRINGS.nav.search[lang], r: { page: 'search' } as PageRoute },
                { label: UI_STRINGS.nav.chatbot[lang], r: { page: 'chatbot' } as PageRoute },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => navigateAndClose(link.r)}
                    className="hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-base text-[#B3E5FC] mb-3">
              {UI_STRINGS.footer.channelsTitle[lang]}
            </h4>
            <div className="space-y-2">
              {CONTACT_EMAILS.map((addr, idx) => {
                const isCopied = copiedFooterEmail === addr;
                return (
                  <motion.div
                    key={addr}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-[#0288D1] text-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_22px_-4px_rgba(2,136,209,0.45)]">
                      <a
                        href={`mailto:${addr}`}
                        dir="ltr"
                        className="inline-flex items-center gap-2 min-w-0 flex-1 text-xs font-semibold text-white"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="break-all">{addr}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyFooterEmail(addr)}
                        aria-label={lang === 'ar' ? `نسخ ${addr}` : `Copy ${addr}`}
                        className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-[#22A06B] text-white'
                            : 'bg-white/15 hover:bg-white/25 text-white'
                        }`}
                      >
                        {isCopied ? <Check className="w-3 h-3 shrink-0" /> : <Copy className="w-3 h-3 shrink-0" />}
                        <span>{isCopied ? (lang === 'ar' ? 'تم النسخ بنجاح' : 'Copied') : lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
              {copiedFooterEmail && (
                <p role="status" className="text-[11px] font-bold text-[#86EFAC] pt-0.5">
                  {lang === 'ar' ? `تم النسخ بنجاح: ${copiedFooterEmail}` : `Copied successfully: ${copiedFooterEmail}`}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 pb-24 sm:pb-6 px-4 flex flex-col items-center justify-center gap-3.5 text-center">
          <p className="text-sm font-medium text-white">
            {lang === 'ar' ? '© 2026 جميع الحقوق محفوظة' : '© 2026 All Rights Reserved'}
          </p>

          <div className="flex items-center justify-center gap-5" aria-label={lang === 'ar' ? 'منصات التواصل الاجتماعي' : 'Social Media'}>
            {/* Facebook */}
            <button
              type="button"
              onClick={() => setActiveSocialChannel((prev) => (prev === 'Facebook' ? null : 'Facebook'))}
              aria-expanded={activeSocialChannel === 'Facebook'}
              aria-label="Facebook"
              className="text-white hover:text-[#B3E5FC] transition-colors cursor-pointer p-1"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
              </svg>
            </button>

            {/* YouTube */}
            <button
              type="button"
              onClick={() => setActiveSocialChannel((prev) => (prev === 'YouTube' ? null : 'YouTube'))}
              aria-expanded={activeSocialChannel === 'YouTube'}
              aria-label="YouTube"
              className="text-white hover:text-[#B3E5FC] transition-colors cursor-pointer p-1"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
              </svg>
            </button>

            {/* LinkedIn */}
            <button
              type="button"
              onClick={() => setActiveSocialChannel((prev) => (prev === 'LinkedIn' ? null : 'LinkedIn'))}
              aria-expanded={activeSocialChannel === 'LinkedIn'}
              aria-label="LinkedIn"
              className="text-white hover:text-[#B3E5FC] transition-colors cursor-pointer p-1"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6v6.3h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9z" />
              </svg>
            </button>

            {/* X */}
            <button
              type="button"
              onClick={() => setActiveSocialChannel((prev) => (prev === 'X' ? null : 'X'))}
              aria-expanded={activeSocialChannel === 'X'}
              aria-label="X"
              className="text-white hover:text-[#B3E5FC] transition-colors cursor-pointer p-1"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1.8 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z" />
              </svg>
            </button>
          </div>

          {activeSocialChannel && (
            <div
              role="status"
              className="max-w-md mx-auto px-4 py-2.5 rounded-xl bg-white/10 border border-[#B3E5FC]/40 text-xs text-[#E3F2FD] flex flex-col sm:flex-row items-center gap-2"
            >
              <span>
                {activeSocialChannel}: {UI_STRINGS.footer.channelsNote[lang]}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveSocialChannel(null);
                  navigateAndClose({ page: 'contact' });
                }}
                className="px-2.5 py-1 rounded-lg bg-[#0288D1] hover:bg-[#0091EA] text-white font-bold whitespace-nowrap cursor-pointer"
              >
                {UI_STRINGS.nav.contact[lang]}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigateAndClose({ page: 'support' })}
            className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0288D1] to-[#0091EA] hover:from-[#0091EA] hover:to-[#0288D1] text-white font-display font-bold text-sm shadow-lg shadow-[#0288D1]/30 border border-[#7DD3FC]/40 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <Bot className="w-4 h-4 shrink-0" />
            <span>{lang === 'ar' ? 'الدعم الفني' : 'Technical Support'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
