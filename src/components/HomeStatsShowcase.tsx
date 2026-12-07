import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  PieChart,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import {
  ETHICS_QUIZ_QUESTIONS,
  GLOSSARY_TERMS,
  INTERNATIONAL_DOCS,
  JOURNEY_QUIZ_QUESTIONS,
} from '../data/otherData';

interface AnimatedNumberProps {
  value: number;
  durationMs?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  durationMs = 1100,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('a11y-stop-animations')
    ) {
      setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const from = 0;
    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};

interface HomeStatsShowcaseProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

type MetricFilter = 'all' | 'risks' | 'controls' | 'sources';

export const HomeStatsShowcase: React.FC<HomeStatsShowcaseProps> = ({ lang, onNavigate }) => {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.2 });
  const [metricFilter, setMetricFilter] = useState<MetricFilter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const sectorStats = useMemo(() => {
    return SECTORS_DATA.map((sec) => {
      const risks = sec.risks.length;
      const controls = sec.controls.length;
      const sources = sec.sources.length;
      return {
        id: sec.id,
        name: sec.name,
        risks,
        controls,
        sources,
        total: risks + controls + sources,
      };
    });
  }, []);

  const maxBarValue = useMemo(() => {
    return Math.max(
      1,
      ...sectorStats.map((s) =>
        metricFilter === 'all'
          ? s.total
          : metricFilter === 'risks'
            ? s.risks
            : metricFilter === 'controls'
              ? s.controls
              : s.sources
      )
    );
  }, [sectorStats, metricFilter]);

  const totals = useMemo(() => {
    const totalRisks = sectorStats.reduce((sum, s) => sum + s.risks, 0);
    const totalControls = sectorStats.reduce((sum, s) => sum + s.controls, 0);
    const totalSources = sectorStats.reduce((sum, s) => sum + s.sources, 0);
    const totalDocsAndGlossary =
      INTERNATIONAL_DOCS.length +
      GLOSSARY_TERMS.length +
      ETHICS_QUIZ_QUESTIONS.length +
      JOURNEY_QUIZ_QUESTIONS.length;
    const grandTotal = totalRisks + totalControls + totalSources + totalDocsAndGlossary;

    return {
      totalRisks,
      totalControls,
      totalSources,
      totalDocsAndGlossary,
      grandTotal,
    };
  }, [sectorStats]);

  const donutSegments = useMemo(() => {
    const r = 56;
    const c = 2 * Math.PI * r;
    const raw = [
      {
        key: 'risks',
        label: lang === 'ar' ? 'المخاطر المحللة' : 'Analyzed Risks',
        value: totals.totalRisks,
        color: '#D64545',
        badgeBg: 'bg-[#D64545]/12 text-[#D64545] dark:text-[#F87171]',
        icon: ShieldAlert,
      },
      {
        key: 'controls',
        label: lang === 'ar' ? 'الضوابط العملية' : 'Practical Controls',
        value: totals.totalControls,
        color: '#22A06B',
        badgeBg: 'bg-[#22A06B]/12 text-[#22A06B] dark:text-[#4ADE80]',
        icon: ShieldCheck,
      },
      {
        key: 'sources',
        label: lang === 'ar' ? 'المصادر الموثقة' : 'Verified Sources',
        value: totals.totalSources,
        color: '#0288D1',
        badgeBg: 'bg-[#0288D1]/12 text-[#0288D1] dark:text-[#38BDF8]',
        icon: FileText,
      },
      {
        key: 'knowledge',
        label: lang === 'ar' ? 'الوثائق والمصطلحات والأسئلة' : 'Docs, Glossary & Quiz',
        value: totals.totalDocsAndGlossary,
        color: '#D9A441',
        badgeBg: 'bg-[#D9A441]/15 text-[#9A6F18] dark:text-[#FFE082]',
        icon: BookOpen,
      },
    ];

    let accumulatedOffset = 0;
    return raw.map((seg) => {
      const ratio = seg.value / Math.max(1, totals.grandTotal);
      const length = ratio * c;
      const offset = -accumulatedOffset;
      accumulatedOffset += length;
      return {
        ...seg,
        r,
        circumference: c,
        length,
        offset,
        pct: Math.round(ratio * 100),
      };
    });
  }, [totals, lang]);

  const filterButtons: { key: MetricFilter; label: string }[] = [
    { key: 'all', label: lang === 'ar' ? 'الإجمالي' : 'Total' },
    { key: 'risks', label: lang === 'ar' ? 'المخاطر' : 'Risks' },
    { key: 'controls', label: lang === 'ar' ? 'الضوابط' : 'Controls' },
    { key: 'sources', label: lang === 'ar' ? 'المصادر' : 'Sources' },
  ];

  return (
    <motion.div
      ref={chartRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Left 7 Cols: Animated Counting Sector Distribution Bar Chart */}
      <div className="lg:col-span-7 rounded-3xl bg-white/95 dark:bg-[#0D1E38]/95 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 sm:p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0288D1] dark:text-[#38BDF8] mb-1">
              <BarChart3 className="w-4 h-4 animate-icon-pulse" />
              <span>
                {lang === 'ar'
                  ? 'رسم بياني تفاعلي يعد تلقائيًا من بيانات القطاعات'
                  : 'Live Counting Chart Derived From Platform Datasets'}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
              {lang === 'ar'
                ? 'توزيع المحتوى المعرفي عبر القطاعات الستة'
                : 'Knowledge Distribution Across All 6 Sectors'}
            </h3>
          </div>

          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصفية مقياس الرسم البياني' : 'Filter chart metric'}
            className="inline-flex flex-wrap gap-1.5 bg-[#F4FAFF] dark:bg-[#08152B] p-1.5 rounded-xl border border-[#B3E5FC] dark:border-[#1E3A63]"
          >
            {filterButtons.map((btn) => {
              const active = metricFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setMetricFilter(btn.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0288D1] text-white shadow-sm'
                      : 'text-[#0D47A1] dark:text-[#B3E5FC] hover:bg-[#E3F2FD] dark:hover:bg-[#102544]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Vertical Counting Bars */}
        <div className="relative pt-8 pb-2">
          {/* Subtle Horizontal Chart Grid Lines */}
          <div aria-hidden="true" className="absolute inset-x-0 top-8 bottom-14 flex flex-col justify-between pointer-events-none">
            {[0, 1, 2, 3].map((line) => (
              <div
                key={line}
                className="w-full border-b border-dashed border-[#B3E5FC]/70 dark:border-[#1E3A63]/80"
              />
            ))}
          </div>

          <div className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 items-end">
            {sectorStats.map((sec, idx) => {
              const activeVal =
                metricFilter === 'all'
                  ? sec.total
                  : metricFilter === 'risks'
                    ? sec.risks
                    : metricFilter === 'controls'
                      ? sec.controls
                      : sec.sources;
              const heightPct = Math.max(18, Math.round((activeVal / maxBarValue) * 100));
              const barColor =
                metricFilter === 'risks'
                  ? 'from-[#D64545] to-[#EF6C6C]'
                  : metricFilter === 'controls'
                    ? 'from-[#22A06B] to-[#34D399]'
                    : metricFilter === 'sources'
                      ? 'from-[#0D47A1] to-[#38BDF8]'
                      : 'from-[#0D47A1] via-[#0288D1] to-[#38BDF8]';
              const isHovered = hoveredId === sec.id;

              return (
                <button
                  key={sec.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(sec.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onNavigate({ page: 'sector', sectorId: sec.id })}
                  className="group flex flex-col items-center gap-2.5 text-center cursor-pointer focus:outline-none"
                >
                  {/* Live Counting Badge Above Bar */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={chartInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className={`px-2.5 py-0.5 rounded-lg text-xs font-display font-extrabold tabular-nums transition-colors ${
                      isHovered
                        ? 'bg-[#D9A441] text-[#061F4D] shadow'
                        : 'bg-[#E3F2FD] dark:bg-[#102544] text-[#0D47A1] dark:text-[#7DD3FC]'
                    }`}
                  >
                    <AnimatedNumber key={`${sec.id}-${metricFilter}`} value={activeVal} durationMs={950} />
                  </motion.div>

                  {/* Bar Track */}
                  <div className="w-full max-w-[54px] h-40 sm:h-44 rounded-2xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] p-1.5 flex items-end overflow-hidden group-hover:border-[#0288D1] dark:group-hover:border-[#38BDF8] transition-colors">
                    <motion.div
                      initial={{ height: '0%' }}
                      animate={chartInView ? { height: `${heightPct}%` } : { height: '0%' }}
                      transition={{ duration: 0.95, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                      className={`relative w-full rounded-xl bg-gradient-to-t ${barColor} shadow-md overflow-hidden`}
                    >
                      {/* Shimmer wave inside growing bar */}
                      <div
                        aria-hidden="true"
                        className="animate-pro-sheen absolute inset-0 bg-gradient-to-t from-transparent via-white/30 to-transparent"
                        style={{ animationDelay: `${idx * 0.45}s` }}
                      />
                    </motion.div>
                  </div>

                  {/* Sector Label */}
                  <span className="text-[11px] sm:text-xs font-bold text-[#0D47A1] dark:text-[#DCE7F5] group-hover:text-[#0288D1] dark:group-hover:text-[#38BDF8] line-clamp-2 leading-snug min-h-[2.2em]">
                    {sec.name[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Hover Detail Strip */}
          <div className="mt-4 pt-3 border-t border-[#E3F2FD] dark:border-[#1E3A63] flex flex-wrap items-center justify-between gap-2 text-xs">
            {hoveredId ? (
              (() => {
                const s = sectorStats.find((x) => x.id === hoveredId);
                if (!s) return null;
                return (
                  <div className="flex flex-wrap items-center gap-3 font-bold text-[#0D47A1] dark:text-[#E3F2FD] tabular-nums">
                    <span className="text-[#0288D1] dark:text-[#38BDF8]">{s.name[lang]}:</span>
                    <span>
                      {s.risks} {lang === 'ar' ? 'مخاطر' : 'Risks'}
                    </span>
                    <span>·</span>
                    <span>
                      {s.controls} {lang === 'ar' ? 'ضوابط' : 'Controls'}
                    </span>
                    <span>·</span>
                    <span>
                      {s.sources} {lang === 'ar' ? 'مصادر' : 'Sources'}
                    </span>
                  </div>
                );
              })()
            ) : (
              <span className="text-[#222222]/80 dark:text-[#B3E5FC]/85">
                {lang === 'ar'
                  ? 'مرّر فوق أي عمود لعرض تفاصيل القطاع أو اضغط للانتقال إليه مباشرة.'
                  : 'Hover any bar to inspect details or click to open that sector directly.'}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-bold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
              <Layers className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'إجمالي بنود القطاعات:' : 'Total sector items:'}{' '}
              <AnimatedNumber value={totals.totalRisks + totals.totalControls + totals.totalSources} />
            </span>
          </div>
        </div>
      </div>

      {/* Right 5 Cols: Animated Counting Donut Breakdown */}
      <div className="lg:col-span-5 rounded-3xl bg-white/95 dark:bg-[#0D1E38]/95 backdrop-blur-md border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 sm:p-6 shadow-lg flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D9A441] mb-1">
            <PieChart className="w-4 h-4 animate-icon-pulse" />
            <span>
              {lang === 'ar' ? 'توازن مكونات المنصة' : 'Platform Content Balance'}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar'
              ? 'إجمالي وحدات التوعية والتقييم'
              : 'Total Awareness & Assessment Units'}
          </h3>
        </div>

        <div className="my-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
          {/* Animated Multi-Segment SVG Donut */}
          <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="56"
                fill="none"
                stroke="#E3F2FD"
                className="dark:stroke-[#102544]"
                strokeWidth="16"
              />
              {donutSegments.map((seg, i) => (
                <motion.circle
                  key={seg.key}
                  cx="72"
                  cy="72"
                  r={seg.r}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="16"
                  strokeLinecap="butt"
                  strokeDasharray={`${seg.length} ${seg.circumference}`}
                  initial={{ strokeDashoffset: seg.circumference }}
                  animate={
                    chartInView
                      ? { strokeDashoffset: seg.offset }
                      : { strokeDashoffset: seg.circumference }
                  }
                  transition={{ duration: 1.15, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] tabular-nums">
                <AnimatedNumber value={totals.grandTotal} durationMs={1300} />
              </span>
              <span className="text-[11px] font-bold text-[#0288D1] dark:text-[#38BDF8]">
                {lang === 'ar' ? 'وحدة موثقة' : 'Verified Units'}
              </span>
            </div>
          </div>

          {/* Crisp Legend With Icons, Names, Counts & Percentages */}
          <div className="flex-1 w-full space-y-2.5">
            {donutSegments.map((seg) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.key}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#E3F2FD] dark:border-[#1E3A63]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${seg.color}20`, color: seg.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-[#222222] dark:text-[#DCE7F5] truncate">
                      {seg.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                    <span className="text-sm font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                      <AnimatedNumber value={seg.value} durationMs={1100} />
                    </span>
                    <span className="text-[11px] font-bold text-[#0288D1] dark:text-[#38BDF8]">
                      ({seg.pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'quiz' })}
          className="animate-btn-glow w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] text-white font-display font-bold text-xs sm:text-sm cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>
            {lang === 'ar' ? 'اختبر معرفتك عبر الاختبار التفاعلي' : 'Test Your Knowledge in the Interactive Quiz'}
          </span>
        </button>
      </div>
    </motion.div>
  );
};
