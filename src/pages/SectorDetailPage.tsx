import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Video,
  XCircle,
} from 'lucide-react';
import type { Lang, PageRoute, SectorId, VideoModalData } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import { UI_STRINGS } from '../data/uiStrings';
import { primeVideoModalAudio, VideoPlayerModal } from '../components/VideoPlayerModal';
import { PdfExportActions } from '../components/PdfExportActions';
import { exportSectorToPdf } from '../utils/pdfExport';
import { SectorAnimatedImage } from '../components/SectorAnimatedImage';
import { SectorHeroMotifs } from '../components/SectorThemedBackground';
import { SectorLottieVisual } from '../components/SectorLottieVisuals';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface SectorDetailPageProps {
  lang: Lang;
  sectorId: SectorId;
  highlightId?: string;
  onNavigate: (route: PageRoute) => void;
}

export const SectorDetailPage: React.FC<SectorDetailPageProps> = ({
  lang,
  sectorId,
  highlightId,
  onNavigate,
}) => {
  const sector = SECTORS_DATA.find((s) => s.id === sectorId) ?? SECTORS_DATA[0];
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(sector.faqs[0]?.id ?? null);

  useEffect(() => {
    setOpenFaq(sector.faqs[0]?.id ?? null);
    if (highlightId) {
      const el = document.getElementById(highlightId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    }
  }, [sectorId, highlightId, sector.faqs]);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'sectors' })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16325B] text-[#0D47A1] dark:text-[#E3F2FD] font-bold text-sm transition-colors cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{UI_STRINGS.common.backToSectors[lang]}</span>
        </button>

        <div className="flex flex-wrap items-start gap-2">
          <button
            type="button"
            onClick={() => {
              primeVideoModalAudio();
              setActiveVideo(sector.video);
            }}
            className="animate-btn-glow inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-bold text-sm shadow-md transition-opacity cursor-pointer"
          >
            <Video className="w-4 h-4" />
            <span>{UI_STRINGS.common.watchVideo[lang]}</span>
          </button>

          <PdfExportActions
            lang={lang}
            onExportPdf={() => exportSectorToPdf(sector, lang)}
            variant="surface"
          />
        </div>
      </div>

      {/* Hero Header Card */}
      <section
        data-a11y-section={sector.name[lang]}
        className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0D47A1]/88 via-[#0288D1]/82 to-[#0091EA]/86 backdrop-blur-sm text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="relative lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4 overflow-hidden">
          <SectorHeroMotifs sectorId={sector.id} />
          <div className="relative z-10">
            <SkipSectionButton lang={lang} sectionName={sector.name[lang]} />
          </div>
          <div className="relative z-10 text-xs font-bold text-[#B3E5FC]">
            {lang === 'ar' ? 'دليل القطاع المتخصص' : 'Dedicated Sector Guide'}
          </div>
          <h1 className="relative z-10 text-3xl sm:text-4xl font-display font-extrabold">
            {sector.name[lang]}
          </h1>
          <p className="relative z-10 text-base sm:text-lg text-[#E3F2FD] leading-relaxed">
            {sector.shortDesc[lang]}
          </p>
          <div className="relative z-10 pt-2 flex flex-wrap gap-3 no-print">
            <button
              type="button"
              onClick={() => {
                primeVideoModalAudio();
                setActiveVideo(sector.video);
              }}
              className="animate-btn-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D9A441] hover:bg-[#e5b353] text-[#061F4D] font-display font-extrabold text-sm shadow transition-colors cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? `فيديو القطاع (${sector.video.durationLabel})`
                  : `Sector Video (${sector.video.durationLabel})`}
              </span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[220px] bg-[#082B66]">
          <SectorAnimatedImage
            sectorId={sector.id}
            src={sector.image}
            alt={sector.name[lang]}
          />
        </div>
      </section>

      {/* أ- مقدمة (2 detailed paragraphs) */}
      <section
        data-a11y-section={lang === 'ar' ? 'مقدمة القطاع' : 'Sector Introduction'}
        className="rounded-2xl bg-white/76 dark:bg-[#0D1E38]/78 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 shadow-sm space-y-4"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'مقدمة القطاع' : 'Sector Introduction'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>{lang === 'ar' ? 'أولًا: مقدمة القطاع' : '1. Sector Introduction'}</span>
        </h2>
        <div className="space-y-4 text-[#222222] dark:text-[#DCE7F5] text-base leading-relaxed">
          <p>{sector.introParagraphs[0][lang]}</p>
          <SectorLottieVisual sectorId={sector.id} variant={0} lang={lang} />
          <p>{sector.introParagraphs[1][lang]}</p>
        </div>
      </section>

      {/* ب- دور الذكاء الاصطناعي (5 detailed points) */}
      <section
        data-a11y-section={lang === 'ar' ? 'دور الذكاء الاصطناعي في القطاع' : 'Role of AI in This Sector'}
        className="rounded-2xl bg-[#E3F2FD]/72 dark:bg-[#0B1B34]/78 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'دور الذكاء الاصطناعي' : 'Role of AI'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>{lang === 'ar' ? 'ثانيًا: دور الذكاء الاصطناعي في هذا القطاع' : '2. Role of AI in This Sector'}</span>
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'أدوار الذكاء الاصطناعي' : 'AI Roles List'}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {sector.roles.map((role, idx) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl bg-white dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-5 shadow-xs transition-colors ${
                idx === sector.roles.length - 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0288D1] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-base">
                    {role.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                    {role.description[lang]}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <SectorLottieVisual sectorId={sector.id} variant={1} lang={lang} />

      {/* ج- المخاطر (4 risks with documented/illustrative examples + harm) */}
      <section
        data-a11y-section={lang === 'ar' ? 'المخاطر والتحديات الموثقة' : 'Risks & Documented Challenges'}
        className="space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'المخاطر والتحديات' : 'Risks & Challenges'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#0D1E38]/82 backdrop-blur-md border border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm">
          <AlertTriangle className="w-6 h-6 text-[#D64545] dark:text-[#F87171]" />
          <span>{lang === 'ar' ? 'ثالثًا: المخاطر والتحديات الموثقة' : '3. Risks & Documented Challenges'}</span>
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'قائمة المخاطر الموثقة' : 'Documented Risks List'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        >
          {sector.risks.map((risk, idx) => (
            <motion.article
              key={risk.id}
              id={risk.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl bg-white/78 dark:bg-[#0D1E38]/80 backdrop-blur-md border-2 p-6 shadow-sm space-y-4 transition-all ${
                highlightId === risk.id
                  ? 'border-[#D9A441] ring-4 ring-[#D9A441]/25'
                  : 'border-[#D64545]/35 dark:border-[#F87171]/35'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-display font-extrabold text-[#D64545] dark:text-[#FCA5A5]">
                  {idx + 1}. {risk.title[lang]}
                </h3>
                <span className="text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] shrink-0">
                  {risk.difficulty === 'beginner'
                    ? UI_STRINGS.common.beginner[lang]
                    : risk.difficulty === 'intermediate'
                      ? UI_STRINGS.common.intermediate[lang]
                      : UI_STRINGS.common.advanced[lang]}
                </span>
              </div>

              <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{risk.description[lang]}</p>

              <div className="p-4 rounded-xl bg-[#FFF6F6] dark:bg-[#2A1218] border border-[#D64545]/25 dark:border-[#F87171]/30 space-y-1.5">
                <div className="text-xs font-extrabold text-[#D64545] dark:text-[#FCA5A5]">
                  {risk.exampleType === 'documented'
                    ? UI_STRINGS.common.documentedTag[lang]
                    : UI_STRINGS.common.illustrativeTag[lang]}
                </div>
                <p className="text-sm text-[#222222] dark:text-[#F5E6E8] leading-relaxed">{risk.exampleText[lang]}</p>
                {risk.exampleSource && risk.exampleUrl && (
                  <a
                    href={risk.exampleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] hover:underline pt-1"
                  >
                    <span>{risk.exampleSource[lang]}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="text-sm bg-[#F4FAFF] dark:bg-[#102544] p-3 rounded-xl border border-[#B3E5FC] dark:border-[#1E3A63]">
                <span className="font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
                  {lang === 'ar' ? 'الضرر المحتمل عند التجاهل: ' : 'Potential Harm if Ignored: '}
                </span>
                <span className="text-[#222222] dark:text-[#DCE7F5]">{risk.potentialHarm[lang]}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* د- الضوابط والحلول العملية (4 controls with steps 1-3 + practical example) */}
      <section
        data-a11y-section={lang === 'ar' ? 'الضوابط والحلول العملية' : 'Practical Controls & Solutions'}
        className="space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الضوابط والحلول' : 'Practical Controls'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#0D1E38]/82 backdrop-blur-md border border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm">
          <ShieldCheck className="w-6 h-6 text-[#22A06B] dark:text-[#4ADE80]" />
          <span>{lang === 'ar' ? 'رابعًا: الضوابط والحلول العملية' : '4. Practical Controls & Solutions'}</span>
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'قائمة الضوابط والحلول' : 'Practical Controls List'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        >
          {sector.controls.map((ctrl, idx) => (
            <motion.article
              key={ctrl.id}
              id={ctrl.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl bg-white/78 dark:bg-[#0D1E38]/80 backdrop-blur-md border-2 p-6 shadow-sm space-y-4 transition-all ${
                highlightId === ctrl.id
                  ? 'border-[#D9A441] ring-4 ring-[#D9A441]/25'
                  : 'border-[#22A06B]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-display font-extrabold text-[#22A06B] dark:text-[#4ADE80]">
                  {idx + 1}. {ctrl.title[lang]}
                </h3>
                <span className="text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] shrink-0">
                  {ctrl.difficulty === 'beginner'
                    ? UI_STRINGS.common.beginner[lang]
                    : ctrl.difficulty === 'intermediate'
                      ? UI_STRINGS.common.intermediate[lang]
                      : UI_STRINGS.common.advanced[lang]}
                </span>
              </div>

              <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{ctrl.description[lang]}</p>

              <div className="space-y-2">
                <div className="text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
                  {lang === 'ar' ? 'خطوات التطبيق:' : 'Implementation Steps:'}
                </div>
                <ol className="space-y-1.5 text-sm text-[#222222] dark:text-[#DCE7F5]">
                  {ctrl.steps.map((st, sIdx) => (
                    <li key={sIdx} className="p-2.5 rounded-lg bg-[#F4FAFF] dark:bg-[#102544] border border-[#E3F2FD] dark:border-[#1E3A63]">
                      {st[lang]}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-3.5 rounded-xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B]/30 text-sm text-[#222222] dark:text-[#E6EEF8]">
                <span className="font-bold text-[#22A06B] dark:text-[#4ADE80]">
                  {lang === 'ar' ? 'مثال عملي: ' : 'Practical Example: '}
                </span>
                {ctrl.practicalExample[lang]}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <SectorLottieVisual sectorId={sector.id} variant={2} lang={lang} />

      {/* ط- متى تستخدم الأداة ومتى تتجنبها */}
      <section
        data-a11y-section={lang === 'ar' ? 'متى يُستخدم ومتى يُتجنب' : 'When to Use vs. When to Avoid'}
        className="rounded-2xl bg-white/78 dark:bg-[#0D1E38]/80 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 shadow-sm space-y-5"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'متى يُستخدم ومتى يُتجنب' : 'When to Use'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
          {lang === 'ar'
            ? 'خامسًا: متى يكون استخدام أداة الذكاء الاصطناعي مناسبًا ومتى يجب تجنبه؟'
            : '5. When to Use AI vs. When to Avoid It'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border-2 border-[#22A06B]/40 p-5 space-y-3">
            <h3 className="font-display font-extrabold text-[#22A06B] dark:text-[#4ADE80] flex items-center gap-2 text-lg">
              <CheckCircle2 className="w-5 h-5" />
              <span>{lang === 'ar' ? 'مناسب للاستخدام' : 'Appropriate to Use'}</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-[#222222] dark:text-[#DCE7F5]">
              {sector.whenToUse.appropriate.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22A06B] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#D64545]/10 dark:bg-[#D64545]/15 border-2 border-[#D64545]/40 p-5 space-y-3">
            <h3 className="font-display font-extrabold text-[#D64545] dark:text-[#FCA5A5] flex items-center gap-2 text-lg">
              <XCircle className="w-5 h-5" />
              <span>{lang === 'ar' ? 'يجب تجنبه' : 'Should Be Avoided'}</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-[#222222] dark:text-[#DCE7F5]">
              {sector.whenToUse.avoid.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-[#D64545] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* هـ- دراسة حالة واقعية موثقة */}
      <section
        data-a11y-section={lang === 'ar' ? 'دراسة الحالة الموثقة' : 'Documented Case Study'}
        className="rounded-2xl bg-gradient-to-br from-[#0D47A1]/88 to-[#0288D1]/86 backdrop-blur-md text-white p-6 sm:p-8 shadow-lg space-y-4"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'دراسة الحالة' : 'Case Study'} />
        <div className="text-xs font-bold text-[#B3E5FC]">
          {lang === 'ar' ? 'سادسًا: دراسة حالة واقعية موثقة' : '6. Documented Case Study'}
        </div>
        <h2 className="text-2xl font-display font-extrabold">{sector.caseStudy.title[lang]}</h2>
        <p className="text-sm sm:text-base text-[#E3F2FD] leading-relaxed">
          {sector.caseStudy.summary[lang]}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/20">
          <span className="text-xs text-[#B3E5FC]">
            {lang === 'ar' ? 'المصدر الموثق:' : 'Verified Source:'} {sector.caseStudy.sourceName[lang]}
          </span>
          <a
            href={sector.caseStudy.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0D47A1] hover:bg-[#E3F2FD] font-bold text-xs transition-colors"
          >
            <span>{UI_STRINGS.common.openSource[lang]}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* و- الأسئلة الشائعة */}
      <section
        data-a11y-section={lang === 'ar' ? 'الأسئلة الشائعة في القطاع' : 'Sector Frequently Asked Questions'}
        className="space-y-4"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الأسئلة الشائعة' : 'Sector FAQs'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 dark:bg-[#0D1E38]/82 backdrop-blur-md border border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm">
          {lang === 'ar' ? 'سابعًا: الأسئلة الشائعة في القطاع' : '7. Sector Frequently Asked Questions'}
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'قائمة الأسئلة الشائعة في القطاع' : 'Sector FAQ List'}
          className="space-y-3"
        >
          {sector.faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="rounded-2xl bg-white/78 dark:bg-[#0D1E38]/80 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-display font-bold text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-[#F4FAFF] dark:hover:bg-[#102544] cursor-pointer"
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
                      <div className="px-5 pb-4 pt-1 text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed border-t border-[#E3F2FD] dark:border-[#1E3A63]">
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

      {/* ز- النصيحة الذهبية */}
      <section
        data-a11y-section={lang === 'ar' ? 'النصيحة الذهبية للقطاع' : 'Sector Golden Advice'}
        className="rounded-2xl bg-[#FFF9EB]/85 dark:bg-[#231C0D]/86 backdrop-blur-md border-2 border-[#D9A441] p-6 flex items-start gap-4 shadow-sm"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#D9A441] text-[#061F4D] flex items-center justify-center shrink-0">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'النصيحة الذهبية' : 'Golden Advice'} />
          <h2 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#FFE082]">
            {lang === 'ar' ? 'النصيحة الذهبية للقطاع' : 'Sector Golden Advice'}
          </h2>
          <p className="mt-1 text-base font-bold text-[#222222] dark:text-[#F5ECD8] leading-relaxed">
            «{sector.goldenTip[lang]}»
          </p>
        </div>
      </section>

      {/* ح- المصادر الموثوقة */}
      <section
        data-a11y-section={lang === 'ar' ? 'المصادر والمراجع الموثوقة' : 'Verified Authoritative Sources'}
        className="rounded-2xl bg-white/78 dark:bg-[#0D1E38]/80 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 space-y-4"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'المصادر والمراجع' : 'Verified Sources'} />
        <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
          {lang === 'ar' ? 'ثامنًا: المصادر والمراجع الموثوقة' : '8. Verified Authoritative Sources'}
        </h2>
        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'قائمة المصادر الموثوقة' : 'Authoritative Sources List'}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {sector.sources.map((src, i) => (
            <a
              key={i}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] hover:bg-[#E3F2FD] dark:hover:bg-[#16325B] border border-[#B3E5FC] dark:border-[#1E3A63] flex flex-col justify-between gap-2 transition-colors"
            >
              <div>
                <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">{src.publisher[lang]}</div>
                <div className="mt-1 text-sm font-bold text-[#0D47A1] dark:text-[#E3F2FD]">{src.title[lang]}</div>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8]">
                <span>{UI_STRINGS.common.openSource[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Video Player Modal */}
      <VideoPlayerModal
        video={activeVideo}
        lang={lang}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
};
