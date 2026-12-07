import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Globe,
  X,
} from 'lucide-react';
import type { InternationalDoc, Lang } from '../types';
import { INTERNATIONAL_DOCS } from '../data/otherData';
import { UI_STRINGS } from '../data/uiStrings';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase, type ShowcaseSceneKind } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface InternationalDocsPageProps {
  lang: Lang;
}

export const InternationalDocsPage: React.FC<InternationalDocsPageProps> = ({ lang }) => {
  const [issuerFilter, setIssuerFilter] = useState<'ALL' | 'UNESCO' | 'UN' | 'EU'>('ALL');
  const [selectedDoc, setSelectedDoc] = useState<InternationalDoc | null>(null);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openDocModal = (doc: InternationalDoc) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedDoc(doc);
    setCopiedCitation(false);
  };

  const closeDocModal = () => {
    setSelectedDoc(null);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 20);
  };

  useEffect(() => {
    if (!selectedDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDocModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDoc]);

  const filteredDocs = useMemo(() => {
    if (issuerFilter === 'ALL') return INTERNATIONAL_DOCS;
    return INTERNATIONAL_DOCS.filter((d) => d.issuer === issuerFilter);
  }, [issuerFilter]);

  const handleCopyCitation = async (doc: InternationalDoc) => {
    const text = lang === 'ar' ? doc.citationAr : doc.citationEn;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2500);
    } catch {
      setCopiedCitation(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <motion.section
        data-a11y-section={lang === 'ar' ? 'التقارير والوثائق الدولية' : 'International Reports & Policy Documents'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch animate-gradient-flow"
      >
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
        />
        <div className="relative z-10 lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'التقارير والوثائق الدولية' : 'International Reports'}
          />
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFE082] mb-2">
            <Globe className="w-4 h-4 animate-icon-pulse" />
            <span>{lang === 'ar' ? 'مرجعيات ومواثيق عالمية' : 'International Policy Frameworks'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold">
            {lang === 'ar' ? 'التقارير والوثائق الدولية' : 'International Reports & Policy Documents'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#E3F2FD] max-w-3xl leading-relaxed">
            {lang === 'ar'
              ? 'أربع وثائق دولية مرجعية صادرة عن اليونسكو والأمم المتحدة والاتحاد الأوروبي، مع شرح مبادئها وتطبيقها العملي على الطلاب والباحثين وروابطها الرسمية.'
              : 'Four authoritative international documents from UNESCO, the United Nations, and the European Union—with core principles, student applications, official links, and citation copy.'}
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-[#082B66]">
          <SiteAnimatedImage
            theme="docs"
            alt={lang === 'ar' ? 'التقارير والوثائق الدولية' : 'International Reports & Policy Documents'}
          />
        </div>
      </motion.section>

      {/* Filter by Issuing Body */}
      <div
        data-skip-target="true"
        data-a11y-section={lang === 'ar' ? 'تصفية الوثائق الدولية' : 'Filter Issuing Body'}
        className="flex flex-wrap items-center gap-3 bg-white dark:bg-[#0D1E38] p-4 rounded-2xl border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm"
      >
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
          <Filter className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>{lang === 'ar' ? 'تصفية حسب الجهة المصدرة:' : 'Filter by Issuing Body:'}</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'ALL' as const, ar: 'الجميع', en: 'All' },
            { key: 'UNESCO' as const, ar: 'اليونسكو', en: 'UNESCO' },
            { key: 'UN' as const, ar: 'الأمم المتحدة', en: 'United Nations' },
            { key: 'EU' as const, ar: 'الاتحاد الأوروبي', en: 'European Union' },
          ].map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setIssuerFilter(btn.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                issuerFilter === btn.key
                  ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white shadow'
                  : 'bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16325B] text-[#0D47A1] dark:text-[#E3F2FD]'
              }`}
            >
              {lang === 'ar' ? btn.ar : btn.en}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Document Cards */}
      <section
        data-a11y-section={lang === 'ar' ? 'الوثائق الدولية الرسمية' : 'Official International Documents'}
        className="space-y-4"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'الوثائق الدولية' : 'International Documents'}
        />
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'بطاقات الوثائق الدولية' : 'International Document Cards'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
        {filteredDocs.map((doc, idx) => {
          const DOC_SCENE_MAP: Record<string, ShowcaseSceneKind> = {
            'unesco-ethics-2021': 'doc-unesco',
            'unesco-genai-2023': 'doc-unesco-genai',
            'un-res-78-265': 'doc-un',
            'eu-ai-act-2024': 'doc-eu',
          };
          const sceneKind: ShowcaseSceneKind =
            DOC_SCENE_MAP[doc.id] ??
            (doc.issuer === 'UNESCO'
              ? 'doc-unesco'
              : doc.issuer === 'UN'
                ? 'doc-un'
                : 'doc-eu');
          return (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <SectionVisualShowcase
                  kind={sceneKind}
                  lang={lang}
                  caption={`${doc.issuerLabel[lang]} · ${doc.year}`}
                  compact
                />
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">
                  <span>{doc.issuerLabel[lang]}</span>
                  <span className="tabular-nums">{doc.year}</span>
                </div>
                <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                  {doc.title[lang]}
                </h2>
                <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{doc.summary[lang]}</p>
              </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
              <button
                type="button"
                onClick={() => openDocModal(doc)}
                className="animate-btn-glow flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-bold text-sm cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{lang === 'ar' ? 'عرض التفاصيل والاقتباس' : 'View Details & Citation'}</span>
              </button>
              <a
                href={doc.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16325B] text-[#0D47A1] dark:text-[#E3F2FD] font-bold text-xs sm:text-sm transition-colors"
              >
                <span>{lang === 'ar' ? 'المصدر' : 'Source'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.article>
          );
        })}
        </div>
      </section>

      {/* Document Details Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDocModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061F4D]/75 dark:bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedDoc.title[lang]}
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
              <div>
                <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                  {selectedDoc.issuerLabel[lang]} · {selectedDoc.year}
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] mt-1">
                  {selectedDoc.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDocModal}
                aria-label={UI_STRINGS.common.close[lang]}
                className="p-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-[#0288D1] hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
              <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC] mb-1.5">
                {lang === 'ar' ? 'ملخص الوثيقة' : 'Document Summary'}
              </h4>
              <p className="text-sm leading-relaxed">{selectedDoc.summary[lang]}</p>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC] mb-2">
                {lang === 'ar' ? 'المبادئ الأساسية' : 'Core Principles'}
              </h4>
              <ul className="space-y-2 text-sm">
                {selectedDoc.principles.map((p, i) => (
                  <li key={i} className="p-3 rounded-xl bg-[#E3F2FD]/60 dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
                    {p[lang]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B]/40">
              <h4 className="font-display font-bold text-sm text-[#22A06B] dark:text-[#4ADE80] mb-1">
                {lang === 'ar' ? 'التطبيق العملي للطلاب والباحثين' : 'Practical Application for Students & Researchers'}
              </h4>
              <p className="text-sm leading-relaxed">{selectedDoc.studentApplication[lang]}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] space-y-2">
              <div className="text-xs font-bold text-[#0D47A1] dark:text-[#FFE082]">
                {lang === 'ar' ? 'الاقتباس الأكاديمي الجاهز:' : 'Ready Academic Citation:'}
              </div>
              <p className="text-xs text-[#222222] dark:text-[#F5ECD8] leading-relaxed select-all">
                {lang === 'ar' ? selectedDoc.citationAr : selectedDoc.citationEn}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedDoc)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    copiedCitation
                      ? 'bg-[#22A06B] text-white'
                      : 'bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] text-white'
                  }`}
                >
                  {copiedCitation ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {copiedCitation
                      ? UI_STRINGS.common.copied[lang]
                      : lang === 'ar'
                        ? 'نسخ الاقتباس'
                        : 'Copy Citation'}
                  </span>
                </button>

                <a
                  href={selectedDoc.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0288D1] hover:bg-[#0D47A1] text-white text-xs font-bold transition-colors"
                >
                  <span>{UI_STRINGS.common.openSource[lang]}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
