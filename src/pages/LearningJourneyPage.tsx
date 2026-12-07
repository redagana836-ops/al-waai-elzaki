import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Lang } from '../types';
import {
  GLOSSARY_TERMS,
  JOURNEY_QUIZ_QUESTIONS,
  LEARNING_JOURNEY_LESSONS,
} from '../data/otherData';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface LearningJourneyPageProps {
  lang: Lang;
  initialLessonIndex?: number;
}

const PRESET_SENTENCES = {
  ar: [
    'ذهبت الفتاة إلى البنك لإيداع الأموال',
    'ذهبت إلى المخبز واشتريت',
    'الذكاء الاصطناعي بين المعرفة والمسؤولية',
  ],
  en: [
    'The girl went to the bank to deposit money',
    'I went to the bakery and bought',
    'Artificial intelligence requires human oversight',
  ],
};

// Illustrative deterministic educational tokenizer (explicitly labeled as didactic simulation)
function tokenizeIllustrative(sentence: string): string[] {
  const cleaned = sentence.trim();
  if (!cleaned) return [];
  const rawParts = cleaned.split(/(\s+|[.,!?;:،؟])/).filter((p) => p.trim().length > 0);
  const tokens: string[] = [];
  for (const part of rawParts) {
    if (part.length > 7 && !/^[.,!?;:،؟]$/.test(part)) {
      const splitAt = Math.ceil(part.length * 0.55);
      tokens.push(part.slice(0, splitAt), `##${part.slice(splitAt)}`);
    } else {
      tokens.push(part);
    }
  }
  return tokens.slice(0, 14);
}

function getIllustrativeId(token: string): number {
  let hash = 1049;
  for (let i = 0; i < token.length; i++) {
    hash = (hash * 31 + token.charCodeAt(i)) % 49157;
  }
  return 1000 + hash;
}

function getNextTokenCandidates(sentence: string, lang: Lang) {
  const s = sentence.toLowerCase();
  if (s.includes('مخبز') || s.includes('bakery')) {
    return lang === 'ar'
      ? [
          { token: 'خبزًا', prob: 48 },
          { token: 'كعكًا', prob: 27 },
          { token: 'حلوى', prob: 16 },
          { token: 'فطائر', prob: 9 },
        ]
      : [
          { token: 'bread', prob: 49 },
          { token: 'cake', prob: 26 },
          { token: 'pastries', prob: 16 },
          { token: 'croissants', prob: 9 },
        ];
  }
  if (s.includes('بنك') || s.includes('bank')) {
    return lang === 'ar'
      ? [
          { token: 'بسرعة', prob: 36 },
          { token: 'صباحًا', prob: 29 },
          { token: 'بأمان', prob: 21 },
          { token: 'الآن', prob: 14 },
        ]
      : [
          { token: 'safely', prob: 38 },
          { token: 'early', prob: 27 },
          { token: 'yesterday', prob: 20 },
          { token: 'today', prob: 15 },
        ];
  }
  return lang === 'ar'
    ? [
        { token: 'بدقة', prob: 35 },
        { token: 'ووعي', prob: 31 },
        { token: 'أخلاقيًا', prob: 20 },
        { token: 'دائمًا', prob: 14 },
      ]
    : [
        { token: 'responsibly', prob: 39 },
        { token: 'accurately', prob: 28 },
        { token: 'safely', prob: 20 },
        { token: 'today', prob: 13 },
      ];
}

