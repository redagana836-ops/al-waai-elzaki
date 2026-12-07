import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertOctagon,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { Lang } from '../types';
import { SMART_SCALE_DATA } from '../data/otherData';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface SmartScalePageProps {
  lang: Lang;
}

export const SmartScalePage: React.FC<SmartScalePageProps> = ({ lang }) => {
  const [tilt, setTilt] = useState<'balanced' | 'benefits' | 'risks'>('balanced');
  const [cardMode, setCardMode] = useState<Record<string, 'all' | 'do' | 'dont'>>({});
  const [checklist, setChecklist] = useState<Record<string, 'yes' | 'no' | null>>({
    'chk-1': null,
    'chk-2': null,
    'chk-3': null,
    'chk-4': null,
    'chk-5': null,
  });

  // Rotation angle for the gold scale beam
  const beamAngle = tilt === 'benefits' ? -12 : tilt === 'risks' ? 12 : 0;

  const answers = Object.values(checklist);
  const hasAnyNo = answers.some((v) => v === 'no');
  const allAnswered = answers.every((v) => v !== null);
  const allYes = allAnswered && answers.every((v) => v === 'yes');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header Banner */}
      <motion.section
        data-a11y-section={lang === 'ar' ? 'الميزان الذكي' : 'The Smart Scale'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الميزان الذكي' : 'The Smart Scale'} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
        />
        <div className="relative z-10 lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#FFE082] mb-2">
            <Scale className="w-5 h-5 text-[#D9A441] animate-icon-pulse" />
            <span>{lang === 'ar' ? 'قسم تفاعلي مستقل' : 'Interactive Ethics Module'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold">
            {lang === 'ar' ? 'الميزان الذكي' : 'The Smart Scale'}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#E3F2FD] max-w-3xl leading-relaxed">
            {lang === 'ar'
              ? 'الاستخدام المسؤول للذكاء الاصطناعي يعتمد على الموازنة الواعية بين الفوائد العملية والمخاطر المحتملة قبل تسليم أي عمل أو نشر أي محتوى.'
              : 'Responsible AI use relies on consciously balancing practical benefits against potential risks before submitting or publishing any work.'}
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[220px] bg-[#082B66]">
          <SiteAnimatedImage
            theme="smart-scale"
            alt={lang === 'ar' ? 'الميزان الذكي' : 'The Smart Scale'}
          />
        </div>
      </motion.section>

      {/* 1 & 2. Interactive Gold Scale SVG + Gold Lock SVG + Tilt Controls */}
      <section
        data-a11y-section={lang === 'ar' ? 'توازن الفوائد والمخاطر' : 'Balancing Benefits and Risks'}
        className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'توازن الفوائد والمخاطر' : 'Balancing Benefits and Risks'}
        />
        {/* Interactive Scale Visual */}
        <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-display font-extrabold">
              {lang === 'ar' ? 'توازن الفوائد والمخاطر' : 'Balancing Benefits & Risks'}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTilt('benefits')}
                className={`px-4 py-2 rounded-xl font-display font-bold text-sm transition-all cursor-pointer ${
                  tilt === 'benefits'
                    ? 'bg-[#22A06B] text-white ring-2 ring-white shadow-lg'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {lang === 'ar' ? 'الفوائد' : 'Benefits'}
              </button>
              <button
                type="button"
                onClick={() => setTilt('risks')}
                className={`px-4 py-2 rounded-xl font-display font-bold text-sm transition-all cursor-pointer ${
                  tilt === 'risks'
                    ? 'bg-[#D64545] text-white ring-2 ring-white shadow-lg'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {lang === 'ar' ? 'المخاطر' : 'Risks'}
              </button>
              <button
                type="button"
                onClick={() => setTilt('balanced')}
                aria-label={lang === 'ar' ? 'إعادة التوازن' : 'Reset balance'}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                title={lang === 'ar' ? 'توازن' : 'Balance'}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Balanced Gold Scale SVG on Blue Background */}
          <div className="relative bg-[#082B66]/70 rounded-2xl border border-white/20 p-4 flex items-center justify-center">
            <svg viewBox="0 0 420 240" className="w-full max-w-md h-auto" aria-label="Smart Balance Scale">
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFE082" />
                  <stop offset="50%" stopColor="#D9A441" />
                  <stop offset="100%" stopColor="#B8860B" />
                </linearGradient>
              </defs>

              {/* Base & Pillar */}
              <rect x="145" y="210" width="130" height="14" rx="7" fill="url(#goldGrad)" />
              <rect x="172" y="196" width="76" height="14" rx="5" fill="url(#goldGrad)" />
              <rect x="204" y="54" width="12" height="145" rx="6" fill="url(#goldGrad)" />
              <circle cx="210" cy="48" r="10" fill="url(#goldGrad)" />

              {/* Animated Beam */}
              <motion.g
                animate={{ rotate: beamAngle }}
                transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                style={{ originX: '210px', originY: '58px' }}
              >
                <rect x="65" y="53" width="290" height="10" rx="5" fill="url(#goldGrad)" />
                <circle cx="75" cy="58" r="6" fill="#FFE082" />
                <circle cx="345" cy="58" r="6" fill="#FFE082" />

                {/* Left Pan (Benefits) */}
                <line x1="75" y1="62" x2="48" y2="132" stroke="#FFE082" strokeWidth="2.5" />
                <line x1="75" y1="62" x2="102" y2="132" stroke="#FFE082" strokeWidth="2.5" />
                <path d="M36 132 Q75 156 114 132 Z" fill="#22A06B" stroke="#FFE082" strokeWidth="2" />
                <text x="75" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">
                  {lang === 'ar' ? 'الفوائد' : 'Benefits'}
                </text>

                {/* Right Pan (Risks) */}
                <line x1="345" y1="62" x2="318" y2="132" stroke="#FFE082" strokeWidth="2.5" />
                <line x1="345" y1="62" x2="372" y2="132" stroke="#FFE082" strokeWidth="2.5" />
                <path d="M306 132 Q345 156 384 132 Z" fill="#D64545" stroke="#FFE082" strokeWidth="2" />
                <text x="345" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">
                  {lang === 'ar' ? 'المخاطر' : 'Risks'}
                </text>
              </motion.g>
            </svg>
          </div>

          {/* Dynamic Commentary + Exact Quote */}
          <div className="space-y-3">
            <div
              className={`p-4 rounded-xl border text-sm sm:text-base font-medium leading-relaxed ${
                tilt === 'benefits'
                  ? 'bg-[#22A06B]/25 border-[#22A06B] text-white'
                  : tilt === 'risks'
                    ? 'bg-[#D64545]/25 border-[#D64545] text-white'
                    : 'bg-white/15 border-[#B3E5FC]/50 text-[#E3F2FD]'
              }`}
            >
              {tilt === 'benefits'
                ? SMART_SCALE_DATA.benefitsNote[lang]
                : tilt === 'risks'
                  ? SMART_SCALE_DATA.risksNote[lang]
                  : SMART_SCALE_DATA.balancedNote[lang]}
            </div>

            <blockquote className="p-4 rounded-xl bg-[#061F4D]/80 border border-[#D9A441] text-[#FFE082] font-display font-bold text-sm sm:text-base text-center">
              «{SMART_SCALE_DATA.quote[lang]}»
            </blockquote>
          </div>
        </div>

        {/* Gold Padlock Protecting Personal Data on Dark Blue Background */}
        <div className="lg:col-span-4 rounded-3xl bg-[#061F4D] text-white p-6 sm:p-7 shadow-xl border-2 border-[#D9A441]/50 flex flex-col items-center justify-between text-center gap-5">
          <div>
            <h2 className="text-xl font-display font-extrabold text-[#FFE082]">
              {lang === 'ar' ? 'قفل حماية البيانات الشخصية' : 'Personal Data Protection Lock'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#B3E5FC]">
              {lang === 'ar'
                ? 'بياناتك الخاصة وأسرارك المهنية أمانة لا تُوضع في أدوات عامة.'
                : 'Your private records and secrets stay locked out of public AI tools.'}
            </p>
          </div>

          <svg viewBox="0 0 220 220" className="w-48 h-48" aria-label="Gold Privacy Padlock">
            <defs>
              <linearGradient id="lockGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF0B3" />
                <stop offset="50%" stopColor="#D9A441" />
                <stop offset="100%" stopColor="#9E7015" />
              </linearGradient>
            </defs>
            {/* Protective Rotating Circle Halo */}
            <motion.circle
              cx="110"
              cy="110"
              r="95"
              fill="#0D47A1"
              fillOpacity="0.45"
              stroke="#0288D1"
              strokeWidth="3"
              strokeDasharray="8 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '110px', originY: '110px' }}
            />
            <motion.circle
              cx="110"
              cy="110"
              r="82"
              fill="none"
              stroke="#D9A441"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.25, 0.65, 0.25] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '110px', originY: '110px' }}
            />
            {/* Shackle */}
            <motion.g
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M72 95 V68 C72 42 148 42 148 68 V95"
                fill="none"
                stroke="url(#lockGold)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Lock Body */}
              <rect x="52" y="92" width="116" height="92" rx="18" fill="url(#lockGold)" />
              <rect x="60" y="100" width="100" height="76" rx="12" fill="none" stroke="#FFF8DC" strokeOpacity="0.45" strokeWidth="2" />
              {/* Keyhole */}
              <circle cx="110" cy="128" r="12" fill="#061F4D" />
              <path d="M104 134 L116 134 L119 158 L101 158 Z" fill="#061F4D" />
            </motion.g>
          </svg>

          <div className="w-full p-3.5 rounded-xl bg-white/10 border border-[#B3E5FC]/30 text-xs text-[#E3F2FD] leading-relaxed">
            {lang === 'ar'
              ? 'تأكد دائمًا من إزالة الأسماء، أرقام الهواتف، الهويات، والمستندات السرية قبل أي إدخال.'
              : 'Always remove names, phone numbers, IDs, and confidential documents before prompting.'}
          </div>
        </div>
      </section>

      {/* 3. Four Interactive Do & Don't Cards */}
      <section
        data-a11y-section={lang === 'ar' ? 'بطاقات افعل ولا تفعل التفاعلية' : 'Interactive Do and Dont Cards'}
        className="space-y-5"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'بطاقات افعل ولا تفعل' : 'Do and Dont Cards'}
        />
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar' ? 'بطاقات «افعل ولا تفعل» التفاعلية' : 'Interactive Do & Don’t Cards'}
          </h2>
          <p className="text-sm text-[#222222] dark:text-[#DCE7F5] mt-1">
            {lang === 'ar'
              ? 'بدّل بين «افعل» و«لا تفعل» أو اعرضهما معًا لمقارنة السلوك المسؤول في كل موقف.'
              : 'Toggle between Do, Don’t, or Both to compare responsible practices in each scenario.'}
          </p>
        </div>

        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'بطاقات افعل ولا تفعل التفاعلية' : 'Interactive Do and Dont Cards'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {SMART_SCALE_DATA.doDontCards.map((card, cIdx) => {
            const mode = cardMode[card.id] || 'all';
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.45, delay: (cIdx % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] p-6 shadow-md space-y-4 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
                    {card.title[lang]}
                  </h3>
                  <div className="inline-flex rounded-lg bg-[#E3F2FD] dark:bg-[#102544] p-1 text-xs font-bold">
                    {(['all', 'do', 'dont'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setCardMode((prev) => ({ ...prev, [card.id]: m }))}
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                          mode === m
                            ? 'bg-[#0288D1] text-white'
                            : 'text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-white/70 dark:hover:bg-[#16325B]'
                        }`}
                      >
                        {m === 'all'
                          ? lang === 'ar'
                            ? 'الكل'
                            : 'Both'
                          : m === 'do'
                            ? lang === 'ar'
                              ? 'افعل'
                              : 'Do'
                            : lang === 'ar'
                              ? 'لا تفعل'
                              : "Don't"}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="popLayout">
                  {(mode === 'all' || mode === 'do') && (
                    <motion.div
                      key={`${card.id}-do`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="p-3.5 rounded-xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B]/40 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#22A06B] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                      <div className="text-sm text-[#222222] dark:text-[#E6EEF8]">
                        <strong className="text-[#22A06B] dark:text-[#4ADE80]">
                          {lang === 'ar' ? 'افعل: ' : 'Do: '}
                        </strong>
                        {card.doText[lang]}
                      </div>
                    </motion.div>
                  )}

                  {(mode === 'all' || mode === 'dont') && (
                    <motion.div
                      key={`${card.id}-dont`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="p-3.5 rounded-xl bg-[#D64545]/10 dark:bg-[#D64545]/15 border border-[#D64545]/40 flex items-start gap-2.5"
                    >
                      <XCircle className="w-5 h-5 text-[#D64545] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
                      <div className="text-sm text-[#222222] dark:text-[#E6EEF8]">
                        <strong className="text-[#D64545] dark:text-[#FCA5A5]">
                          {lang === 'ar' ? 'لا تفعل: ' : "Don't: "}
                        </strong>
                        {card.dontText[lang]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="p-3 rounded-xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441]/50 text-xs sm:text-sm text-[#222222] dark:text-[#F5ECD8]">
                  <strong className="text-[#0D47A1] dark:text-[#FFE082]">
                    {lang === 'ar' ? 'نقطة التحقق: ' : 'Verification Check: '}
                  </strong>
                  {card.checkNote[lang]}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <SectionVisualShowcase kind="smart-scale-rules" lang={lang} />

      {/* 4. Five Golden Rules */}
      <section
        data-a11y-section={lang === 'ar' ? 'القواعد الذهبية الخمس' : 'The Five Golden Rules'}
        className="relative rounded-3xl bg-[#FFF9EB] dark:bg-[#231C0D] border-2 border-[#D9A441] p-6 sm:p-8 shadow-md space-y-5"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'القواعد الذهبية الخمس' : 'The Five Golden Rules'}
        />
        <div className="flex items-center gap-2.5">
          <Award className="w-7 h-7 text-[#D9A441] animate-icon-pulse" />
          <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#FFE082]">
            {lang === 'ar' ? 'القواعد الذهبية الخمس' : 'The Five Golden Rules'}
          </h2>
        </div>

        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'القواعد الذهبية الخمس' : 'The Five Golden Rules'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {SMART_SCALE_DATA.goldenRules.map((rule, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="rounded-2xl bg-white dark:bg-[#141A29] border border-[#D9A441]/60 p-4 shadow-xs flex flex-col gap-2 transition-shadow hover:shadow-md"
            >
              <span className="w-8 h-8 rounded-full bg-[#D9A441] text-[#061F4D] font-display font-extrabold text-sm flex items-center justify-center tabular-nums">
                {idx + 1}
              </span>
              <p className="text-sm font-bold text-[#222222] dark:text-[#F5ECD8] leading-relaxed">{rule[lang]}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Pre-Publish 5-Question Checklist */}
      <section
        data-a11y-section={lang === 'ar' ? 'قائمة التحقق قبل النشر أو التسليم' : 'Pre-Publish and Pre-Submission Checklist'}
        className="relative rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#1E3A63] p-6 sm:p-8 shadow-xl space-y-6"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'قائمة التحقق قبل النشر' : 'Pre-Publish Checklist'}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
              {lang === 'ar' ? 'قائمة التحقق قبل النشر أو التسليم' : 'Pre-Publish & Pre-Submission Checklist'}
            </h2>
            <p className="text-sm text-[#222222] dark:text-[#DCE7F5] mt-1">
              {lang === 'ar'
                ? 'أجب بنعم أو لا عن الأسئلة الخمسة التالية لتقييم جاهزية المحتوى للنشر.'
                : 'Answer Yes or No to all five questions to evaluate whether your content is ready to publish.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setChecklist({
                'chk-1': null,
                'chk-2': null,
                'chk-3': null,
                'chk-4': null,
                'chk-5': null,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'إعادة تعيين' : 'Reset'}</span>
          </button>
        </div>

        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'أسئلة قائمة التحقق' : 'Checklist Questions'}
          className="space-y-3"
        >
          {SMART_SCALE_DATA.checklistQuestions.map((q, idx) => {
            const val = checklist[q.id];
            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span className="font-display font-bold text-sm sm:text-base text-[#0D47A1] dark:text-[#E3F2FD]">
                  {idx + 1}. {q[lang]}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setChecklist((p) => ({ ...p, [q.id]: 'yes' }))}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      val === 'yes'
                        ? 'bg-[#22A06B] text-white shadow'
                        : 'bg-white dark:bg-[#0A182E] text-[#22A06B] dark:text-[#4ADE80] border border-[#22A06B]/40 hover:bg-[#22A06B]/10'
                    }`}
                  >
                    {lang === 'ar' ? 'نعم' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChecklist((p) => ({ ...p, [q.id]: 'no' }))}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      val === 'no'
                        ? 'bg-[#D64545] text-white shadow'
                        : 'bg-white dark:bg-[#0A182E] text-[#D64545] dark:text-[#FCA5A5] border border-[#D64545]/40 hover:bg-[#D64545]/10'
                    }`}
                  >
                    {lang === 'ar' ? 'لا' : 'No'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Checklist Progress Bar */}
        <div className="w-full h-2 rounded-full bg-[#E3F2FD] dark:bg-[#102544] overflow-hidden">
          <motion.div
            animate={{ width: `${(answers.filter((v) => v !== null).length / answers.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className={`h-full rounded-full ${
              hasAnyNo
                ? 'bg-[#D64545]'
                : allYes
                  ? 'bg-[#22A06B]'
                  : 'bg-gradient-to-r from-[#0288D1] to-[#D9A441]'
            }`}
          />
        </div>

        {/* Checklist Result Banner */}
        <AnimatePresence>
          {hasAnyNo && (
            <motion.div
              key="checklist-warn"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="p-5 rounded-2xl bg-[#D64545] text-white flex items-start gap-3 shadow-lg"
            >
              <AlertOctagon className="w-7 h-7 shrink-0 mt-0.5" />
              <div>
                <div className="text-xl font-display font-extrabold">
                  {lang === 'ar' ? 'تحذير: لا تنشر' : 'Warning: Do Not Publish'}
                </div>
                <p className="text-sm text-white/95 mt-1">
                  {lang === 'ar'
                    ? 'وجود إجابة «لا» على أي سؤال يعني أن المحتوى لم يستوفِ شروط التحقق والأمان والخصوصية. راجع البنود الناقصة قبل النشر أو التسليم.'
                    : 'Answering "No" to any item means your content has not met accuracy, attribution, or privacy standards. Resolve missing checks before publishing.'}
                </p>
              </div>
            </motion.div>
          )}

          {!hasAnyNo && allYes && (
            <motion.div
              key="checklist-pass"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="p-5 rounded-2xl bg-[#22A06B] text-white flex items-start gap-3 shadow-lg"
            >
              <ShieldCheck className="w-7 h-7 shrink-0 mt-0.5" />
              <div>
                <div className="text-xl font-display font-extrabold">
                  {lang === 'ar'
                    ? 'اجتاز المحتوى قائمة المراجعة بنجاح'
                    : 'Content Passed the Pre-Publish Checklist'}
                </div>
                <p className="text-sm text-white/95 mt-1">
                  {lang === 'ar'
                    ? 'أحسنت! استوفى عملك معايير التحقق والصياغة الشخصية والشفافية وحماية الخصوصية، مع التذكير الدائم بأن المسؤولية النهائية تقع على المستخدم.'
                    : 'Well done! Your content meets verification, personal authorship, disclosure, and privacy standards—always remembering that final accountability rests with you.'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 6. Terms: Hallucination & Bias */}
      <section
        data-a11y-section={lang === 'ar' ? 'مصطلحات الهلوسة والتحيز' : 'Hallucination and Bias Terms'}
        className="relative grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'مصطلحات الهلوسة والتحيز' : 'Hallucination and Bias'}
        />
        {SMART_SCALE_DATA.terms.map((t) => (
          <div
            key={t.term}
            className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-sm flex items-start gap-3"
          >
            <ShieldAlert className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">{t.term}</h3>
              <p className="mt-1 text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                {lang === 'ar' ? t.ar : t.en}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* 7. Exact Verbatim Conclusion */}
      <section
        data-a11y-section={lang === 'ar' ? 'خاتمة الميزان الذكي' : 'Smart Scale Conclusion'}
        className="relative rounded-3xl bg-gradient-to-r from-[#0D47A1] to-[#0288D1] text-white p-6 sm:p-8 shadow-xl flex items-start gap-4"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'خاتمة الميزان الذكي' : 'Smart Scale Conclusion'}
        />
        <BookOpen className="w-7 h-7 text-[#FFE082] shrink-0 mt-1" />
        <div>
          <h2 className="font-display font-extrabold text-lg text-[#FFE082] mb-2">
            {lang === 'ar' ? 'خاتمة الميزان الذكي' : 'Smart Scale Conclusion'}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-white font-medium">
            {SMART_SCALE_DATA.closingVerbatim[lang]}
          </p>
        </div>
      </section>
    </div>
  );
};
