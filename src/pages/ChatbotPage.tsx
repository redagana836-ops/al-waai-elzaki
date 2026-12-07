import React from 'react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import { ChatPanel } from '../components/ChatPanel';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface ChatbotPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export const ChatbotPage: React.FC<ChatbotPageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <motion.section
        data-a11y-section={lang === 'ar' ? 'المساعد التوعوي الذكي' : 'Smart Awareness Assistant'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'المساعد التوعوي الذكي' : 'Smart Awareness Assistant'}
        />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative z-10 p-7 sm:p-9 flex flex-col justify-center">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold">
              {lang === 'ar'
                ? 'المساعد التوعوي الذكي (الشات بوت)'
                : 'Smart Awareness Assistant (Chatbot)'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#E3F2FD] max-w-3xl">
              {lang === 'ar'
                ? 'اسأل عن ضوابط أي قطاع أو كيفية التحقق من المراجع أو كشف التزييف العميق أو حماية الخصوصية. يمكنك أيضًا كتابة اسم أي قطاع مثل «قطاع التعليم» للانتقال إليه مباشرة.'
                : 'Ask about sector controls, reference verification, deepfake detection, or privacy protection. You can also type any sector name to jump straight to its page.'}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-white/15">
            <SiteAnimatedImage
              theme="chatbot"
              alt={
                lang === 'ar'
                  ? 'المساعد التوعوي الذكي (الشات بوت)'
                  : 'Smart Awareness Assistant (Chatbot)'
              }
            />
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <motion.section
          data-a11y-section={lang === 'ar' ? 'محادثة المساعد الذكي' : 'Assistant Chat Panel'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-8"
        >
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'محادثة المساعد الذكي' : 'Assistant Chat Panel'}
          />
          <ChatPanel lang={lang} onNavigate={onNavigate} />
        </motion.section>

        <motion.aside
          data-skip-target="true"
          data-a11y-section={lang === 'ar' ? 'انتقال سريع للقطاعات' : 'Quick Sector Shortcuts'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-4 space-y-4"
        >
          <SkipSectionButton
            lang={lang}
            sectionName={lang === 'ar' ? 'انتقال سريع للقطاعات' : 'Quick Sector Shortcuts'}
          />
          <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 shadow-sm space-y-3">
            <h2 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] text-base">
              {lang === 'ar' ? 'انتقال سريع للقطاعات' : 'Quick Sector Shortcuts'}
            </h2>
            <div
              data-skip-group="true"
              data-a11y-section={lang === 'ar' ? 'انتقال سريع للقطاعات' : 'Quick Sector Shortcuts'}
              className="space-y-2"
            >
              {SECTORS_DATA.map((s, idx) => (
                <motion.button
                  key={s.id}
                  type="button"
                  initial={{ opacity: 0, x: lang === 'ar' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.18 + idx * 0.05 }}
                  whileHover={{ x: lang === 'ar' ? -4 : 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate({ page: 'sector', sectorId: s.id })}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white border border-[#B3E5FC] dark:border-[#1E3A63] text-sm font-bold transition-colors cursor-pointer text-start"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{s.name[lang]}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#E3F2FD] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63] p-5 text-xs sm:text-sm text-[#0D47A1] dark:text-[#DCE7F5] leading-relaxed">
            <strong>{lang === 'ar' ? 'شفافية الإجابات: ' : 'Response Transparency: '}</strong>
            {lang === 'ar'
              ? 'عند تفعيل مفتاح Gemini على الخادم، يستند النموذج حصريًا إلى قاعدة معرفة الموقع؛ وإذا لم يتوفر الاتصال الخارجي يعمل المساعد مباشرة من قاعدة الأسئلة والضوابط الموثقة في الموقع دون أي معلومات مختلقة.'
              : 'When Gemini API is configured on the server, responses are strictly grounded in this site’s knowledge base; otherwise the built-in grounded Knowledge Base responder answers directly from verified site records.'}
          </div>
        </motion.aside>
      </div>
    </div>
  );
};
