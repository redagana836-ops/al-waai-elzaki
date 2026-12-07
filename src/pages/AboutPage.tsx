import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Compass, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { Logo } from '../components/Logo';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <motion.section
        data-a11y-section={lang === 'ar' ? 'من نحن: مشروع الوعي الذكي' : 'About Us: Smart Awareness Project'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'من نحن' : 'About Us'} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative z-10 p-8 sm:p-10 space-y-4 flex flex-col justify-center">
            <Logo lang={lang} showSubtitle darkText={false} size="lg" />
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold pt-2">
              {lang === 'ar' ? 'من نحن: مشروع الوعي الذكي' : 'About Us: Smart Awareness Project'}
            </h1>
            <p className="text-base sm:text-lg text-[#E3F2FD] leading-relaxed">
              {lang === 'ar'
                ? '«الوعي الذكي» مشروع أكاديمي توعوي غير ربحي يهدف إلى بناء ثقافة علمية وأخلاقية عملية حول استخدام أدوات الذكاء الاصطناعي، بحيث يستفيد المستخدم من قدراتها دون الوقوع في التضليل أو انتهاك الخصوصية أو الإخلال بالنزاهة الأكاديمية.'
                : 'Smart Awareness is a non-profit academic awareness initiative dedicated to building practical scientific and ethical AI literacy—empowering users to benefit from AI tools without falling into misinformation, privacy leaks, or academic dishonesty.'}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-white/15">
            <SiteAnimatedImage
              theme="about"
              alt={lang === 'ar' ? 'من نحن: مشروع الوعي الذكي' : 'About Us: Smart Awareness Project'}
            />
          </div>
        </div>
      </motion.section>

      <section
        data-a11y-section={lang === 'ar' ? 'رسالة المشروع والفئة المستهدفة' : 'Mission and Target Audience'}
        className="relative grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'رسالة المشروع' : 'Mission and Audience'}
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-sm space-y-3 transition-colors"
        >
          <Compass className="w-7 h-7 text-[#0288D1] dark:text-[#38BDF8] animate-icon-pulse" />
          <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar' ? 'رسالة المشروع' : 'Our Mission'}
          </h2>
          <p className="text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
            {lang === 'ar'
              ? 'تقديم محتوى عربي علمي مبسط وموثق يربط بين فهم المبادئ التقنية الأساسية للذكاء الاصطناعي وبين الضوابط السلوكية والقانونية في التعليم والبحث والإعلام والأمن السيبراني وبيئة العمل.'
              : 'Delivering clear, verified educational resources linking foundational AI literacy with practical behavioral and legal safeguards across education, research, media, cybersecurity, and the workplace.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-sm space-y-3 transition-colors"
        >
          <Users className="w-7 h-7 text-[#0288D1] dark:text-[#38BDF8] animate-icon-pulse" />
          <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar' ? 'الفئة المستهدفة' : 'Target Audience'}
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-[#222222] dark:text-[#DCE7F5]">
            <li>• {lang === 'ar' ? 'طلاب المدارس والجامعات وطلبة الدراسات العليا.' : 'High school, undergraduate, and graduate students.'}</li>
            <li>• {lang === 'ar' ? 'الباحثون وأعضاء هيئة التدريس والمحكمون العلميون.' : 'Academic researchers, faculty members, and peer reviewers.'}</li>
            <li>• {lang === 'ar' ? 'الإعلاميون وصنّاع المحتوى والموظفون والمستخدم العام.' : 'Journalists, content creators, employees, and the general public.'}</li>
          </ul>
        </motion.div>
      </section>

      <SectionVisualShowcase kind="about-pillars" lang={lang} />

      <motion.section
        data-a11y-section={lang === 'ar' ? 'أهدافنا الأساسية' : 'Core Project Objectives'}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl bg-[#E3F2FD]/70 dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 sm:p-8 space-y-4 transition-colors"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'أهدافنا الأساسية' : 'Core Objectives'} />
        <h2 className="text-2xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC] flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[#0288D1] dark:text-[#38BDF8]" />
          <span>{lang === 'ar' ? 'أهدافنا الأساسية' : 'Core Project Objectives'}</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          {[
            {
              icon: GraduationCap,
              ar: 'ترسيخ النزاهة الأكاديمية والتمييز الواضح بين المساعدة المشروعة والانتحال الآلي.',
              en: 'Reinforcing academic integrity and distinguishing legitimate study aid from automated plagiarism.',
            },
            {
              icon: BookOpen,
              ar: 'تبسيط مفاهيم تعلم الآلة وTransformer والنماذج اللغوية دون تهويل أو ادعاء وعي بشري للآلة.',
              en: 'Demystifying ML, Transformers, and LLMs accurately without anthropomorphizing software.',
            },
            {
              icon: ShieldCheck,
              ar: 'تزويد المستخدمين بأدوات عملية مثل الميزان الذكي وقائمة التحقق قبل النشر.',
              en: 'Equipping users with practical decision tools like the Smart Scale and Pre-Publish Checklist.',
            },
          ].map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-4 rounded-xl bg-white dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] space-y-2 shadow-sm transition-shadow hover:shadow-md"
              >
                <Icon className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8]" />
                <p className="text-[#222222] dark:text-[#DCE7F5] leading-relaxed">{lang === 'ar' ? obj.ar : obj.en}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate({ page: 'sectors' })}
            className="px-5 py-2.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] dark:hover:bg-[#38BDF8] dark:hover:text-[#061224] text-white font-bold text-sm cursor-pointer transition-colors animate-btn-glow"
          >
            {lang === 'ar' ? 'استكشف القطاعات الستة' : 'Explore the Six Sectors'}
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate({ page: 'contact' })}
            className="px-5 py-2.5 rounded-xl bg-white dark:bg-[#102544] hover:bg-[#B3E5FC] dark:hover:bg-[#16345E] text-[#0D47A1] dark:text-[#7DD3FC] border border-[#B3E5FC] dark:border-[#1E3A63] font-bold text-sm cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};
