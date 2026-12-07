import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Search, Sparkles, X } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { UI_STRINGS } from '../data/uiStrings';
import { SECTORS_DATA } from '../data/sectorsData';
import { buildGlobalSearchIndex, searchGlobalSite } from '../utils/globalSearch';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  lang,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const allEntries = useMemo(() => buildGlobalSearchIndex(), []);

  const results = useMemo(
    () => searchGlobalSite(allEntries, query, lang),
    [allEntries, query, lang]
  );

  useEffect(() => {
    if (!isOpen) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => {
        if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
          lastFocusedRef.current.focus();
        }
      }, 20);
    };
  }, [isOpen, onClose]);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const hasQuery = query.trim().length > 0;

  const handleSelect = (route: PageRoute) => {
    onClose();
    onNavigate(route);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-6 sm:pt-14"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'البحث الشامل في الوعي الذكي' : 'Global Search'}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#061F4D]/60 dark:bg-black/75 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Search Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative z-10 w-full max-w-3xl rounded-3xl bg-white dark:bg-[#08152B] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
          >
            {/* Large Search Input Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#F4FAFF] to-[#E3F2FD]/70 dark:from-[#0B1C36] dark:to-[#0D2140] border-b-2 border-[#B3E5FC] dark:border-[#1E3A63] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0288D1] to-[#0D47A1] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Search className="w-5 h-5" />
              </div>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث في الوعي الذكي...' : 'Search Smart Awareness...'}
                className="flex-1 min-w-0 bg-white dark:bg-[#08152B] border-2 border-[#B3E5FC] dark:border-[#1E3A63] focus:border-[#0288D1] dark:focus:border-[#38BDF8] rounded-2xl px-4 py-3 text-base sm:text-lg font-medium text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#0D47A1]/50 dark:placeholder:text-[#7DD3FC]/55 focus:outline-none transition-colors"
              />

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={onClose}
                aria-label={UI_STRINGS.common.close[lang]}
                title={UI_STRINGS.common.close[lang]}
                className="w-10 h-10 rounded-xl bg-white dark:bg-[#102544] hover:bg-[#0D47A1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white border border-[#B3E5FC] dark:border-[#1E3A63] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Results / Quick Access Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4">
              {!hasQuery ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0288D1] dark:text-[#7DD3FC]">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? 'اكتب أي كلمة للبحث الفوري في القطاعات، المقالات، الدروس، القاموس، الوثائق، والأسئلة'
                        : 'Type any keyword to instantly search sectors, articles, lessons, glossary, docs, and FAQs'}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-2.5">
                      {lang === 'ar' ? 'وصول سريع إلى القطاعات والأقسام' : 'Quick Access to Sectors & Sections'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SECTORS_DATA.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => handleSelect({ page: 'sector', sectorId: sec.id })}
                          className="px-3.5 py-2 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] hover:bg-[#E3F2FD] dark:hover:bg-[#16345E] border border-[#B3E5FC] dark:border-[#1E3A63] text-xs sm:text-sm font-bold text-[#0D47A1] dark:text-[#E3F2FD] transition-all hover:scale-[1.03] cursor-pointer"
                        >
                          {sec.name[lang]}
                        </button>
                      ))}
                      {[
                        { label: UI_STRINGS.nav.smartScale[lang], r: { page: 'smart-scale' } as PageRoute },
                        { label: UI_STRINGS.nav.journey[lang], r: { page: 'journey', lessonIndex: 0 } as PageRoute },
                        { label: UI_STRINGS.nav.reports[lang], r: { page: 'reports' } as PageRoute },
                        { label: UI_STRINGS.nav.library[lang], r: { page: 'library' } as PageRoute },
                        { label: UI_STRINGS.nav.quiz[lang], r: { page: 'quiz' } as PageRoute },
                        { label: UI_STRINGS.nav.chatbot[lang], r: { page: 'chatbot' } as PageRoute },
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelect(item.r)}
                          className="px-3.5 py-2 rounded-xl bg-[#E3F2FD]/70 dark:bg-[#0D1E38] hover:bg-[#B3E5FC]/70 dark:hover:bg-[#16345E] border border-[#B3E5FC] dark:border-[#1E3A63] text-xs sm:text-sm font-bold text-[#0288D1] dark:text-[#7DD3FC] transition-all hover:scale-[1.03] cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center rounded-2xl bg-[#F4FAFF] dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63]"
                >
                  <p className="text-base sm:text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                    {lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching results found'}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0288D1] dark:text-[#7DD3FC] px-1">
                    <span>
                      {lang === 'ar'
                        ? `النتائج المطابقة (${results.length})`
                        : `Matching Results (${results.length})`}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {results.map((item, idx) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.24) }}
                        onClick={() => handleSelect(item.route)}
                        className="w-full text-start p-4 rounded-2xl bg-[#F8FCFF] dark:bg-[#0D1E38] hover:bg-[#E3F2FD]/75 dark:hover:bg-[#132C52] border border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] transition-all flex items-start justify-between gap-3 cursor-pointer group"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <span className="inline-block text-[11px] font-bold text-[#0288D1] dark:text-[#38BDF8]">
                            {item.categoryLabel[lang]}
                          </span>
                          <h3 className="text-sm sm:text-base font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD] group-hover:text-[#0288D1] dark:group-hover:text-[#7DD3FC] transition-colors">
                            {item.title[lang]}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#222222]/85 dark:text-[#DCE7F5]/85 line-clamp-2 leading-relaxed">
                            {item.snippet[lang]}
                          </p>
                        </div>

                        <div className="w-8 h-8 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] group-hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#7DD3FC] group-hover:text-white flex items-center justify-center shrink-0 mt-1 transition-colors">
                          <ArrowIcon className="w-4 h-4" />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
