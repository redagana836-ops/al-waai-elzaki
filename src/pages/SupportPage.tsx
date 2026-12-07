import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileDown,
  HelpCircle,
  LifeBuoy,
  Mail,
  MessageSquare,
  MonitorCheck,
  Send,
  Volume2,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { CONTACT_EMAILS, copyEmailAddress } from '../data/contactEmails';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface SupportPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

interface SupportFaqItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  stepsAr: string[];
  stepsEn: string[];
}

const SUPPORT_TOPICS: SupportFaqItem[] = [
  {
    id: 'audio-video',
    icon: Volume2,
    titleAr: 'مشاكل الصوت والفيديو التوضيحي',
    titleEn: 'Audio & Awareness Video Playback',
    descAr: 'إرشادات حل مشاكل توقف الصوت أو عدم تزامن العرض في الفيديو التعريفي وفيديوهات القطاعات.',
    descEn: 'Troubleshooting audio playback or narration sync in the intro walkthrough and sector videos.',
    stepsAr: [
      'تأكد من إلغاء كتم الصوت من مشغل الفيديو ومن إعدادات المتصفح.',
      'انتظر لحظات بعد الضغط على زر التشغيل حتى يكتمل تحميل المسار الصوتي.',
      'إذا استمر التوقف، حدّث الصفحة أو استخدم متصفحًا حديثًا مثل Chrome أو Edge.',
    ],
    stepsEn: [
      'Make sure audio is not muted inside the player or in your browser tab.',
      'Allow a brief moment after clicking Play for the voice track to buffer.',
      'If playback stalls, refresh the page or switch to a modern browser like Chrome or Edge.',
    ],
  },
  {
    id: 'pdf-export',
    icon: FileDown,
    titleAr: 'تصدير وحفظ ملفات PDF',
    titleEn: 'Exporting & Saving PDF Guides',
    descAr: 'كيفية تحميل الأدلة والملخصات بصيغة PDF أو طباعتها بوضوح من أي صفحة.',
    descEn: 'How to download guides and summaries as PDF files or print cleanly from any page.',
    stepsAr: [
      'اضغط على زر «تحميل PDF» وانتظر رسالة تأكيد تجهيز الملف.',
      'في حال فتح المنصة داخل إطار معاينة يمنع الطباعة المباشرة، سيُنزّل الملف تلقائيًا على جهازك.',
      'افتح الملف المحفوظ عبر عارض PDF للطباعة أو المشاركة الأكاديمية.',
    ],
    stepsEn: [
      'Click the "Download PDF" button and wait for the generation confirmation.',
      'If an embedded preview blocks direct printing, the PDF file downloads automatically.',
      'Open the saved file in your PDF viewer to print or share academically.',
    ],
  },
  {
    id: 'chatbot-tools',
    icon: Bot,
    titleAr: 'استخدام الشات بوت والميزان الذكي',
    titleEn: 'Using the Chatbot & Smart Scale',
    descAr: 'الحصول على أدق إجابات من المساعد الذكي وتقييم مستوى الأمان عبر الميزان الذكي.',
    descEn: 'Getting accurate answers from the AI assistant and evaluating safety with the Smart Scale.',
    stepsAr: [
      'اكتب سؤالك بوضوح واذكر القطاع المطلوب (مثل التعليم أو البحث العلمي أو الخصوصية).',
      'في حال تعذر الاتصال المؤقت بالخدمة السحابية، يعتمد المساعد تلقائيًا على قاعدة المعرفة الموثقة.',
      'استخدم زر «اسأل الوعي الذكي» العائم للوصول السريع من أي صفحة.',
    ],
    stepsEn: [
      'Write a clear question and mention the relevant sector (e.g., Education, Research, Privacy).',
      'If cloud connectivity is temporarily unavailable, the assistant automatically relies on the verified knowledge base.',
      'Use the floating "Ask Smart AI" button for quick access from any page.',
    ],
  },
  {
    id: 'display-lang',
    icon: MonitorCheck,
    titleAr: 'تغيير اللغة والوضع الليلي والتصفح',
    titleEn: 'Language, Dark Mode & Navigation',
    descAr: 'تبديل الواجهة بين العربية والإنجليزية وتفعيل الوضع النهاري أو الليلي بسهولة.',
    descEn: 'Switching the interface between Arabic and English and toggling light or dark themes.',
    stepsAr: [
      'استخدم زر «EN / AR» في الشريط العلوي لتبديل لغة المنصة واتجاه العرض فورًا.',
      'اضغط على أيقونة القمر أو الشمس لتغيير المظهر بين الوضع النهاري والليلي.',
      'افتح قائمة «خريطة المنصة» في الأعلى للوصول السريع إلى جميع الصفحات والقطاعات.',
    ],
    stepsEn: [
      'Use the "EN / AR" button in the top header to switch language and text direction instantly.',
      'Click the moon or sun icon to toggle between light and dark modes.',
      'Open "All Pages" in the header for quick access to every section and sector.',
    ],
  },
];