export const LearningJourneyPage: React.FC<LearningJourneyPageProps> = ({
  lang,
  initialLessonIndex = 0,
}) => {
  const clampLessonIndex = (idx: number) =>
    Number.isInteger(idx) && idx >= 0 && idx < LEARNING_JOURNEY_LESSONS.length ? idx : 0;

  const [lessonIdx, setLessonIdx] = useState<number>(() => {
    try {
      if (initialLessonIndex > 0 && initialLessonIndex < LEARNING_JOURNEY_LESSONS.length) {
        return clampLessonIndex(initialLessonIndex);
      }
      const saved = localStorage.getItem('waai_journey_lesson');
      const parsed = saved ? Number(saved) : 0;
      return clampLessonIndex(parsed);
    } catch {
      return clampLessonIndex(initialLessonIndex);
    }
  });

  useEffect(() => {
    if (
      typeof initialLessonIndex === 'number' &&
      Number.isInteger(initialLessonIndex) &&
      initialLessonIndex >= 0 &&
      initialLessonIndex < LEARNING_JOURNEY_LESSONS.length
    ) {
      setLessonIdx(initialLessonIndex);
    }
  }, [initialLessonIndex]);

  // Interactive Neural Network layer highlight state (Lesson 4)
  const [activeNeuron, setActiveNeuron] = useState<number>(1);

  // Interactive Token Lab state (Lesson 7)
  const [labText, setLabText] = useState<string>(PRESET_SENTENCES[lang][0]);
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number>(2);

  // Glossary state (Lesson 8)
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [openTermId, setOpenTermId] = useState<string>(GLOSSARY_TERMS[0].id);

  // Technical Quiz state (Lesson 9)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      localStorage.setItem('waai_journey_lesson', String(lessonIdx));
    } catch {
      // Ignore storage error
    }
  }, [lessonIdx]);

  useEffect(() => {
    setLabText(PRESET_SENTENCES[lang][0]);
    setSelectedTokenIdx(2);
  }, [lang]);

  const lesson = LEARNING_JOURNEY_LESSONS[lessonIdx];
  const progressPct = Math.round(((lessonIdx + 1) / LEARNING_JOURNEY_LESSONS.length) * 100);

  const tokens = useMemo(() => tokenizeIllustrative(labText), [labText]);
  const nextCandidates = useMemo(() => getNextTokenCandidates(labText, lang), [labText, lang]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (t) =>
        t.termEn.toLowerCase().includes(q) ||
        t.termAr.toLowerCase().includes(q) ||
        t.definition[lang].toLowerCase().includes(q)
    );
  }, [glossaryQuery, lang]);

  const quizScore = JOURNEY_QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (quizAnswers[q.id] === q.correctKey ? 1 : 0),
    0
  );
  const allQuizAnswered = JOURNEY_QUIZ_QUESTIONS.every((q) => Boolean(quizAnswers[q.id]));

  const PrevIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Compute illustrative attention affinity between selected token and others
  const getAttentionWeight = (idx: number) => {
    if (tokens.length === 0) return 0;
    const safeSel = Math.min(selectedTokenIdx, tokens.length - 1);
    if (idx === safeSel) return 100;
    const current = (tokens[safeSel] || '').toLowerCase();
    const other = (tokens[idx] || '').toLowerCase();
    if (
      (current.includes('بنك') || current.includes('bank')) &&
      (other.includes('إيداع') || other.includes('أموال') || other.includes('deposit') || other.includes('money'))
    ) {
      return 88;
    }
    const dist = Math.abs(idx - safeSel);
    return Math.max(18, 65 - dist * 14);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Banner */}
      <motion.section
        data-a11y-section={lang === 'ar' ? 'الرحلة التعليمية التفاعلية' : 'Interactive Learning Journey'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch animate-gradient-flow"
      >
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
        />
        <div className="relative z-10 lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center space-y-4">
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الرحلة التعليمية' : 'Learning Journey'} />
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFE082]">
            <Compass className="w-4 h-4 animate-icon-pulse" />
            <span>{lang === 'ar' ? 'الرحلة التعليمية التفاعلية (9 محطات)' : 'Interactive Learning Journey (9 Modules)'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold">
            {lang === 'ar'
              ? 'رحلة داخل عالم الذكاء الاصطناعي: من الفكرة إلى النماذج اللغوية الكبيرة'
              : 'Journey Inside AI: From First Ideas to Large Language Models'}
          </h1>

          {/* Progress Indicator */}
          <div className="space-y-1.5 pt-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#E3F2FD] tabular-nums">
              <span>
                {lang === 'ar'
                  ? `المحطة ${lessonIdx + 1} من ${LEARNING_JOURNEY_LESSONS.length}: ${lesson.title.ar}`
                  : `Module ${lessonIdx + 1} of ${LEARNING_JOURNEY_LESSONS.length}: ${lesson.title.en}`}
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-white/20 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#FFE082] to-[#D9A441] rounded-full"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-[#082B66]">
          <SiteAnimatedImage
            theme="journey"
            alt={lang === 'ar' ? 'الرحلة التعليمية' : 'AI Learning Journey'}
          />
        </div>
      </motion.section>

      {/* 9-Lesson Stepper Tabs */}
      <nav
        aria-label={lang === 'ar' ? 'محطات الرحلة التعليمية' : 'Journey Steps'}
        data-skip-target="true"
        data-skip-group="true"
        data-a11y-section={lang === 'ar' ? 'قائمة محطات الرحلة التسع' : 'Nine Learning Modules List'}
        className="flex flex-wrap gap-2"
      >
        {LEARNING_JOURNEY_LESSONS.map((l, idx) => (
          <motion.button
            key={l.id}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setLessonIdx(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer tabular-nums ${
              idx === lessonIdx
                ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white shadow-md ring-2 ring-[#0288D1]/30 dark:ring-[#38BDF8]/40'
                : 'bg-white dark:bg-[#0D1E38] hover:bg-[#E3F2FD] dark:hover:bg-[#142B4F] text-[#0D47A1] dark:text-[#7DD3FC] border border-[#B3E5FC] dark:border-[#1E3A63]'
            }`}
          >
            {idx + 1}. {l.title[lang]}
          </motion.button>
        ))}
      </nav>

      {/* Main Lesson Card */}
      <AnimatePresence mode="wait">
      <motion.article
        key={lesson.id}
        data-skip-target="true"
        data-a11y-section={lesson.title[lang]}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 shadow-lg space-y-8 transition-colors"
      >
        <div>
          <SkipSectionButton lang={lang} sectionName={lesson.title[lang]} />
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
            {lesson.index + 1}. {lesson.title[lang]}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#0288D1] dark:text-[#38BDF8] font-semibold">
            {lesson.subtitle[lang]}
          </p>
        </div>

        {/* Prose Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lesson.sections.map((sec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`p-5 rounded-2xl bg-[#F4FAFF] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-2 ${
                lesson.sections.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="font-display font-bold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">{sec.heading[lang]}</h3>
              <p className="text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{sec.body[lang]}</p>
            </motion.div>
          ))}
        </div>

        {/* Distinct Diagram / Interactive Component Per Lesson */}
        {lesson.diagramType === 'mindmap' && (
          <div className="rounded-2xl bg-[#061F4D] text-white p-6 space-y-4">
            <h3 className="font-display font-bold text-lg text-[#FFE082]">
              {lang === 'ar'
                ? 'الخريطة الذهنية: علاقات الاحتواء والتخصص'
                : 'Mind Map: Containment & Specialization Relationships'}
            </h3>
            <div className="flex justify-center">
              <svg viewBox="0 0 680 340" className="w-full max-w-3xl h-auto">
                {/* Outer Ring: AI */}
                <rect x="20" y="16" width="640" height="308" rx="28" fill="#0D47A1" stroke="#00B0FF" strokeWidth="3" />
                <text x="340" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">
                  {lang === 'ar' ? 'الذكاء الاصطناعي (AI) — المجال الأوسع' : 'Artificial Intelligence (AI) — Broadest Field'}
                </text>

                {/* ML */}
                <rect x="55" y="64" width="570" height="240" rx="22" fill="#0277BD" stroke="#B3E5FC" strokeWidth="2.5" />
                <text x="340" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold">
                  {lang === 'ar' ? 'تعلم الآلة (Machine Learning) — فرع من AI' : 'Machine Learning — Subfield of AI'}
                </text>

                {/* DL */}
                <rect x="92" y="108" width="496" height="178" rx="18" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
                <text x="340" y="134" textAnchor="middle" fill="#FFE082" fontSize="14" fontWeight="bold">
                  {lang === 'ar' ? 'التعلم العميق (Deep Learning) — يعتمد غالبًا على الشبكات العصبية' : 'Deep Learning — Typically Uses Neural Networks'}
                </text>

                {/* Transformer -> LLMs -> ChatGPT */}
                <rect x="120" y="154" width="135" height="62" rx="12" fill="#FFFFFF" />
                <text x="187" y="180" textAnchor="middle" fill="#0D47A1" fontSize="13" fontWeight="bold">Transformer</text>
                <text x="187" y="200" textAnchor="middle" fill="#0288D1" fontSize="11">
                  {lang === 'ar' ? 'معمارية هندسية' : 'Architecture'}
                </text>

                <line x1="255" y1="185" x2="285" y2="185" stroke="#FFE082" strokeWidth="3" />

                <rect x="285" y="154" width="135" height="62" rx="12" fill="#FFFFFF" />
                <text x="352" y="180" textAnchor="middle" fill="#0D47A1" fontSize="13" fontWeight="bold">LLMs (GPT)</text>
                <text x="352" y="200" textAnchor="middle" fill="#0288D1" fontSize="11">
                  {lang === 'ar' ? 'نماذج لغوية كبيرة' : 'Language Models'}
                </text>

                <line x1="420" y1="185" x2="450" y2="185" stroke="#FFE082" strokeWidth="3" />

                <rect x="450" y="154" width="120" height="62" rx="12" fill="#D9A441" />
                <text x="510" y="180" textAnchor="middle" fill="#061F4D" fontSize="13" fontWeight="bold">ChatGPT</text>
                <text x="510" y="200" textAnchor="middle" fill="#061F4D" fontSize="11">
                  {lang === 'ar' ? 'تطبيق محادثة' : 'Chat App'}
                </text>

                <text x="340" y="262" textAnchor="middle" fill="#E3F2FD" fontSize="12">
                  {lang === 'ar'
                    ? 'ملاحظة علمية: هذه العلاقات علاقات احتواء وتخصص وليست بالضرورة تسلسلًا تنفيذيًا مباشرًا.'
                    : 'Note: These represent containment and specialization—not necessarily a direct runtime sequence.'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {lesson.diagramType === 'ai-scope' && (
          <div className="rounded-2xl bg-[#E3F2FD] dark:bg-[#08152B] border border-[#0288D1] dark:border-[#1E3A63] p-6">
            <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-4">
              {lang === 'ar'
                ? 'مقارنة مرئية: الأنظمة القائمة على القواعد مقابل الأنظمة الإحصائية المتعلمة'
                : 'Visual Comparison: Rule-Based AI vs. Learning AI Systems'}
            </h3>
            <svg viewBox="0 0 680 210" className="w-full max-w-3xl mx-auto h-auto">
              <rect x="20" y="20" width="300" height="170" rx="16" fill="#FFFFFF" stroke="#0288D1" strokeWidth="2.5" />
              <text x="170" y="52" textAnchor="middle" fill="#0D47A1" fontSize="15" fontWeight="bold">
                {lang === 'ar' ? 'أنظمة القواعد الصريحة (Classical)' : 'Rule-Based Systems'}
              </text>
              <rect x="55" y="75" width="230" height="36" rx="8" fill="#E3F2FD" />
              <text x="170" y="98" textAnchor="middle" fill="#222222" fontSize="12">IF Temp &gt; 38°C THEN Alert</text>
              <text x="170" y="148" textAnchor="middle" fill="#0288D1" fontSize="12">
                {lang === 'ar' ? 'يكتب الإنسان كل قاعدة يدويًا' : 'Humans code every rule explicitly'}
              </text>

              <rect x="360" y="20" width="300" height="170" rx="16" fill="#0D47A1" />
              <text x="510" y="52" textAnchor="middle" fill="#FFE082" fontSize="15" fontWeight="bold">
                {lang === 'ar' ? 'أنظمة التعلم الإحصائي (Modern AI)' : 'Statistical Learning AI'}
              </text>
              <rect x="395" y="75" width="230" height="36" rx="8" fill="#0288D1" />
              <text x="510" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12">Data + Patterns → Probability</text>
              <text x="510" y="148" textAnchor="middle" fill="#E3F2FD" fontSize="12">
                {lang === 'ar' ? 'يستخلص النموذج الأنماط من الأمثلة' : 'Model infers patterns from examples'}
              </text>
            </svg>
          </div>
        )}

        {lesson.diagramType === 'ml-pipeline' && (
          <div className="rounded-2xl bg-[#E3F2FD] dark:bg-[#08152B] border border-[#0288D1] dark:border-[#1E3A63] p-6">
            <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-4">
              {lang === 'ar' ? 'مسار تعلم الآلة من البيانات إلى التوقع' : 'Machine Learning Pipeline: Data to Prediction'}
            </h3>
            <svg viewBox="0 0 700 170" className="w-full max-w-3xl mx-auto h-auto">
              {[
                { x: 20, labelAr: '1. بيانات التدريب', labelEn: '1. Training Data', bg: '#0D47A1' },
                { x: 190, labelAr: '2. استخلاص الأنماط', labelEn: '2. Pattern Learning', bg: '#0288D1' },
                { x: 360, labelAr: '3. نموذج مُدرَّب', labelEn: '3. Trained Model', bg: '#0091EA' },
                { x: 530, labelAr: '4. توقع ومراجعة', labelEn: '4. Predict & Audit', bg: '#22A06B' },
              ].map((step, i) => (
                <g key={i}>
                  <rect x={step.x} y="40" width="145" height="82" rx="14" fill={step.bg} />
                  <text x={step.x + 72} y="86" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">
                    {lang === 'ar' ? step.labelAr : step.labelEn}
                  </text>
                  {i < 3 && (
                    <path d={`M${step.x + 148} 81 L${step.x + 168} 81`} className="stroke-[#0D47A1] dark:stroke-[#7DD3FC]" strokeWidth="3" markerEnd="url(#arrow)" />
                  )}
                </g>
              ))}
            </svg>
          </div>
        )}

        {lesson.diagramType === 'neural-net' && (
          <div className="rounded-2xl bg-[#061F4D] text-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display font-bold text-lg text-[#FFE082]">
                {lang === 'ar'
                  ? 'رسم تفاعلي للشبكة العصبية الاصطناعية (اضغط على طبقة)'
                  : 'Interactive Neural Network Diagram (Click a Layer)'}
              </h3>
              <div className="flex gap-2 text-xs">
                {[
                  { id: 0, ar: 'طبقة الإدخال', en: 'Input Layer' },
                  { id: 1, ar: 'الطبقات المخفية', en: 'Hidden Layers' },
                  { id: 2, ar: 'طبقة الإخراج', en: 'Output Layer' },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setActiveNeuron(btn.id)}
                    className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                      activeNeuron === btn.id ? 'bg-[#D9A441] text-[#061F4D]' : 'bg-white/15 text-white'
                    }`}
                  >
                    {btn[lang]}
                  </button>
                ))}
              </div>
            </div>

            <svg viewBox="0 0 640 240" className="w-full max-w-2xl mx-auto h-auto">
              {/* Connections */}
              {[60, 120, 180].map((y1) =>
                [45, 95, 145, 195].map((y2) => (
                  <motion.line
                    key={`l1-${y1}-${y2}`}
                    x1="120"
                    y1={y1}
                    x2="265"
                    y2={y2}
                    stroke={activeNeuron === 1 || activeNeuron === 0 ? '#FFE082' : '#0288D1'}
                    strokeOpacity={activeNeuron === 1 ? 0.8 : 0.4}
                    strokeWidth={activeNeuron === 1 ? '2.4' : '2'}
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                  />
                ))
              )}
              {[45, 95, 145, 195].map((y1) =>
                [45, 95, 145, 195].map((y2) => (
                  <motion.line
                    key={`l2-${y1}-${y2}`}
                    x1="265"
                    y1={y1}
                    x2="405"
                    y2={y2}
                    stroke={activeNeuron === 1 ? '#00B0FF' : '#0288D1'}
                    strokeOpacity={activeNeuron === 1 ? 0.75 : 0.45}
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 0.3 }}
                  />
                ))
              )}
              {[45, 95, 145, 195].map((y1) =>
                [85, 155].map((y2) => (
                  <motion.line
                    key={`l3-${y1}-${y2}`}
                    x1="405"
                    y1={y1}
                    x2="535"
                    y2={y2}
                    stroke={activeNeuron === 2 ? '#22A06B' : '#0288D1'}
                    strokeOpacity={activeNeuron === 2 ? 0.9 : 0.45}
                    strokeWidth={activeNeuron === 2 ? '2.5' : '2'}
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ duration: 2.0, repeat: Infinity, ease: 'linear', delay: 0.6 }}
                  />
                ))
              )}

              {/* Nodes */}
              {[60, 120, 180].map((y, i) => (
                <motion.circle
                  key={`in-${i}`}
                  cx="120"
                  cy={y}
                  r="16"
                  fill={activeNeuron === 0 ? '#D9A441' : '#0288D1'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  animate={activeNeuron === 0 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
              {[45, 95, 145, 195].map((y, i) => (
                <motion.circle
                  key={`h1-${i}`}
                  cx="265"
                  cy={y}
                  r="15"
                  fill={activeNeuron === 1 ? '#00B0FF' : '#0D47A1'}
                  stroke="#B3E5FC"
                  strokeWidth="2.5"
                  animate={activeNeuron === 1 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
              {[45, 95, 145, 195].map((y, i) => (
                <motion.circle
                  key={`h2-${i}`}
                  cx="405"
                  cy={y}
                  r="15"
                  fill={activeNeuron === 1 ? '#00B0FF' : '#0D47A1'}
                  stroke="#B3E5FC"
                  strokeWidth="2.5"
                  animate={activeNeuron === 1 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 + 0.3 }}
                />
              ))}
              {[85, 155].map((y, i) => (
                <motion.circle
                  key={`out-${i}`}
                  cx="535"
                  cy={y}
                  r="18"
                  fill={activeNeuron === 2 ? '#22A06B' : '#0288D1'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  animate={activeNeuron === 2 ? { scale: [1, 1.14, 1] } : { scale: 1 }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
                />
              ))}

              <text x="120" y="228" textAnchor="middle" fill="#B3E5FC" fontSize="12">Input</text>
              <text x="335" y="228" textAnchor="middle" fill="#B3E5FC" fontSize="12">Hidden Layers (Weights)</text>
              <text x="535" y="228" textAnchor="middle" fill="#B3E5FC" fontSize="12">Output</text>
            </svg>
          </div>
        )}

        {lesson.diagramType === 'transformer' && (
          <div className="rounded-2xl bg-[#E3F2FD] dark:bg-[#08152B] border-2 border-[#0288D1] dark:border-[#1E3A63] p-6 space-y-4">
            <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-lg">
              {lang === 'ar'
                ? 'آلية الانتباه (Attention) في مثال: «ذهبت الفتاة إلى البنك لإيداع الأموال»'
                : 'Self-Attention Example: "The girl went to the bank to deposit money"'}
            </h3>
            <svg viewBox="0 0 680 185" className="w-full max-w-3xl mx-auto h-auto">
              {/* Attention Arcs from Bank to Deposit & Money */}
              <motion.path
                d="M295 110 Q380 25 465 110"
                fill="none"
                stroke="#D9A441"
                strokeWidth="4"
                strokeDasharray="10 6"
                animate={{ strokeDashoffset: [32, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M295 110 Q445 10 595 110"
                fill="none"
                stroke="#22A06B"
                strokeWidth="3.5"
                strokeDasharray="10 6"
                animate={{ strokeDashoffset: [32, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M295 110 Q210 60 125 110"
                fill="none"
                stroke="#0288D1"
                strokeWidth="2"
                strokeDasharray="4 4"
                animate={{ strokeDashoffset: [0, 16] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              />

              {(lang === 'ar'
                ? ['ذهبت', 'الفتاة', 'إلى', 'البنك', 'لإيداع', 'الأموال']
                : ['The girl', 'went', 'to the', 'bank', 'to deposit', 'money']
              ).map((word, idx) => {
                const x = 60 + idx * 106;
                const isFocus = idx === 3;
                const isTarget = idx === 4 || idx === 5;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="110"
                      width="92"
                      height="42"
                      rx="10"
                      fill={isFocus ? '#0D47A1' : isTarget ? '#22A06B' : '#FFFFFF'}
                      stroke="#0288D1"
                      strokeWidth="2"
                    />
                    <text
                      x={x + 46}
                      y="136"
                      textAnchor="middle"
                      fill={isFocus || isTarget ? '#FFFFFF' : '#0D47A1'}
                      fontSize="13"
                      fontWeight="bold"
                    >
                      {word}
                    </text>
                  </g>
                );
              })}
              <text x="380" y="34" textAnchor="middle" className="fill-[#0D47A1] dark:fill-[#FFE082]" fontSize="11" fontWeight="bold">
                {lang === 'ar' ? 'وزن انتباه مرتفع (يرجح البنك المالي)' : 'High Attention Weight (Financial Bank)'}
              </text>
            </svg>
          </div>
        )}

        {lesson.diagramType === 'llm-scale' && (
          <div className="rounded-2xl bg-white dark:bg-[#08152B] border-2 border-[#0288D1] dark:border-[#1E3A63] p-6 space-y-4">
            <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-lg">
              {lang === 'ar'
                ? 'مثال التنبؤ الاحتمالي: «ذهبت إلى المخبز واشتريت...»'
                : 'Probabilistic Next-Token Example: "I went to the bakery and bought..."'}
            </h3>
            <div className="space-y-3 max-w-xl">
              {(lang === 'ar'
                ? [
                    { word: 'خبزًا', pct: 48, color: '#1E88E5' },
                    { word: 'كعكًا', pct: 27, color: '#0288D1' },
                    { word: 'حلوى', pct: 16, color: '#0091EA' },
                    { word: 'فطائر', pct: 9, color: '#22A06B' },
                  ]
                : [
                    { word: 'bread', pct: 49, color: '#1E88E5' },
                    { word: 'cake', pct: 26, color: '#0288D1' },
                    { word: 'pastries', pct: 16, color: '#0091EA' },
                    { word: 'croissants', pct: 9, color: '#22A06B' },
                  ]
              ).map((cand, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-sm font-bold text-[#222222] dark:text-[#E6EEF8] tabular-nums">
                    <span>{cand.word}</span>
                    <span>{cand.pct}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#E3F2FD] dark:bg-[#102544] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cand.pct * 1.8}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cand.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lesson 7: Interactive 5-Stage Token Pipeline & "رحلة كلمة داخل الذكاء الاصطناعي" */}
        {lesson.diagramType === 'token-lab' && (
          <div className="space-y-6">
            {/* Pipeline Diagram */}
            <div className="rounded-2xl bg-[#0D47A1] text-white p-5 overflow-x-auto">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs">
                {[
                  { title: '1. Tokenization', descAr: 'تقسيم النص إلى رموز', descEn: 'Split text into tokens' },
                  { title: '2. Token IDs', descAr: 'تحويل الرموز لأرقام Vocabulary', descEn: 'Map to vocabulary IDs' },
                  { title: '3. Embeddings', descAr: 'متجهات رقمية + الموضع', descEn: 'Vectors + positional info' },
                  { title: '4. Transformer Layers', descAr: 'Attention + FFN + Residual + Norm', descEn: 'Attention + FFN + Norm' },
                  { title: '5. Next Token', descAr: 'توقع الرمز التالي احتماليًا', descEn: 'Predict next token odds' },
                ].map((st, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/10 border border-[#B3E5FC]/40">
                    <div className="font-display font-bold text-[#FFE082]">{st.title}</div>
                    <div className="mt-1 text-[#E3F2FD]">{lang === 'ar' ? st.descAr : st.descEn}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Lab */}
            <div className="rounded-2xl bg-[#F4FAFF] dark:bg-[#08152B] border-2 border-[#0288D1] dark:border-[#1E3A63] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8]" />
                  <span>
                    {lang === 'ar'
                      ? 'تجربة تفاعلية: رحلة كلمة داخل الذكاء الاصطناعي'
                      : 'Interactive Lab: A Word’s Journey Inside AI'}
                  </span>
                </h3>
              </div>

              {/* Explicit educational disclaimer */}
              <div className="p-3.5 rounded-xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] flex items-start gap-2.5 text-xs sm:text-sm text-[#222222] dark:text-[#F5ECD8]">
                <Info className="w-5 h-5 text-[#D9A441] shrink-0 mt-0.5" />
                <span>
                  {lang === 'ar'
                    ? 'تنويه علمي: هذه النتائج تعليمية افتراضية لتقريب فكرة عمل التقطيع والتمثيل والانتباه، وليست ناتجًا فعليًا من نموذج لغوي أو Tokenizer حقيقي.'
                    : 'Educational Notice: These outputs are illustrative didactic simulations demonstrating tokenization, embeddings, and attention—not live output from a real production LLM.'}
                </span>
              </div>

              {/* Sentence Input & Presets */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
                  {lang === 'ar' ? 'اكتب جملة أو اختر مثالًا جاهزًا:' : 'Enter a sentence or pick a preset:'}
                </label>
                <input
                  type="text"
                  value={labText}
                  onChange={(e) => {
                    setLabText(e.target.value);
                    setSelectedTokenIdx(0);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm sm:text-base font-medium text-[#222222] dark:text-[#E6EEF8]"
                />
                <div className="flex flex-wrap gap-2">
                  {PRESET_SENTENCES[lang].map((preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setLabText(preset);
                        setSelectedTokenIdx(Math.min(3, preset.split(' ').length - 1));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D1E38] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#7DD3FC] hover:text-white dark:hover:text-white border border-[#B3E5FC] dark:border-[#1E3A63] text-xs font-bold transition-colors cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {tokens.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Stage 1 & 2: Tokens + Token IDs */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      {lang === 'ar' ? '1 و2: الرموز (Tokens) والمعرفات الرقمية (Token IDs)' : '1 & 2: Tokens & Illustrative Token IDs'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {tokens.map((tok, i) => {
                        const isSel = i === Math.min(selectedTokenIdx, tokens.length - 1);
                        return (
                          <motion.button
                            key={`${tok}-${i}`}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedTokenIdx(i)}
                            className={`px-3 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                              isSel
                                ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white border-[#0D47A1] dark:border-[#38BDF8] shadow'
                                : 'bg-[#F4FAFF] dark:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8]'
                            }`}
                          >
                            <div className="text-sm font-bold">{tok}</div>
                            <div className="text-[11px] font-mono opacity-80 tabular-nums">
                              ID: {getIllustrativeId(tok)}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stage 3: Embeddings Idea */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      {lang === 'ar'
                        ? `3: فكرة التضمين المتجهي (Embeddings) للرمز «${tokens[Math.min(selectedTokenIdx, tokens.length - 1)]}»`
                        : `3: Illustrative Embedding Vector for "${tokens[Math.min(selectedTokenIdx, tokens.length - 1)]}"`}
                    </h4>
                    <div className="grid grid-cols-6 gap-2 items-end h-20 pt-2">
                      {[0, 1, 2, 3, 4, 5].map((dim) => {
                        const tok = tokens[Math.min(selectedTokenIdx, tokens.length - 1)] || '';
                        const val = (((tok.charCodeAt(0) || 65) * (dim + 3) + selectedTokenIdx * 17) % 85) + 15;
                        return (
                          <div key={dim} className="flex flex-col items-center gap-1 h-full justify-end">
                            <motion.div
                              className="w-full rounded-t-md bg-gradient-to-t from-[#0D47A1] to-[#00B0FF]"
                              animate={{ height: `${val}%` }}
                              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                            />
                            <span className="text-[10px] font-mono text-[#0D47A1] dark:text-[#7DD3FC] tabular-nums">
                              d{dim + 1}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-xs text-[#222222] dark:text-[#DCE7F5]">
                      {lang === 'ar'
                        ? `مضافًا إليه ترميز الموضع داخل الجملة: الموضع #${Math.min(selectedTokenIdx, tokens.length - 1) + 1}`
                        : `Combined with Positional Encoding: Position #${Math.min(selectedTokenIdx, tokens.length - 1) + 1}`}
                    </p>
                  </div>

                  {/* Stage 4: Simplified Attention Links */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      {lang === 'ar'
                        ? '4: علاقات الانتباه المبسطة (Attention) مع باقي الكلمات'
                        : '4: Simplified Attention Weights Across Context'}
                    </h4>
                    <div className="space-y-2">
                      {tokens.map((tok, i) => {
                        const w = getAttentionWeight(i);
                        return (
                          <div key={i} className="flex items-center gap-2 text-xs">
                            <span className="w-20 truncate font-bold text-[#0D47A1] dark:text-[#7DD3FC]">{tok}</span>
                            <div className="flex-1 h-2.5 rounded-full bg-[#E3F2FD] dark:bg-[#102544] overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-[#D9A441]"
                                animate={{ width: `${w}%` }}
                                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                              />
                            </div>
                            <span className="w-10 text-end font-mono tabular-nums text-[#222222] dark:text-[#DCE7F5]">{w}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stage 5: Next Token Probabilities */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      {lang === 'ar'
                        ? '5: احتمالات الرمز التالي (Next Token Prediction)'
                        : '5: Illustrative Next-Token Probabilities'}
                    </h4>
                    <div className="space-y-2">
                      {nextCandidates.map((cand, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <span className="w-24 font-bold text-[#0D47A1] dark:text-[#7DD3FC]">{cand.token}</span>
                          <div className="flex-1 h-2.5 rounded-full bg-[#E3F2FD] dark:bg-[#102544] overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-[#22A06B]"
                              animate={{ width: `${cand.prob * 1.8}%` }}
                              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                            />
                          </div>
                          <span className="w-10 text-end font-mono tabular-nums text-[#222222] dark:text-[#DCE7F5]">{cand.prob}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Lesson 8: 18 Clickable Glossary Term Cards */}
        {lesson.diagramType === 'glossary' && (
          <div className="space-y-5">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث في المصطلحات الـ 18...' : 'Filter the 18 terms...'}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8]"
              />
            </div>

            <div
              data-skip-group="true"
              data-a11y-section={lang === 'ar' ? 'قاموس المصطلحات العلمية الـ 18' : '18-Term Scientific Glossary'}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredGlossary.map((term) => {
                const isOpen = openTermId === term.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() => setOpenTermId(isOpen ? '' : term.id)}
                    className={`p-4 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                      isOpen
                        ? 'bg-[#E3F2FD] dark:bg-[#102544] border-[#0288D1] dark:border-[#38BDF8] shadow-md'
                        : 'bg-white dark:bg-[#0A182E] border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8]'
                    }`}
                  >
                    <div className="font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD] text-base">
                      {term.termEn}
                    </div>
                    <div className="text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mt-0.5">{term.termAr}</div>
                    <p className="mt-2 text-xs sm:text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
                      {term.definition[lang]}
                    </p>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pt-2 border-t border-[#B3E5FC] dark:border-[#1E3A63] text-xs text-[#0D47A1] dark:text-[#7DD3FC] font-semibold">
                            <span>{lang === 'ar' ? 'مثال سريع: ' : 'Quick Example: '}</span>
                            {term.example[lang]}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Lesson 9: Technical 5-Question Quiz */}
        {lesson.diagramType === 'journey-quiz' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] tabular-nums">
                {lang === 'ar'
                  ? `النتيجة الحالية: ${quizScore} / ${JOURNEY_QUIZ_QUESTIONS.length}`
                  : `Current Score: ${quizScore} / ${JOURNEY_QUIZ_QUESTIONS.length}`}
              </div>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16345E] text-[#0D47A1] dark:text-[#7DD3FC] text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إعادة الاختبار' : 'Reset Quiz'}</span>
              </button>
            </div>

            {JOURNEY_QUIZ_QUESTIONS.map((q, qIdx) => {
              const picked = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-3"
                >
                  <h3 className="font-display font-bold text-[#0D47A1] dark:text-[#E3F2FD]">
                    {qIdx + 1}. {q.question[lang]}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const isSel = picked === opt.key;
                      const isCorr = opt.key === q.correctKey;
                      let style = 'bg-white dark:bg-[#0D1E38] border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] text-[#222222] dark:text-[#E6EEF8]';
                      if (picked) {
                        if (isCorr) style = 'bg-[#22A06B]/15 dark:bg-[#22A06B]/20 border-[#22A06B] text-[#222222] dark:text-[#E6EEF8]';
                        else if (isSel) style = 'bg-[#D64545]/15 dark:bg-[#D64545]/20 border-[#D64545] text-[#222222] dark:text-[#E6EEF8]';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={Boolean(picked)}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                          }
                          className={`p-3 rounded-xl border-2 text-start text-xs sm:text-sm flex items-start gap-2 ${
                            picked ? 'cursor-default' : 'cursor-pointer'
                          } ${style}`}
                        >
                          <span className="font-bold text-[#0D47A1] dark:text-[#7DD3FC]">{opt.key}.</span>
                          <span className="flex-1">{opt.text[lang]}</span>
                          {picked && isCorr && (
                            <CheckCircle2 className="w-4 h-4 text-[#22A06B] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                          )}
                          {picked && isSel && !isCorr && (
                            <XCircle className="w-4 h-4 text-[#D64545] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence>
                    {picked && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="p-3 rounded-xl bg-white dark:bg-[#0D1E38] border border-[#22A06B]/40 text-xs sm:text-sm text-[#222222] dark:text-[#DCE7F5]"
                      >
                        <strong className="text-[#22A06B] dark:text-[#4ADE80]">
                          {lang === 'ar' ? 'الشرح العلمي: ' : 'Explanation: '}
                        </strong>
                        {q.explanation[lang]}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <AnimatePresence>
              {allQuizAnswered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="p-5 rounded-2xl bg-gradient-to-r from-[#0D47A1] to-[#0288D1] text-white text-center space-y-2 shadow-lg"
                >
                  <div className="text-2xl font-display font-extrabold tabular-nums">
                    {quizScore} / {JOURNEY_QUIZ_QUESTIONS.length}
                  </div>
                  <p className="text-sm text-[#E3F2FD]">
                    {quizScore >= 4
                      ? lang === 'ar'
                        ? 'أحسنت! أتقنت المفاهيم الأساسية لمعمارية الذكاء الاصطناعي والنماذج اللغوية.'
                        : 'Great work! You have mastered the core concepts of AI architectures and LLMs.'
                      : lang === 'ar'
                        ? 'يمكنك مراجعة محطات الخريطة الذهنية وTransformer ورحلة النص لترسيخ المفاهيم.'
                        : 'Review the Mind Map, Transformer, and Token Pipeline modules to strengthen your score.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Key Takeaway */}
        <div className="p-4 rounded-2xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] text-sm font-bold text-[#0D47A1] dark:text-[#FFE082]">
          <span className="text-[#D9A441]">{lang === 'ar' ? 'الخلاصة العلمية: ' : 'Key Takeaway: '}</span>
          <span className="text-[#222222] dark:text-[#F5ECD8]">{lesson.keyTakeaway[lang]}</span>
        </div>

        {/* Previous / Next Navigation */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
          <motion.button
            type="button"
            whileHover={{ x: lang === 'ar' ? 2 : -2 }}
            whileTap={{ scale: 0.97 }}
            disabled={lessonIdx === 0}
            onClick={() => setLessonIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16345E] disabled:opacity-40 text-[#0D47A1] dark:text-[#7DD3FC] font-bold text-sm transition-colors cursor-pointer"
          >
            <PrevIcon className="w-4 h-4" />
            <span>{lang === 'ar' ? 'المحطة السابقة' : 'Previous Module'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ x: lang === 'ar' ? -2 : 2 }}
            whileTap={{ scale: 0.97 }}
            disabled={lessonIdx === LEARNING_JOURNEY_LESSONS.length - 1}
            onClick={() =>
              setLessonIdx((i) => Math.min(LEARNING_JOURNEY_LESSONS.length - 1, i + 1))
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 disabled:opacity-40 text-white font-bold text-sm transition-opacity cursor-pointer animate-btn-glow"
          >
            <span>{lang === 'ar' ? 'المحطة التالية' : 'Next Module'}</span>
            <NextIcon className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.article>
      </AnimatePresence>

      <SectionVisualShowcase kind="journey-roadmap" lang={lang} />
    </div>
  );
};
