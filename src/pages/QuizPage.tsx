import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { ETHICS_QUIZ_QUESTIONS } from '../data/otherData';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface QuizPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ lang, onNavigate }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedKey, setSelectedKey] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const q = ETHICS_QUIZ_QUESTIONS[currentIdx];
  const score = Object.values(answers).filter(Boolean).length;
  const total = ETHICS_QUIZ_QUESTIONS.length;

  const handleSelect = (key: 'A' | 'B' | 'C' | 'D', isCorrect: boolean) => {
    if (selectedKey !== null) return;
    setSelectedKey(key);
    setAnswers((prev) => ({ ...prev, [q.id]: isCorrect }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      setSelectedKey(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedKey(null);
    setAnswers({});
    setFinished(false);
  };

  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const ringCircumference = 2 * Math.PI * 52;
  const ringOffset = ringCircumference * (1 - score / total);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <motion.section
        data-a11y-section={lang === 'ar' ? 'الاختبار التفاعلي' : 'Interactive Ethics Quiz'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الاختبار التفاعلي' : 'Interactive Quiz'} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-20"
        />
        <div className="relative z-10 lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold">
            {lang === 'ar'
              ? 'الاختبار التفاعلي: مواقف الاستخدام المسؤول للذكاء الاصطناعي'
              : 'Interactive Ethics Quiz: Real-World AI Scenarios'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#E3F2FD]">
            {lang === 'ar'
              ? 'خمسة مواقف واقعية تغطي النزاهة الأكاديمية، الخصوصية، التزييف العميق، الملكية الفكرية، والاستخدام اليومي.'
              : 'Five realistic scenarios covering academic integrity, privacy, deepfakes, intellectual property, and everyday AI judgment.'}
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[200px] bg-[#082B66]">
          <SiteAnimatedImage
            theme="quiz"
            alt={lang === 'ar' ? 'الاختبار التفاعلي' : 'Interactive Ethics Quiz'}
          />
        </div>
      </motion.section>

      <section
        data-a11y-section={lang === 'ar' ? 'أسئلة الاختبار التفاعلي' : 'Quiz Questions'}
        className="relative"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'أسئلة الاختبار' : 'Quiz Questions'}
        />
        <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={`quiz-q-${q.id}`}
            initial={{ opacity: 0, x: lang === 'ar' ? -18 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: lang === 'ar' ? 18 : -18 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 shadow-lg space-y-6 transition-colors"
          >
            {/* Progress */}
            <div className="flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
              <span>{q.topic[lang]}</span>
              <span className="tabular-nums">
                {lang === 'ar'
                  ? `السؤال ${currentIdx + 1} من ${total}`
                  : `Question ${currentIdx + 1} of ${total}`}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#E3F2FD] dark:bg-[#102544] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${((currentIdx + 1) / total) * 100}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                className="h-full bg-gradient-to-r from-[#0288D1] to-[#0D47A1] dark:from-[#38BDF8] dark:to-[#0288D1]"
              />
            </div>

            {/* Scenario */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#E3F2FD]/70 dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
              <div className="text-xs font-extrabold text-[#0288D1] dark:text-[#38BDF8] mb-1">
                {lang === 'ar' ? 'السيناريو الواقعي:' : 'Scenario:'}
              </div>
              <p className="text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5] leading-relaxed font-medium">
                {q.scenario[lang]}
              </p>
            </div>

            {/* Question */}
            <h2 className="text-lg sm:text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
              {q.question[lang]}
            </h2>

            {/* Options A-D */}
            <div className="space-y-3">
              {q.options.map((opt, oIdx) => {
                const isSelected = selectedKey === opt.key;
                const answered = selectedKey !== null;
                let cardStyle =
                  'bg-[#F4FAFF] dark:bg-[#0A182E] border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] text-[#222222] dark:text-[#E6EEF8]';
                if (answered) {
                  if (opt.isCorrect) {
                    cardStyle = 'bg-[#22A06B]/15 dark:bg-[#22A06B]/20 border-[#22A06B] text-[#222222] dark:text-[#E6EEF8]';
                  } else if (isSelected && !opt.isCorrect) {
                    cardStyle = 'bg-[#D64545]/15 dark:bg-[#D64545]/20 border-[#D64545] text-[#222222] dark:text-[#E6EEF8]';
                  } else {
                    cardStyle = 'bg-white dark:bg-[#08152B] border-[#E3F2FD] dark:border-[#1E3A63] text-[#222222] dark:text-[#DCE7F5] opacity-75';
                  }
                }

                return (
                  <motion.button
                    key={opt.key}
                    type="button"
                    disabled={answered}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: oIdx * 0.05 }}
                    whileHover={!answered ? { scale: 1.012 } : undefined}
                    whileTap={!answered ? { scale: 0.99 } : undefined}
                    onClick={() => handleSelect(opt.key, opt.isCorrect)}
                    className={`w-full p-4 rounded-2xl border-2 text-start transition-all flex items-start gap-3 ${
                      answered ? 'cursor-default' : 'cursor-pointer'
                    } ${cardStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0D47A1] dark:bg-[#0288D1] text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {opt.key}
                    </span>
                    <div className="flex-1 space-y-1.5">
                      <div className="text-sm sm:text-base font-semibold">{opt.text[lang]}</div>
                      {answered && !opt.isCorrect && opt.wrongRisk && (
                        <div className="text-xs text-[#D64545] dark:text-[#FCA5A5] font-medium flex items-start gap-1.5 pt-1">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{opt.wrongRisk[lang]}</span>
                        </div>
                      )}
                    </div>
                    {answered && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-[#22A06B] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                    )}
                    {answered && isSelected && !opt.isCorrect && (
                      <XCircle className="w-5 h-5 text-[#D64545] dark:text-[#FCA5A5] shrink-0 mt-0.5" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Direct Explanation + Next Question */}
            <AnimatePresence>
              {selectedKey !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.26 }}
                  className="space-y-4 pt-2"
                >
                  <div className="p-4 rounded-2xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B]/40 text-sm text-[#222222] dark:text-[#DCE7F5]">
                    <strong className="text-[#22A06B] dark:text-[#4ADE80] font-display">
                      {lang === 'ar' ? 'توضيح الإجابة الصحيحة: ' : 'Why the Correct Answer Works: '}
                    </strong>
                    {q.correctExplanation[lang]}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="animate-btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm shadow cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 < total
                        ? lang === 'ar'
                          ? 'السؤال التالي'
                          : 'Next Question'
                        : lang === 'ar'
                          ? 'عرض النتيجة النهائية'
                          : 'Show Final Score'}
                    </span>
                    <NextIcon className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="quiz-result"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#38BDF8] p-8 shadow-xl text-center space-y-6 transition-colors"
          >
            {/* Animated Score Gauge Ring */}
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#E3F2FD"
                  className="dark:stroke-[#102544]"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#D9A441"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={{ strokeDashoffset: ringCircumference }}
                  animate={{ strokeDashoffset: ringOffset }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#D9A441] text-[#061F4D] flex items-center justify-center shadow-md">
                  <Award className="w-8 h-8" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                {lang === 'ar' ? 'النتيجة والتقييم النهائي' : 'Final Score & Assessment'}
              </h2>
              <div className="mt-3 text-4xl font-display font-extrabold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                {score} / {total}
              </div>
            </div>

            <div className="max-w-xl mx-auto p-5 rounded-2xl bg-[#E3F2FD] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] text-sm sm:text-base text-[#0D47A1] dark:text-[#E3F2FD] font-medium leading-relaxed">
              {score === 5
                ? lang === 'ar'
                  ? 'ممتاز! لديك وعي متقدم بالاستخدام الآمن والمسؤول للذكاء الاصطناعي في جميع القطاعات.'
                  : 'Excellent! You demonstrate strong ethical judgment across all five AI awareness areas.'
                : score >= 3
                  ? lang === 'ar'
                    ? 'أداء جيد جدًا! ننصحك بمراجعة صفحة الميزان الذكي والقطاعات التي أخطأت في مواقفها لتعزيز الحذر الرقمي.'
                    : 'Very good! Review the Smart Scale and any missed sector controls to sharpen your digital discernment.'
                  : lang === 'ar'
                    ? 'بداية جيدة للتعلم! يُنصح بمراجعة صفحات القطاعات الستة وقائمة التحقق في الميزان الذكي ثم إعادة الاختبار.'
                    : 'Good starting point! Explore the six sectors and the Smart Scale checklist, then retake the quiz.'}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0288D1] hover:bg-[#0D47A1] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{lang === 'ar' ? 'إعادة الاختبار' : 'Retake Quiz'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'smart-scale' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16345E] text-[#0D47A1] dark:text-[#7DD3FC] font-bold text-sm transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'الانتقال إلى الميزان الذكي' : 'Visit Smart Scale'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </section>

      <SectionVisualShowcase kind="quiz-ethics" lang={lang} />
    </div>
  );
};
