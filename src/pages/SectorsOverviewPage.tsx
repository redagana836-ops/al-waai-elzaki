import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  FileSearch,
  GraduationCap,
  Lock,
  Newspaper,
  ScanFace,
  ShieldCheck,
} from 'lucide-react';
import type { Lang, PageRoute, SectorId } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import { UI_STRINGS } from '../data/uiStrings';
import { SectorAnimatedImage } from '../components/SectorAnimatedImage';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface SectorsOverviewPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

const SECTOR_ICONS: Record<SectorId, React.ElementType> = {
  education: GraduationCap,
  research: FileSearch,
  media: Newspaper,
  deepfake: ScanFace,
  cybersecurity: ShieldCheck,
  privacy: Lock,
};

export const SectorsOverviewPage: React.FC<SectorsOverviewPageProps> = ({ lang, onNavigate }) => {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <motion.section
        data-a11y-section={UI_STRINGS.home.sectorsHeading[lang]}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white p-8 shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={UI_STRINGS.home.sectorsHeading[lang]} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent"
        />
        <h1 className="relative z-10 text-3xl sm:text-4xl font-display font-extrabold">
          {UI_STRINGS.home.sectorsHeading[lang]}
        </h1>
        <p className="relative z-10 mt-3 text-base sm:text-lg text-[#E3F2FD] max-w-3xl leading-relaxed">
          {lang === 'ar'
            ? 'يضم كل قطاع من القطاعات الستة صفحة مستقلة متكاملة تشمل: مقدمة علمية، دور الذكاء الاصطناعي، المخاطر بأمثلة موثقة وتوضيحية، الضوابط التطبيقية بخطوات مرقمة، دراسة حالة موثقة، أسئلة شائعة، نصيحة ذهبية، مصادر رسمية، متى تستخدم الأداة ومتى تتجنبها، وفيديو توعوي تفاعلي.'
            : 'Each of the six sectors provides a complete dedicated guide covering scientific introduction, AI roles, documented & illustrative risks, step-by-step controls, a real case study, FAQs, golden advice, official sources, when-to-use guidance, and an interactive video modal.'}
        </p>
      </motion.section>

      <section
        data-a11y-section={lang === 'ar' ? 'قائمة القطاعات الستة' : 'Six Sectors List'}
        className="space-y-4"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'قائمة القطاعات الستة' : 'Six Sectors List'}
        />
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
              transition={{ duration: 0.48, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              style={{ animationDelay: `${idx * 0.4}s` }}
              className="animate-card-float rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] dark:hover:border-[#38BDF8] shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#E3F2FD] dark:bg-[#08152B] overflow-hidden">
                <SectorAnimatedImage
                  sectorId={sec.id}
                  src={sec.image}
                  alt={sec.name[lang]}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D47A1]/80 via-transparent to-transparent" />
                <div className="absolute top-3 start-3 bg-[#0D47A1]/90 text-white text-xs font-bold px-2.5 py-1 rounded-lg tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="absolute bottom-3 start-3 inline-flex items-center gap-2 bg-white dark:bg-[#0A182E] text-[#0D47A1] dark:text-[#E3F2FD] px-3 py-1.5 rounded-xl shadow">
                  <Icon className="animate-icon-pulse w-4 h-4 text-[#0288D1] dark:text-[#38BDF8]" />
                  <h2 className="font-display font-extrabold text-base">{sec.name[lang]}</h2>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{sec.shortDesc[lang]}</p>
                  <div className="text-xs font-semibold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                    {sec.roles.length} {lang === 'ar' ? 'أدوار' : 'Roles'} · {sec.risks.length}{' '}
                    {UI_STRINGS.common.riskLabel[lang]} · {sec.controls.length}{' '}
                    {UI_STRINGS.common.controlLabel[lang]}
                  </div>
                  <div className="p-3 rounded-xl bg-[#E3F2FD]/70 dark:bg-[#102544] text-xs text-[#0D47A1] dark:text-[#E3F2FD] font-medium">
                    <span className="font-bold">{lang === 'ar' ? 'دراسة الحالة: ' : 'Case Study: '}</span>
                    {sec.caseStudy.title[lang]}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'sector', sectorId: sec.id })}
                  className="animate-btn-glow w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm transition-opacity cursor-pointer"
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
    </div>
  );
};
