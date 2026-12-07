import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ExternalLink,
  Image as ImageIcon,
  Library,
  PlayCircle,
  Presentation,
  X,
} from 'lucide-react';
import type {
  Lang,
  LibraryInfographic,
  LibraryPresentation,
  LibraryVideo,
} from '../types';
import {
  LIBRARY_INFOGRAPHICS,
  LIBRARY_PRESENTATIONS,
  LIBRARY_VIDEOS,
} from '../data/otherData';
import { UI_STRINGS } from '../data/uiStrings';
import { PdfExportActions } from '../components/PdfExportActions';
import { exportLibraryToPdf } from '../utils/pdfExport';
import { SiteAnimatedImage, type SiteVisualTheme } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase, type ShowcaseSceneKind } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

const PRESENTATION_THEMES: Record<string, SiteVisualTheme> = {
  'pres-integrity': 'pres-integrity',
  'pres-privacy': 'pres-privacy',
  'pres-deepfake': 'pres-deepfake',
};

const INFOGRAPHIC_THEMES: Record<string, SiteVisualTheme> = {
  'info-privacy': 'info-privacy',
  'info-deepfake': 'info-deepfake',
  'info-factcheck': 'info-factcheck',
};

const VIDEO_SCENES: Record<string, ShowcaseSceneKind> = {
  'vid-mit-101': 'vid-mit-101',
  'vid-3b1b-nn': 'vid-3b1b-nn',
  'vid-mit-deep': 'vid-mit-deep',
  'vid-mit-6034': 'vid-mit-6034',
  'vid-detect-fakes': 'vid-detect-fakes',
};

interface LibraryMediaPageProps {
  lang: Lang;
}

type ModalPayload =
  | { kind: 'presentation'; item: LibraryPresentation }
  | { kind: 'infographic'; item: LibraryInfographic }
  | { kind: 'video'; item: LibraryVideo }
  | null;

