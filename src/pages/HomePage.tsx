import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileSearch,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  MessageSquarePlus,
  Newspaper,
  Scale,
  ScanFace,
  Search,
  ShieldCheck,
  Video,
} from 'lucide-react';
import type { Lang, PageRoute, SectorId } from '../types';
import { UI_STRINGS } from '../data/uiStrings';
import { SECTORS_DATA } from '../data/sectorsData';
import {
  ETHICS_QUIZ_QUESTIONS,
  GLOSSARY_TERMS,
  HERO_IMAGE,
  HOME_FAQS,
  INTERNATIONAL_DOCS,
  INTRO_VIDEO,
  JOURNEY_QUIZ_QUESTIONS,
  PLATFORM_GUIDE_VIDEO,
} from '../data/otherData';
import { buildSearchIndex } from '../utils/knowledgeBase';
import { Logo } from '../components/Logo';
import { HomeHeroRobotsBackground } from '../components/HomeHeroRobotsBackground';
import { SiteInteractiveMap } from '../components/SiteInteractiveMap';
import { TimedExplainerPlayer } from '../components/VideoPlayerModal';
import { InteractiveWalkthroughPlayer } from '../components/InteractiveWalkthroughPlayer';
import { SectorAnimatedImage } from '../components/SectorAnimatedImage';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { AnimatedNumber, HomeStatsShowcase } from '../components/HomeStatsShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

interface FeedbackNote {
  id: string;
  author: string;
  role: string;
  message: string;
  createdAt: string;
}

