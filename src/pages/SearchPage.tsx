import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Filter, RotateCcw, Search } from 'lucide-react';
import type { ContentCategory, DifficultyLevel, Lang, PageRoute, SectorId } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import { UI_STRINGS } from '../data/uiStrings';
import { buildSearchIndex } from '../utils/knowledgeBase';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface SearchPageProps {
  lang: Lang;
  initialQuery?: string;
  onNavigate: (route: PageRoute) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({
  lang,
  initialQuery = '',
  onNavigate,
}) => {
  const [topicQuery, setTopicQuery] = useState(initialQuery);
  const [keywordQuery, setKeywordQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<SectorId | 'all'>('all');
  const [selectedType, setSelectedType] = useState<ContentCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');

  useEffect(() => {
    setTopicQuery(initialQuery);
  }, [initialQuery]);

  const allEntries = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => {
    const tq = topicQuery.trim().toLowerCase();
    const kq = keywordQuery.trim().toLowerCase();

    return allEntries.filter((entry) => {
      if (selectedSector !== 'all' && entry.sectorId !== selectedSector) return false;
      if (selectedType !== 'all' && entry.type !== selectedType) return false;
      if (selectedDifficulty !== 'all' && entry.difficulty !== selectedDifficulty) return false;

      if (tq) {
        const textHay = `${entry.title[lang]} ${entry.snippet[lang]} ${entry.sectorName[lang]}`.toLowerCase();
        if (!textHay.includes(tq)) return false;
      }

      if (kq) {
        const kwHay = `${entry.keywords.join(' ')} ${entry.title[lang]} ${entry.snippet[lang]}`.toLowerCase();
        const terms = kq.split(/\s+/).filter(Boolean);
        if (!terms.every((term) => kwHay.includes(term))) return false;
      }

      return true;
    });
  }, [allEntries, selectedSector, selectedType, selectedDifficulty, topicQuery, keywordQuery, lang]);

  const resetFilters = () => {
    setTopicQuery('');
    setKeywordQuery('');
    setSelectedSector('all');
    setSelectedType('all');
    setSelectedDifficulty('all');
  };

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <motion.section
        data-a11y-section={UI_STRINGS.search.title[lang]}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={UI_STRINGS.search.title[lang]} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative z-10 p-7 sm:p-9 flex flex-col justify-center">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold">
              {UI_STRINGS.search.title[lang]}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#E3F2FD]">
              {UI_STRINGS.search.subtitle[lang]}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-white/15">
            <SiteAnimatedImage theme="search" alt={UI_STRINGS.search.title[lang]} />
          </div>
        </div>
      </motion.section>

      {/* Filters & Search Controls */}
      <motion.section
        data-a11y-section={lang === 'ar' ? 'خيارات البحث والتصفية' : 'Search and Filter Options'}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 sm:p-6 shadow-md space-y-5"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'خيارات البحث والتصفية' : 'Search and Filter Options'}
        />
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
            <Filter className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8]" />
            <span>{lang === 'ar' ? 'خيارات البحث والتصفية' : 'Search & Filter Options'}</span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16325B] text-[#0D47A1] dark:text-[#E3F2FD] text-xs font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
              {UI_STRINGS.search.questionTopicLabel[lang]}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب موضوعًا أو سؤالًا (مثل: المراجع الوهمية، حقن الأوامر)...'
                    : 'Search a topic or question (e.g., fabricated citations, prompt injection)...'
                }
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
              {UI_STRINGS.search.keywordLabel[lang]}
            </label>
            <input
              type="text"
              value={keywordQuery}
              onChange={(e) => setKeywordQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'كلمات مفتاحية (مثل: DOI، سامسونج، MFA، COPE)...'
                  : 'Keywords (e.g., DOI, Samsung, MFA, COPE)...'
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
              {UI_STRINGS.search.sectorFilter[lang]}
            </label>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value as SectorId | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm font-medium text-[#222222] dark:text-[#E6EEF8]"
            >
              <option value="all">{UI_STRINGS.search.all[lang]}</option>
              {SECTORS_DATA.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
              {UI_STRINGS.search.typeFilter[lang]}
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as ContentCategory | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm font-medium text-[#222222] dark:text-[#E6EEF8]"
            >
              <option value="all">{UI_STRINGS.search.all[lang]}</option>
              <option value="risk">{UI_STRINGS.common.riskLabel[lang]}</option>
              <option value="control">{UI_STRINGS.common.controlLabel[lang]}</option>
              <option value="example">{UI_STRINGS.common.exampleLabel[lang]}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
              {UI_STRINGS.search.difficultyFilter[lang]}
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as DifficultyLevel | 'all')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm font-medium text-[#222222] dark:text-[#E6EEF8]"
            >
              <option value="all">{UI_STRINGS.search.all[lang]}</option>
              <option value="beginner">{UI_STRINGS.common.beginner[lang]}</option>
              <option value="intermediate">{UI_STRINGS.common.intermediate[lang]}</option>
              <option value="advanced">{UI_STRINGS.common.advanced[lang]}</option>
            </select>
          </div>
        </div>
      </motion.section>

      <SectionVisualShowcase kind="search-radar" lang={lang} />

      <section
        data-a11y-section={lang === 'ar' ? 'نتائج البحث' : 'Search Results'}
        className="space-y-4"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'نتائج البحث' : 'Search Results'} />
        {/* Results Count */}
        <div className="flex items-center justify-between gap-4 px-1">
          <div className="text-sm sm:text-base font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
            {UI_STRINGS.search.resultsCount[lang]}:{' '}
            <span className="text-[#0288D1] dark:text-[#38BDF8] tabular-nums">{filtered.length}</span>
          </div>
        </div>

        {/* Results List */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#D64545]/40 p-10 text-center shadow-sm"
            >
              <p className="text-lg font-display font-extrabold text-[#D64545] dark:text-[#FCA5A5]">
                {UI_STRINGS.search.noResults[lang]}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              data-skip-group="true"
              data-a11y-section={lang === 'ar' ? 'نتائج البحث' : 'Search Results'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.35), ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-1">
                    {item.sectorName[lang]} ·{' '}
                    {item.type === 'risk'
                      ? UI_STRINGS.common.riskLabel[lang]
                      : item.type === 'control'
                        ? UI_STRINGS.common.controlLabel[lang]
                        : UI_STRINGS.common.exampleLabel[lang]}{' '}
                    ·{' '}
                    {item.difficulty === 'beginner'
                      ? UI_STRINGS.common.beginner[lang]
                      : item.difficulty === 'intermediate'
                        ? UI_STRINGS.common.intermediate[lang]
                        : UI_STRINGS.common.advanced[lang]}
                  </div>
                  <h2 className="text-base sm:text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                    {item.title[lang]}
                  </h2>
                  <p className="mt-2 text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed line-clamp-3">
                    {item.snippet[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <span>{UI_STRINGS.search.openPage[lang]}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </motion.article>
            ))}
          </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};