export const LibraryMediaPage: React.FC<LibraryMediaPageProps> = ({ lang }) => {
  const [modalItem, setModalItem] = useState<ModalPayload>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openModal = (payload: Exclude<ModalPayload, null>) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setModalItem(payload);
  };

  const closeModal = () => {
    setModalItem(null);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 20);
  };

  useEffect(() => {
    if (!modalItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalItem]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <motion.section
        data-a11y-section={UI_STRINGS.nav.library[lang]}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch animate-gradient-flow"
      >
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
        />
        <div className="relative z-10 lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center gap-4">
          <SkipSectionButton lang={lang} sectionName={UI_STRINGS.nav.library[lang]} />
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#FFE082] mb-2">
              <Library className="w-4 h-4 animate-icon-pulse" />
              <span>{lang === 'ar' ? 'مكتبة معرفية منظمة' : 'Curated Knowledge Library'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold">
              {UI_STRINGS.nav.library[lang]}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#E3F2FD] max-w-3xl">
              {lang === 'ar'
                ? 'موضوعات مقترحة للعروض التوعوية القصيرة، وأفكار إنفوجرافيك، وخمسة مصادر فيديو تعليمية حقيقية من جامعات ومؤسسات علمية موثوقة.'
                : 'Awareness presentation outlines, infographic concepts, and five verified educational video resources from trusted institutions.'}
            </p>
          </div>

          <div>
            <PdfExportActions
              lang={lang}
              onExportPdf={() => exportLibraryToPdf(lang)}
              variant="banner"
            />
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-[#082B66]">
          <SiteAnimatedImage
            theme="library"
            alt={UI_STRINGS.nav.library[lang]}
          />
        </div>
      </motion.section>

      {/* 1. Three Awareness Presentation Topics */}
      <section
        data-a11y-section={lang === 'ar' ? 'ثلاثة موضوعات مقترحة لعروض توعوية قصيرة' : 'Three Awareness Presentation Topics'}
        className="space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'العروض التوعوية' : 'Presentation Topics'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <Presentation className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>
            {lang === 'ar'
              ? '1. ثلاثة موضوعات مقترحة لعروض توعوية قصيرة'
              : '1. Three Awareness Presentation Topics'}
          </span>
        </h2>

        <div data-skip-group="true" data-a11y-section={lang === 'ar' ? 'قائمة العروض التوعوية' : 'Presentations List'} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIBRARY_PRESENTATIONS.map((pres, idx) => {
            const presTheme = PRESENTATION_THEMES[pres.id] ?? 'pres-integrity';
            return (
              <motion.article
                key={pres.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm">
                    <SiteAnimatedImage
                      theme={presTheme}
                      alt={pres.title[lang]}
                      caption={pres.duration[lang]}
                      tagLabel={lang === 'ar' ? 'عرض متحرك' : 'Motion Visual'}
                    />
                  </div>
                  <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">
                  {pres.duration[lang]} · {pres.audience[lang]}
                </div>
                <h3 className="text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                  {pres.title[lang]}
                </h3>
                <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{pres.coreIdea[lang]}</p>
              </div>

              <button
                type="button"
                onClick={() => openModal({ kind: 'presentation', item: pres })}
                className="w-full py-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'فتح تفاصيل العرض والخطوات' : 'Open Presentation Outline'}
              </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 2. Three Infographic Ideas */}
      <section
        data-a11y-section={lang === 'ar' ? 'ثلاث أفكار لإنفوجرافيك توعوي' : 'Three Awareness Infographic Concepts'}
        className="space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'أفكار الإنفوجرافيك' : 'Infographic Concepts'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>
            {lang === 'ar'
              ? '2. ثلاث أفكار لإنفوجرافيك توعوي'
              : '2. Three Awareness Infographic Concepts'}
          </span>
        </h2>

        <div data-skip-group="true" data-a11y-section={lang === 'ar' ? 'قائمة الإنفوجرافيك' : 'Infographics List'} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIBRARY_INFOGRAPHICS.map((inf, idx) => {
            const infoTheme = INFOGRAPHIC_THEMES[inf.id] ?? 'info-privacy';
            return (
              <motion.article
                key={inf.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-gradient-to-b from-[#F4FAFF] to-white dark:from-[#102544] dark:to-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm">
                    <SiteAnimatedImage
                      theme={infoTheme}
                      alt={inf.title[lang]}
                      caption={inf.focus[lang]}
                      tagLabel={lang === 'ar' ? 'إنفوجرافيك متحرك' : 'Animated Infographic'}
                    />
                  </div>
                  <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">{inf.focus[lang]}</div>
                <h3 className="text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                  {inf.title[lang]}
                </h3>
                <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{inf.coreIdea[lang]}</p>
              </div>

              <button
                type="button"
                onClick={() => openModal({ kind: 'infographic', item: inf })}
                className="w-full py-2.5 rounded-xl bg-[#0288D1] hover:bg-[#0D47A1] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'عرض التصميم والخطوات' : 'Inspect Concept & Steps'}
              </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. Five Verified Educational Videos */}
      <section
        data-a11y-section={lang === 'ar' ? 'خمسة فيديوهات ومقررات مرئية حقيقية' : 'Five Verified Educational Video Resources'}
        className="space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الفيديوهات التعليمية' : 'Educational Videos'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <PlayCircle className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>
            {lang === 'ar'
              ? '3. خمسة فيديوهات ومقررات مرئية حقيقية من جهات موثوقة'
              : '3. Five Verified Educational Video Resources'}
          </span>
        </h2>

        <div data-skip-group="true" data-a11y-section={lang === 'ar' ? 'قائمة الفيديوهات التعليمية' : 'Educational Videos List'} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIBRARY_VIDEOS.map((vid, idx) => {
            const videoScene = VIDEO_SCENES[vid.id] ?? 'library-video';
            return (
              <motion.article
                key={vid.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <SectionVisualShowcase
                    kind={videoScene}
                    lang={lang}
                    caption={vid.publisher[lang]}
                    compact
                  />
                <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">{vid.publisher[lang]}</div>
                <h3 className="text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                  {vid.title[lang]}
                </h3>
                <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{vid.description[lang]}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
                <button
                  type="button"
                  onClick={() => openModal({ kind: 'video', item: vid })}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'تفاصيل الفيديو' : 'Video Details'}
                </button>
                <a
                  href={vid.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <span>{lang === 'ar' ? 'مشاهدة مباشرة' : 'Watch Direct'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Detail Modal for Presentation / Infographic / Video */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061F4D]/75 dark:bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={modalItem.item.title[lang]}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1E38] rounded-3xl border-2 border-[#0288D1] dark:border-[#1E3A63] shadow-2xl p-6 sm:p-7 space-y-5 text-[#222222] dark:text-[#E6EEF8]"
            >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                {modalItem.item.title[lang]}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label={UI_STRINGS.common.close[lang]}
                className="p-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-[#0288D1] hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalItem.kind === 'presentation' && (
              <>
                <div className="p-4 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-sm font-medium text-[#0D47A1] dark:text-[#E3F2FD]">
                  {modalItem.item.coreIdea[lang]}
                </div>
                <div>
                  <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-2">
                    {lang === 'ar' ? 'محاور العرض المقترحة:' : 'Proposed Slide Outline:'}
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {modalItem.item.slidesOutline.map((s, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
                        {s[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B]/40 text-sm">
                  <strong className="text-[#22A06B] dark:text-[#4ADE80]">
                    {lang === 'ar' ? 'مثال تطبيقي: ' : 'Practical Example: '}
                  </strong>
                  {modalItem.item.practicalExample[lang]}
                </div>
                <a
                  href={modalItem.item.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] text-white font-bold text-xs"
                >
                  <span>{modalItem.item.referenceTitle[lang]}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </>
            )}

            {modalItem.kind === 'infographic' && (
              <>
                <div className="p-4 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-sm font-medium text-[#0D47A1] dark:text-[#E3F2FD]">
                  {modalItem.item.coreIdea[lang]}
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
                    {lang === 'ar' ? 'خطوات الإنفوجرافيك:' : 'Infographic Steps:'}
                  </h4>
                  {modalItem.item.steps.map((st, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] text-sm font-medium">
                      {st[lang]}
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] text-sm text-[#222222] dark:text-[#F5ECD8]">
                  {modalItem.item.example[lang]}
                </div>
                <a
                  href={modalItem.item.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] text-white font-bold text-xs"
                >
                  <span>{modalItem.item.referenceTitle[lang]}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </>
            )}

            {modalItem.kind === 'video' && (
              <>
                <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">
                  {modalItem.item.publisher[lang]}
                </div>
                <div className="p-4 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-sm font-medium text-[#0D47A1] dark:text-[#E3F2FD]">
                  {modalItem.item.coreIdea[lang]}
                </div>
                <p className="text-sm leading-relaxed">{modalItem.item.description[lang]}</p>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-sm">
                    {lang === 'ar' ? 'أبرز النقاط المستفادة:' : 'Key Takeaways:'}
                  </h4>
                  <ul className="space-y-1.5 text-sm">
                    {modalItem.item.keyTakeaways.map((kt, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
                        {kt[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={modalItem.item.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] text-white font-bold text-sm"
                >
                  <span>{lang === 'ar' ? 'الانتقال للمشاهدة على المصدر الرسمي' : 'Watch on Official Source'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