const SECTOR_ICONS: Record<SectorId, React.ElementType> = {
  education: GraduationCap,
  research: FileSearch,
  media: Newspaper,
  deepfake: ScanFace,
  cybersecurity: ShieldCheck,
  privacy: Lock,
};

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const [quickQuery, setQuickQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQS[0].id);

  // Real feedback wall state
  const [feedbackItems, setFeedbackItems] = useState<FeedbackNote[]>([]);
  const [fbAuthor, setFbAuthor] = useState('');
  const [fbRole, setFbRole] = useState('');
  const [fbMessage, setFbMessage] = useState('');
  const [fbStatus, setFbStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [fbFieldErrors, setFbFieldErrors] = useState<{ author?: string; message?: string }>({});
  const [fbSubmitting, setFbSubmitting] = useState(false);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const quickResults = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter((item) => {
        const hay = `${item.title[lang]} ${item.snippet[lang]} ${item.sectorName[lang]} ${item.keywords.join(' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [quickQuery, searchIndex, lang]);

  // Derived statistics directly from actual site datasets
  const derivedStats = useMemo(() => {
    const totalRisks = SECTORS_DATA.reduce((sum, s) => sum + s.risks.length, 0);
    const totalControls = SECTORS_DATA.reduce((sum, s) => sum + s.controls.length, 0);
    const totalQuiz = ETHICS_QUIZ_QUESTIONS.length + JOURNEY_QUIZ_QUESTIONS.length;
    return [
      { value: SECTORS_DATA.length, label: lang === 'ar' ? 'قطاعات متخصصة' : 'Specialized Sectors', icon: Layers, accent: '#0288D1' },
      { value: totalRisks, label: lang === 'ar' ? 'خطرًا موثقًا ومحللًا' : 'Analyzed Risks', icon: AlertTriangle, accent: '#D64545' },
      { value: totalControls, label: lang === 'ar' ? 'ضابطًا عمليًا تطبيقيًا' : 'Practical Controls', icon: ShieldCheck, accent: '#22A06B' },
      { value: INTERNATIONAL_DOCS.length, label: lang === 'ar' ? 'وثائق دولية رسمية' : 'Global Policy Docs', icon: FileText, accent: '#0D47A1' },
      { value: GLOSSARY_TERMS.length, label: lang === 'ar' ? 'مصطلحًا علميًا بالقاموس' : 'Scientific Glossary Terms', icon: BookOpen, accent: '#D9A441' },
      { value: totalQuiz, label: lang === 'ar' ? 'موقفًا وسؤالًا تفاعليًا' : 'Interactive Quiz Items', icon: CheckCircle2, accent: '#0091EA' },
    ];
  }, [lang]);

  useEffect(() => {
    fetch('/api/feedback')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.items)) setFeedbackItems(d.items);
      })
      .catch(() => {});
  }, []);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFbStatus(null);
    const nextFieldErrors: { author?: string; message?: string } = {};
    if (fbAuthor.trim().length < 2) {
      nextFieldErrors.author =
        lang === 'ar'
          ? 'يرجى كتابة الاسم (حرفان على الأقل).'
          : 'Please enter your name (at least 2 characters).';
    }
    if (fbMessage.trim().length < 8) {
      nextFieldErrors.message =
        lang === 'ar'
          ? 'يرجى كتابة ملاحظة واضحة (8 أحرف على الأقل).'
          : 'Please write a clear note (at least 8 characters).';
    }
    if (Object.keys(nextFieldErrors).length > 0) {
      setFbFieldErrors(nextFieldErrors);
      return;
    }
    setFbFieldErrors({});
    setFbSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: fbAuthor.trim(),
          role: fbRole.trim() || (lang === 'ar' ? 'طالب / باحث' : 'Student / Researcher'),
          message: fbMessage.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data?.item) {
        setFeedbackItems((prev) => [data.item, ...prev]);
        setFbAuthor('');
        setFbRole('');
        setFbMessage('');
        setFbStatus({
          type: 'ok',
          text:
            lang === 'ar'
              ? 'تم الإرسال بنجاح — شكرًا لك! تمت إضافة ملاحظتك في جدار التفاعل للجلسة الحالية.'
              : 'Submitted successfully — Thank you! Your feedback has been added to the active session wall.',
        });
      } else {
        setFbStatus({
          type: 'err',
          text: lang === 'ar' ? 'تعذر حفظ الملاحظة، تحقق من المدخلات.' : 'Could not save note, check inputs.',
        });
      }
    } catch {
      setFbStatus({
        type: 'err',
        text: lang === 'ar' ? 'تعذر الاتصال بالخادم.' : 'Server connection unavailable.',
      });
    } finally {
      setFbSubmitting(false);
    }
  };

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-16 pb-10">
      {/* HERO SECTION */}
      <section
        data-a11y-section={lang === 'ar' ? 'المقدمة الرئيسية للمنصة' : 'Platform Hero Introduction'}
        className="relative overflow-hidden bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA] dark:from-[#071A3D] dark:via-[#0B2D64] dark:to-[#026AA7] text-white"
      >
        <HomeHeroRobotsBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <SkipSectionButton
              lang={lang}
              sectionName={lang === 'ar' ? 'المقدمة الرئيسية' : 'Hero Introduction'}
            />
            <Logo lang={lang} showSubtitle darkText={false} size="lg" />

            <motion.h1
              initial={{ opacity: 0, x: lang === 'ar' ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold leading-tight text-balance"
            >
              {UI_STRINGS.hero.headline[lang]}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#E3F2FD] leading-relaxed max-w-2xl"
            >
              {UI_STRINGS.hero.intro[lang]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate({ page: 'sectors' })}
                className="animate-btn-glow inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0D47A1] hover:bg-[#E3F2FD] font-display font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <Layers className="w-5 h-5 text-[#0288D1]" />
                <span>{UI_STRINGS.hero.ctaSectors[lang]}</span>
                <ArrowIcon className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onNavigate({ page: 'chatbot' })}
                className="animate-btn-glow inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D9A441] hover:bg-[#e5b353] text-[#061F4D] font-display font-extrabold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
              >
                <Bot className="w-5 h-5" />
                <span>{UI_STRINGS.hero.ctaChatbot[lang]}</span>
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl bg-[#082B66]">
              <img
                src={HERO_IMAGE}
                alt={
                  lang === 'ar'
                    ? 'شعار وهوية منصة الوعي الذكي للاستخدام المسؤول للذكاء الاصطناعي'
                    : 'Smart Awareness Platform visual showcasing responsible AI ethics and digital literacy'
                }
                referrerPolicy="no-referrer"
                className="w-full aspect-video lg:aspect-[4/3] object-cover animate-hero-breath transition-transform duration-700 group-hover:scale-105"
              />
              {/* Flowing Luminous Data Sheen */}
              <div
                aria-hidden="true"
                className="animate-hero-beam pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent"
              />
              {/* Subtle Neural Orbit Accent Overlay */}
              <svg
                aria-hidden="true"
                className="animate-robot-orbit pointer-events-none absolute -top-10 -end-10 w-36 h-36 opacity-35"
                viewBox="0 0 120 120"
                fill="none"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="#B3E5FC"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="60" cy="12" r="3" fill="#FFE082" />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061F4D]/35 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK SEARCH BAR ACROSS ALL SECTORS */}
      <section
        data-a11y-section={lang === 'ar' ? 'شريط البحث السريع' : 'Quick Sector Search'}
        className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 relative z-10"
      >
        <div className="bg-white dark:bg-[#0D1E38] rounded-2xl border-2 border-[#0288D1] dark:border-[#38BDF8]/50 shadow-xl p-4 sm:p-5 transition-colors">
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'شريط البحث السريع' : 'Quick Search'}
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onNavigate({ page: 'search', initialQuery: quickQuery });
                  }
                }}
                placeholder={UI_STRINGS.hero.quickSearchPlaceholder[lang]}
                aria-label={UI_STRINGS.nav.search[lang]}
                className="w-full ps-11 pe-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm sm:text-base text-[#222222] dark:text-[#E6EEF8] placeholder:text-slate-500 dark:placeholder:text-slate-400"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'search', initialQuery: quickQuery })}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'بحث متقدم' : 'Advanced Search'}
            </button>
          </div>

          {quickQuery.trim() && (
            <div className="mt-4 pt-3 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
              {quickResults.length === 0 ? (
                <p className="text-sm text-[#D64545] dark:text-[#F87171] font-semibold">
                  {UI_STRINGS.search.noResults[lang]}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {quickResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => onNavigate(res.route)}
                      className="p-3 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] hover:bg-[#E3F2FD] dark:hover:bg-[#16325B] border border-[#B3E5FC] dark:border-[#1E3A63] text-start transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-0.5">
                        {res.sectorName[lang]} ·{' '}
                        {res.type === 'risk'
                          ? UI_STRINGS.common.riskLabel[lang]
                          : res.type === 'control'
                            ? UI_STRINGS.common.controlLabel[lang]
                            : UI_STRINGS.common.exampleLabel[lang]}
                      </div>
                      <div className="text-sm font-bold text-[#0D47A1] dark:text-[#E3F2FD] line-clamp-1">
                        {res.title[lang]}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* DERIVED PLATFORM STATISTICS + LIVE COUNTING CHART */}
      <section
        data-a11y-section={UI_STRINGS.home.statsHeading[lang]}
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.statsHeading[lang]} />
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {UI_STRINGS.home.statsHeading[lang]}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {derivedStats.map((st, idx) => {
            const StatIcon = st.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, scale: 1.03 }}
                style={{ animationDelay: `${idx * 0.35}s` }}
                className="animate-card-float group rounded-2xl bg-white/95 dark:bg-[#0D1E38]/95 backdrop-blur-sm border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-4 text-center shadow-sm hover:border-[#0288D1] dark:hover:border-[#38BDF8] transition-colors flex flex-col items-center justify-between"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${st.accent}18`, color: st.accent }}
                >
                  <StatIcon className="w-5 h-5 animate-icon-pulse" />
                </div>
                <div className="text-3xl font-display font-extrabold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                  <AnimatedNumber value={st.value} durationMs={1150 + idx * 90} />
                </div>
                <div className="mt-1 text-xs sm:text-sm font-semibold text-[#222222] dark:text-[#DCE7F5]">
                  {st.label}
                </div>
                <div className="mt-3 w-full h-1.5 rounded-full bg-[#E3F2FD] dark:bg-[#08152B] overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: st.accent }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <HomeStatsShowcase lang={lang} onNavigate={onNavigate} />
      </section>

      {/* INTERACTIVE PLATFORM MIND MAP */}
      <SiteInteractiveMap lang={lang} onNavigate={onNavigate} />

      {/* SIX SECTORS CARDS */}
      <section
        data-a11y-section={UI_STRINGS.home.sectorsHeading[lang]}
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.sectorsHeading[lang]} />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
              {UI_STRINGS.home.sectorsHeading[lang]}
            </h2>
            <p className="mt-2 text-[#222222] dark:text-[#DCE7F5] max-w-2xl leading-relaxed">
              {UI_STRINGS.home.sectorsDesc[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'sectors' })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white font-bold text-sm transition-colors self-start cursor-pointer"
          >
            <span>{lang === 'ar' ? 'عرض جميع القطاعات' : 'View All Sectors'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'قائمة القطاعات الستة' : 'Six Sectors List'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SECTORS_DATA.map((sec, idx) => {
            const Icon = SECTOR_ICONS[sec.id];
            return (
              <motion.article
                key={sec.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                style={{ animationDelay: `${idx * 0.4}s` }}
                className="animate-card-float group rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#E3F2FD] dark:bg-[#08152B] overflow-hidden">
                  <SectorAnimatedImage
                    sectorId={sec.id}
                    src={sec.image}
                    alt={sec.name[lang]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D47A1]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 bg-white/95 dark:bg-[#0A182E]/95 text-[#0D47A1] dark:text-[#E3F2FD] px-3 py-1.5 rounded-xl shadow-md">
                    <Icon className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] animate-icon-pulse" />
                    <span className="font-display font-extrabold text-sm">{sec.name[lang]}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                      {sec.shortDesc[lang]}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                      {sec.risks.length} {UI_STRINGS.common.riskLabel[lang]} · {sec.controls.length}{' '}
                      {UI_STRINGS.common.controlLabel[lang]} · {sec.sources.length}{' '}
                      {lang === 'ar' ? 'مصادر موثقة' : 'Verified Sources'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'sector', sectorId: sec.id })}
                    className="animate-btn-glow w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm transition-opacity cursor-pointer"
                  >
                    <span>{UI_STRINGS.common.readMore[lang]}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* INTRODUCTORY VIDEO SECTION (NO AUTOPLAY, SUBTITLES, TRANSCRIPT) */}
      <motion.section
        data-a11y-section={UI_STRINGS.home.introVideoTitle[lang]}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto px-4 sm:px-6"
      >
        <div className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#1E3A63] shadow-xl p-5 sm:p-8">
          <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.introVideoTitle[lang]} />
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-1">
                <Video className="w-4 h-4" />
                <span>{lang === 'ar' ? 'فيديو تعريفي تفاعلي · 00:45' : 'Interactive Intro Video · 00:45'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                {UI_STRINGS.home.introVideoTitle[lang]}
              </h2>
              <p className="text-sm text-[#222222] dark:text-[#DCE7F5] mt-1">
                {UI_STRINGS.home.introVideoSubtitle[lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <TimedExplainerPlayer video={INTRO_VIDEO} lang={lang} autoPlayOnView />
            </div>

            <div className="lg:col-span-5">
              <div className="p-5 rounded-2xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63]">
                <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-base mb-3">
                  {lang === 'ar' ? 'أبرز محاور العرض' : 'Key Highlights'}
                </h4>
                <ul className="space-y-3 text-sm text-[#222222] dark:text-[#DCE7F5]">
                  {INTRO_VIDEO.summaryPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#0288D1] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* COMPREHENSIVE WEBSITE USAGE GUIDE VIDEO SECTION */}
      <motion.section
        data-a11y-section={lang === 'ar' ? 'شرح استخدام المنصة التفاعلي' : 'Interactive Platform Walkthrough'}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto px-4 sm:px-6"
      >
        <div className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#1E3A63] shadow-xl p-5 sm:p-8">
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'شرح استخدام المنصة' : 'Platform Guide'}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-1">
                <Video className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'فيديو شرح خطوات استخدام الموقع · 01:52'
                    : 'Full Platform Walkthrough Video · 01:52'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                {lang === 'ar'
                  ? 'كيف تستخدم منصة «الوعي الذكي» وتستفيد من كل أقسامها؟'
                  : 'How to Use & Benefit From Every Part of Smart Awareness'}
              </h2>
              <p className="text-sm text-[#222222] dark:text-[#DCE7F5] mt-1">
                {lang === 'ar'
                  ? 'شرح عملي مصوّر بالصوت الطبيعي يوضح جميع خطوات التصفح من الخريطة التفاعلية والقطاعات وحتى الميزان الذكي وتصدير PDF.'
                  : 'A complete interactive audio-visual walkthrough covering every step from the Interactive Map and Sectors to the Smart Scale and PDF export.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <InteractiveWalkthroughPlayer lang={lang} onNavigate={onNavigate} />
            </div>

            <div className="lg:col-span-5">
              <div className="p-5 rounded-2xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63]">
                <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-base mb-3">
                  {lang === 'ar' ? 'خطوات الاستفادة الكاملة من الموقع' : 'Step-by-Step Platform Checklist'}
                </h4>
                <ul className="space-y-3 text-sm text-[#222222] dark:text-[#DCE7F5]">
                  {PLATFORM_GUIDE_VIDEO.summaryPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#0288D1] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* INTERACTIVE MODULES HIGHLIGHT STRIP */}
      <section
        data-a11y-section={lang === 'ar' ? 'الأدوات التفاعلية والوثائق' : 'Interactive Modules & Documents'}
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'الأدوات التفاعلية' : 'Interactive Modules'}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            className="animate-card-float rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white shadow-lg overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] bg-[#061F4D] overflow-hidden">
              <SiteAnimatedImage theme="smart-scale" alt={UI_STRINGS.nav.smartScale[lang]} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D47A1]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 bg-[#061F4D]/85 border border-white/25 px-3 py-1 rounded-xl">
                <Scale className="animate-icon-pulse w-4 h-4 text-[#D9A441]" />
                <span className="font-display font-bold text-xs text-[#FFE082]">{lang === 'ar' ? 'توازن تفاعلي' : 'Interactive Ethics'}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-extrabold">
                  {UI_STRINGS.nav.smartScale[lang]}
                </h3>
                <p className="mt-2 text-sm text-[#E3F2FD] leading-relaxed">
                  {lang === 'ar'
                    ? 'اختبر الموازنة بين الفوائد والمخاطر، وتصفح بطاقات افعل ولا تفعل، وقائمة التحقق الخماسية قبل النشر.'
                    : 'Balance benefits vs. risks interactively, explore Do & Don’t cards, and run the 5-point Pre-Publish Checklist.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'smart-scale' })}
                className="animate-btn-glow inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0D47A1] font-bold text-sm hover:bg-[#E3F2FD] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'افتح الميزان الذكي' : 'Open Smart Scale'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            style={{ animationDelay: '0.5s' }}
            className="animate-card-float rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#1E3A63] shadow-lg overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] bg-[#082B66] overflow-hidden">
              <SiteAnimatedImage theme="journey" alt={lang === 'ar' ? 'رحلة داخل عالم الذكاء الاصطناعي' : 'AI Learning Journey'} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D47A1]/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 bg-white/95 dark:bg-[#0A182E]/95 px-3 py-1 rounded-xl shadow">
                <Compass className="animate-icon-pulse w-4 h-4 text-[#0288D1] dark:text-[#38BDF8]" />
                <span className="font-display font-bold text-xs text-[#0D47A1] dark:text-[#E3F2FD]">{lang === 'ar' ? '9 محطات تفاعلية' : '9 Guided Modules'}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                  {lang === 'ar'
                    ? 'رحلة داخل عالم الذكاء الاصطناعي'
                    : 'AI Learning Journey'}
                </h3>
                <p className="mt-2 text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                  {lang === 'ar'
                    ? '9 صفحات تعليمية مترابطة من الأساسيات حتى Transformer ومختبر رحلة الكلمة و18 مصطلحًا علميًا.'
                    : '9 connected lessons from AI basics to Transformers, an interactive Token Lab, and 18 glossary terms.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'journey', lessonIndex: 0 })}
                className="animate-btn-glow inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0288D1] hover:bg-[#0D47A1] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ الرحلة التعليمية' : 'Start Learning Journey'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            style={{ animationDelay: '1s' }}
            className="animate-card-float rounded-2xl bg-[#E3F2FD] dark:bg-[#102544] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-lg overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] bg-[#082B66] overflow-hidden">
              <SiteAnimatedImage theme="docs" alt={lang === 'ar' ? 'الوثائق الدولية والاختبار التفاعلي' : 'Global Docs & Ethics Quiz'} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D47A1]/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 bg-white/95 dark:bg-[#0A182E]/95 px-3 py-1 rounded-xl shadow">
                <FileText className="animate-icon-pulse w-4 h-4 text-[#0D47A1] dark:text-[#7DD3FC]" />
                <span className="font-display font-bold text-xs text-[#0D47A1] dark:text-[#E3F2FD]">{lang === 'ar' ? 'مواثيق واختبار' : 'Charters & Quiz'}</span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                  {lang === 'ar'
                    ? 'الوثائق الدولية والاختبار التفاعلي'
                    : 'Global Docs & Ethics Quiz'}
                </h3>
                <p className="mt-2 text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                  {lang === 'ar'
                    ? 'اطّلع على توصيات اليونسكو والأمم المتحدة وقانون AI الأوروبي، واختبر قراراتك عبر 5 مواقف واقعية.'
                    : 'Review UNESCO, UN, and EU AI Act frameworks, then test your judgment across 5 realistic scenarios.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'reports' })}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] dark:hover:bg-[#0091EA] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {UI_STRINGS.nav.reports[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'quiz' })}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#22A06B] hover:opacity-95 text-white font-bold text-xs sm:text-sm transition-opacity cursor-pointer"
                >
                  {UI_STRINGS.nav.quiz[lang]}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* REAL VISITOR INTERACTION & FEEDBACK WALL (NO FAKE TESTIMONIALS) */}
      <motion.section
        id="feedback-wall"
        data-a11y-section={UI_STRINGS.home.feedbackHeading[lang]}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6"
      >
        <div className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-lg p-6 sm:p-8">
          <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.feedbackHeading[lang]} />
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-1">
              <MessageSquarePlus className="w-4 h-4" />
              <span>{lang === 'ar' ? 'تفاعل حي حقيقي بدون شهادات مختلقة' : 'Live Interaction — Zero Fabricated Testimonials'}</span>
            </div>
            <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
              {UI_STRINGS.home.feedbackHeading[lang]}
            </h2>
            <p className="mt-1 text-sm text-[#222222] dark:text-[#DCE7F5] max-w-3xl">
              {UI_STRINGS.home.feedbackDesc[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleFeedbackSubmit} noValidate className="lg:col-span-5 space-y-3 bg-[#F4FAFF] dark:bg-[#0A182E] p-5 rounded-2xl border border-[#B3E5FC] dark:border-[#1E3A63]">
              <div>
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                  {lang === 'ar' ? 'الاسم' : 'Name'}
                </label>
                <input
                  type="text"
                  value={fbAuthor}
                  onChange={(e) => {
                    setFbAuthor(e.target.value);
                    if (fbFieldErrors.author) setFbFieldErrors((prev) => ({ ...prev, author: undefined }));
                  }}
                  aria-invalid={Boolean(fbFieldErrors.author)}
                  placeholder={lang === 'ar' ? 'مثال: أحمد علي' : 'e.g. Sarah Ahmed'}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#08152B] border focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8] ${
                    fbFieldErrors.author ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                  }`}
                />
                {fbFieldErrors.author && (
                  <p className="mt-1 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fbFieldErrors.author}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                  {lang === 'ar' ? 'الصفة الأكاديمية (اختياري)' : 'Academic Role (Optional)'}
                </label>
                <input
                  type="text"
                  value={fbRole}
                  onChange={(e) => setFbRole(e.target.value)}
                  placeholder={lang === 'ar' ? 'طالب جامعي / باحث / عضو هيئة تدريس' : 'Student / Researcher / Faculty'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                  {lang === 'ar' ? 'ملاحظتك أو اقتراحك' : 'Your Note or Suggestion'}
                </label>
                <textarea
                  rows={3}
                  value={fbMessage}
                  onChange={(e) => {
                    setFbMessage(e.target.value);
                    if (fbFieldErrors.message) setFbFieldErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(fbFieldErrors.message)}
                  placeholder={
                    lang === 'ar'
                      ? 'شاركنا رأيك في المحتوى التوعوي أو أي موضوع تود إضافته...'
                      : 'Share your feedback on the educational modules...'
                  }
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#08152B] border focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8] ${
                    fbFieldErrors.message ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                  }`}
                />
                {fbFieldErrors.message && (
                  <p className="mt-1 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fbFieldErrors.message}</p>
                )}
              </div>
              {fbStatus && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-bold ${
                    fbStatus.type === 'ok'
                      ? 'bg-[#22A06B]/15 text-[#22A06B] dark:text-[#4ADE80] border border-[#22A06B]/40'
                      : 'bg-[#D64545]/15 text-[#D64545] dark:text-[#F87171] border border-[#D64545]/40'
                  }`}
                >
                  {fbStatus.text}
                </div>
              )}
              <button
                type="submit"
                disabled={fbSubmitting}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] text-white font-bold text-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                {fbSubmitting
                  ? lang === 'ar'
                    ? 'جارٍ الإرسال...'
                    : 'Submitting...'
                  : lang === 'ar'
                    ? 'أضف ملاحظتك'
                    : 'Post Feedback'}
              </button>
            </form>

            <div className="lg:col-span-7 flex flex-col justify-center">
              {feedbackItems.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#E3F2FD]/60 dark:bg-[#102544] border border-dashed border-[#0288D1] dark:border-[#38BDF8]/50 text-center">
                  <BookOpen className="w-8 h-8 text-[#0288D1] dark:text-[#38BDF8] mx-auto mb-2" />
                  <p className="font-display font-bold text-[#0D47A1] dark:text-[#E3F2FD]">
                    {lang === 'ar'
                      ? 'لا توجد ملاحظات مسجلة في هذه الجلسة بعد.'
                      : 'No visitor feedback submitted in this session yet.'}
                  </p>
                  <p className="text-xs text-[#222222] dark:text-[#B3E5FC] mt-1">
                    {lang === 'ar'
                      ? 'التزامًا بالمصداقية العلمية، لا تعرض المنصة أي آراء مستخدمين وهمية. كن أول من يضيف ملاحظة حقيقية.'
                      : 'Committed to academic honesty, this platform never displays fabricated testimonials. Be the first to post a real note.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pe-1">
                  {feedbackItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#0288D1] dark:text-[#38BDF8] font-bold mb-1">
                        <span>
                          {item.author} · {item.role}
                        </span>
                        <span className="tabular-nums">
                          {new Date(item.createdAt).toLocaleDateString(
                            lang === 'ar' ? 'ar-EG' : 'en-US'
                          )}
                        </span>
                      </div>
                      <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{item.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQ SECTION */}
      <section
        data-a11y-section={UI_STRINGS.home.faqHeading[lang]}
        className="max-w-4xl mx-auto px-4 sm:px-6"
      >
        <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.faqHeading[lang]} />
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] text-center mb-6">
          {UI_STRINGS.home.faqHeading[lang]}
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={UI_STRINGS.home.faqHeading[lang]}
          className="space-y-3"
        >
          {HOME_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] overflow-hidden shadow-sm transition-colors hover:border-[#0288D1]/60"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-display font-bold text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-[#F4FAFF] dark:hover:bg-[#102544] transition-colors cursor-pointer"
                >
                  <span>{faq.question[lang]}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0288D1] dark:text-[#38BDF8] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 pt-1 text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5] leading-relaxed border-t border-[#E3F2FD] dark:border-[#1E3A63]">
                        {faq.answer[lang]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