export const SupportPage: React.FC<SupportPageProps> = ({ lang, onNavigate }) => {
  const [openTopic, setOpenTopic] = useState<string>('audio-video');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    lang === 'ar' ? 'مشكلة تقنية في التصفح أو العرض' : 'Display or navigation issue'
  );
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; details?: string }>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = async (addr: string) => {
    const ok = await copyEmailAddress(addr);
    if (ok) {
      setCopiedEmail(addr);
      window.setTimeout(() => {
        setCopiedEmail((curr) => (curr === addr ? null : curr));
      }, 2500);
    }
  };

  const issueCategories =
    lang === 'ar'
      ? [
          'مشكلة تقنية في التصفح أو العرض',
          'الشات بوت التوعوي',
          'الصوت والفيديو التفاعلي',
          'تصدير أو طباعة PDF',
          'الحساب وتسجيل الدخول',
          'مشكلة تقنية أخرى',
        ]
      : [
          'Display or navigation issue',
          'Awareness Chatbot',
          'Audio & interactive video',
          'PDF export or printing',
          'Account & sign-in',
          'Other technical issue',
        ];

  useEffect(() => {
    setCategory(issueCategories[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedId(null);

    const nextErrors: { name?: string; email?: string; details?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name =
        lang === 'ar'
          ? 'يرجى إدخال الاسم بشكل صحيح (حرفان على الأقل).'
          : 'Please enter a valid name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email =
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.';
    }
    if (details.trim().length < 10) {
      nextErrors.details =
        lang === 'ar'
          ? 'يرجى كتابة وصف واضح للمشكلة (10 أحرف على الأقل).'
          : 'Please provide a clear description of the issue (at least 10 characters).';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }
    setFieldErrors({});

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: `[${lang === 'ar' ? 'الدعم الفني' : 'Technical Support'} - ${category}]\n${details.trim()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          lang === 'ar'
            ? 'تعذر إرسال بلاغ الدعم الفني، تأكد من صحة الحقول.'
            : 'Could not submit the support request. Please check your inputs.'
        );
      } else {
        setSubmittedId(data.id);
        setName('');
        setEmail('');
        setDetails('');
      }
    } catch {
      setError(
        lang === 'ar'
          ? 'تعذر الاتصال بالخادم حاليًا.'
          : 'Unable to reach the server right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header Banner */}
      <motion.section
        data-a11y-section={lang === 'ar' ? 'الدعم الفني' : 'Technical Support'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'الدعم الفني' : 'Technical Support'} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative z-10 p-7 sm:p-9 flex flex-col justify-center space-y-2.5">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-lg bg-white/15 border border-white/20 text-xs font-bold text-[#E3F2FD]">
              <LifeBuoy className="w-4 h-4 animate-icon-pulse" />
              <span>{lang === 'ar' ? 'مركز المساعدة التقنية' : 'Technical Help Center'}</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold">
              {lang === 'ar' ? 'الدعم الفني' : 'Technical Support'}
            </h1>
            <p className="text-sm sm:text-base text-[#E3F2FD] max-w-2xl leading-relaxed">
              {lang === 'ar'
                ? 'نحن هنا لمساعدتك في حل أي مشكلة تقنية أثناء تصفح منصة الوعي الذكي أو استخدام أدواتها التفاعلية.'
                : 'We are here to help you resolve any technical issue while browsing the Smart Awareness platform or using its interactive tools.'}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-white/15">
            <SiteAnimatedImage
              theme="support"
              alt={lang === 'ar' ? 'الدعم الفني' : 'Technical Support'}
            />
          </div>
        </div>
      </motion.section>

      {/* Troubleshooting Guides */}
      <section
        data-a11y-section={lang === 'ar' ? 'حلول سريعة للمشكلات الشائعة' : 'Quick Troubleshooting Guides'}
        className="space-y-4"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'حلول سريعة للمشكلات' : 'Troubleshooting Guides'}
        />
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8]" />
          <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar' ? 'حلول سريعة للمشكلات الشائعة' : 'Quick Troubleshooting Guides'}
          </h2>
        </div>

        <div
          data-skip-group="true"
          data-a11y-section={lang === 'ar' ? 'حلول سريعة للمشكلات الشائعة' : 'Quick Troubleshooting Guides'}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {SUPPORT_TOPICS.map((topic, tIdx) => {
            const Icon = topic.icon;
            const isOpen = openTopic === topic.id;
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: tIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-sm hover:shadow-md overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenTopic(isOpen ? '' : topic.id)}
                  className="w-full p-5 flex items-start justify-between gap-3 text-start cursor-pointer hover:bg-[#F4FAFF] dark:hover:bg-[#102544] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-[#0288D1] dark:text-[#38BDF8] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0D47A1] dark:text-[#E3F2FD]">
                        {lang === 'ar' ? topic.titleAr : topic.titleEn}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#222222]/80 dark:text-[#DCE7F5]/80">
                        {lang === 'ar' ? topic.descAr : topic.descEn}
                      </p>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#0288D1] shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#0288D1] shrink-0 mt-1" />
                  )}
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
                      <div className="px-5 pb-5 pt-2 border-t border-[#E3F2FD] dark:border-[#1E3A63] bg-[#F8FCFF] dark:bg-[#0A182E]">
                        <ul className="space-y-2 text-xs sm:text-sm text-[#222222] dark:text-[#DCE7F5]">
                          {(lang === 'ar' ? topic.stepsAr : topic.stepsEn).map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0288D1] text-white text-[11px] font-bold shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      <SectionVisualShowcase kind="support-diagnostics" lang={lang} />

      {/* Support Request Form + Direct Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <motion.form
          data-skip-target="true"
          data-a11y-section={lang === 'ar' ? 'إرسال بلاغ دعم فني' : 'Submit a Support Ticket'}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          noValidate
          className="relative lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-md space-y-4 transition-colors"
        >
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'بلاغ الدعم الفني' : 'Support Ticket Form'} />
          <h2 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">
            {lang === 'ar' ? 'إرسال بلاغ دعم فني' : 'Submit a Support Ticket'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                placeholder={lang === 'ar' ? 'اكتب اسمك...' : 'Enter your name...'}
                className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] ${
                  fieldErrors.name ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                }`}
              />
              {fieldErrors.name && (
                <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                placeholder="name@university.edu"
                className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] ${
                  fieldErrors.email ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                }`}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
              {lang === 'ar' ? 'تصنيف المشكلة' : 'Issue Category'}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8]"
            >
              {issueCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
              {lang === 'ar' ? 'وصف المشكلة التقنية' : 'Technical Issue Description'}
            </label>
            <textarea
              rows={4}
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                if (fieldErrors.details) setFieldErrors((prev) => ({ ...prev, details: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.details)}
              placeholder={
                lang === 'ar'
                  ? 'اشرح المشكلة التي واجهتها والصفحة التي ظهرت بها...'
                  : 'Describe the technical issue you encountered and on which page...'
              }
              className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] ${
                fieldErrors.details ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
              }`}
            />
            {fieldErrors.details && (
              <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.details}</p>
            )}
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="p-3 rounded-xl bg-[#D64545]/10 dark:bg-[#D64545]/20 border border-[#D64545] text-xs sm:text-sm font-bold text-[#D64545] dark:text-[#FCA5A5]"
              >
                {error}
              </motion.div>
            )}

            {submittedId && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="p-4 rounded-xl bg-[#22A06B]/10 dark:bg-[#22A06B]/15 border border-[#22A06B] text-xs sm:text-sm text-[#222222] dark:text-[#DCE7F5] space-y-1"
              >
                <div className="font-bold text-[#22A06B] dark:text-[#4ADE80] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? 'تم الإرسال بنجاح — تم تسجيل بلاغ الدعم الفني.'
                      : 'Submitted successfully — Your support ticket has been logged.'}
                  </span>
                </div>
                <p className="text-xs opacity-80">
                  {lang === 'ar'
                    ? `رقم المتابعة: ${submittedId.slice(0, 8)}`
                    : `Reference ID: ${submittedId.slice(0, 8)}`}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer animate-btn-glow"
          >
            <Send className="w-4 h-4" />
            <span>
              {submitting
                ? lang === 'ar'
                  ? 'جارٍ إرسال البلاغ...'
                  : 'Submitting...'
                : lang === 'ar'
                  ? 'إرسال طلب الدعم الفني'
                  : 'Submit Support Request'}
            </span>
          </motion.button>
        </motion.form>

        <motion.aside
          data-skip-target="true"
          data-a11y-section={lang === 'ar' ? 'قنوات الدعم المباشر' : 'Direct Support Channels'}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-5 space-y-4"
        >
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'قنوات الدعم المباشر' : 'Direct Support Channels'} />
          <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-sm space-y-3 transition-colors">
            <h3 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">
              {lang === 'ar' ? 'المساعد الآلي الفوري' : 'Instant Smart Assistant'}
            </h3>
            <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
              {lang === 'ar'
                ? 'يمكنك سؤال الشات بوت التوعوي مباشرة عن أي أداة أو قطاع في المنصة للحصول على إرشاد فوري.'
                : 'You can ask the Awareness Chatbot directly about any tool or sector on the platform for immediate guidance.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'chatbot' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0091EA] hover:opacity-95 text-white font-bold text-sm transition-opacity cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{lang === 'ar' ? 'فتح الشات بوت' : 'Open Chatbot'}</span>
            </button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 shadow-sm space-y-3 transition-colors">
            <h3 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">
              {lang === 'ar' ? 'البريد المباشر للدعم' : 'Direct Support Email'}
            </h3>
            <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
              {lang === 'ar'
                ? 'للمراسلات التقنية المباشرة:'
                : 'For direct technical correspondence:'}
            </p>
            <div
              data-skip-group="true"
              data-a11y-section={lang === 'ar' ? 'البريد المباشر للدعم' : 'Direct Support Emails'}
              className="grid grid-cols-1 gap-2.5 pt-1"
            >
              {CONTACT_EMAILS.map((addr, idx) => {
                const isCopied = copiedEmail === addr;
                return (
                  <motion.div
                    key={addr}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border border-[#B3E5FC] dark:border-[#1E3A63] px-3 py-2.5 flex items-center justify-between gap-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_24px_-6px_rgba(2,136,209,0.24)] hover:border-[#0288D1] dark:hover:border-[#38BDF8]">
                      <a
                        href={`mailto:${addr}`}
                        dir="ltr"
                        className="inline-flex items-center gap-2 min-w-0 flex-1 text-[#0D47A1] dark:text-[#7DD3FC] hover:text-[#0288D1] dark:hover:text-[#38BDF8] font-bold text-xs sm:text-[13px] transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0 text-[#0288D1] dark:text-[#38BDF8]" />
                        <span className="break-all">{addr}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(addr)}
                        aria-label={lang === 'ar' ? `نسخ ${addr}` : `Copy ${addr}`}
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                          isCopied
                            ? 'bg-[#22A06B] text-white'
                            : 'bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#061224] text-[#0D47A1] dark:text-[#7DD3FC]'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                        <span>{isCopied ? (lang === 'ar' ? 'تم النسخ بنجاح' : 'Copied') : lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {copiedEmail && (
              <p
                role="status"
                className="text-xs font-bold text-[#22A06B] dark:text-[#4ADE80] flex items-center gap-1.5 pt-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === 'ar' ? `تم النسخ بنجاح: ${copiedEmail}` : `Copied successfully: ${copiedEmail}`}
                </span>
              </p>
            )}
          </div>
        </motion.aside>
      </div>
    </div>
  );
};
