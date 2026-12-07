import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Info, Mail, Send } from 'lucide-react';
import type { Lang } from '../types';
import { CONTACT_EMAILS, copyEmailAddress } from '../data/contactEmails';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SectionVisualShowcase } from '../components/SectionVisualShowcase';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface ContactPageProps {
  lang: Lang;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submittedInfo, setSubmittedInfo] = useState<{ id: string } | null>(null);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedInfo(null);

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name =
        lang === 'ar' ? 'يرجى إدخال الاسم بشكل صحيح (حرفان على الأقل).' : 'Please enter a valid name (min 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email =
        lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        lang === 'ar' ? 'يرجى كتابة رسالة واضحة (10 أحرف على الأقل).' : 'Please write a clear message (min 10 characters).';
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
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(lang === 'ar' ? 'تعذر إرسال الرسالة، تأكد من صحة الحقول.' : 'Submission failed, please verify all fields.');
      } else {
        setSubmittedInfo({ id: data.id });
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError(lang === 'ar' ? 'تعذر الاتصال بالخادم حاليًا.' : 'Unable to reach server right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildMailtoHref = (addr: string) =>
    `mailto:${addr}?subject=${encodeURIComponent(
      lang === 'ar' ? 'رسالة من منصة الوعي الذكي' : 'Message from Smart Awareness Platform'
    )}&body=${encodeURIComponent(
      `${name ? `${name} (${email})\n\n` : ''}${message}`
    )}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <motion.section
        data-a11y-section={lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-xl animate-gradient-flow"
      >
        <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'تواصل معنا' : 'Contact Us'} />
        <div
          aria-hidden="true"
          className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative z-10 p-7 sm:p-9 flex flex-col justify-center">
            <h1 className="text-3xl font-display font-extrabold">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#E3F2FD]">
              {lang === 'ar'
                ? 'نرحب باستفسارات الطلاب والباحثين ومقترحات التطوير الأكاديمي للمشروع.'
                : 'We welcome academic inquiries, faculty suggestions, and student feedback.'}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-s border-white/15">
            <SiteAnimatedImage theme="contact" alt={lang === 'ar' ? 'تواصل معنا' : 'Contact Us'} />
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <motion.form
          data-skip-target="true"
          data-a11y-section={lang === 'ar' ? 'نموذج تواصل معنا' : 'Contact Message Form'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          noValidate
          className="relative lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-6 shadow-md space-y-4 transition-colors"
        >
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'نموذج تواصل معنا' : 'Contact Form'} />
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
              className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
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
              className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
                fieldErrors.email ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
              {lang === 'ar' ? 'الرسالة' : 'Message'}
            </label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.message)}
              placeholder={lang === 'ar' ? 'اكتب استفسارك أو ملاحظتك هنا...' : 'Write your question or feedback...'}
              className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
                fieldErrors.message ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
              }`}
            />
            {fieldErrors.message && (
              <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.message}</p>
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

            {submittedInfo && (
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
                      ? 'تم الإرسال بنجاح — تم استلام رسالتك وتسجيلها في خادم المشروع الأكاديمي للجلسة الحالية.'
                      : 'Sent successfully — Your message was received and logged on the academic server for the current session.'}
                  </span>
                </div>
                <p className="text-xs text-[#222222] dark:text-[#DCE7F5]">
                  {lang === 'ar'
                    ? 'ملاحظة شفافية: لا توجد خدمة بريد SMTP خارجية مربوطة للإرسال التلقائي إلى البريد الوارد؛ يمكنك استخدام زر البريد المباشر (mailto) المجاور لإرسال نسخة من تطبيق بريدك.'
                    : 'Transparency notice: External SMTP email forwarding is not configured on this preview server; use the direct mailto button beside this form to send directly from your email client.'}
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
                  ? 'جارٍ الإرسال...'
                  : 'Submitting...'
                : lang === 'ar'
                  ? 'تسجيل الرسالة عبر الخادم'
                  : 'Submit to Project Server'}
            </span>
          </motion.button>
        </motion.form>

        <motion.aside
          data-skip-target="true"
          data-a11y-section={lang === 'ar' ? 'الإرسال عبر البريد الإلكتروني المباشر' : 'Direct Email Channels'}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-5 space-y-4"
        >
          <SkipSectionButton lang={lang} sectionName={lang === 'ar' ? 'البريد المباشر' : 'Direct Email'} />
          <SectionVisualShowcase kind="contact-bridge" compact lang={lang} />

          <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border-2 border-[#B3E5FC] dark:border-[#1E3A63] p-5 shadow-sm space-y-3 transition-colors">
            <h2 className="font-display font-extrabold text-lg text-[#0D47A1] dark:text-[#7DD3FC]">
              {lang === 'ar' ? 'الإرسال عبر البريد الإلكتروني المباشر' : 'Direct Email Option'}
            </h2>
            <p className="text-sm text-[#222222] dark:text-[#DCE7F5] leading-relaxed">
              {lang === 'ar'
                ? 'للمراسلات المباشرة عبر برنامج البريد المثبت على جهازك:'
                : 'To send an email directly using your local email client:'}
            </p>
            <div
              data-skip-group="true"
              data-a11y-section={lang === 'ar' ? 'عناوين البريد الإلكتروني المباشرة' : 'Direct Email Addresses'}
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
                        href={buildMailtoHref(addr)}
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

          <div className="rounded-2xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] p-5 text-xs sm:text-sm text-[#222222] dark:text-[#F5ECD8] flex items-start gap-2.5">
            <Info className="w-5 h-5 text-[#D9A441] shrink-0 mt-0.5" />
            <span>
              {lang === 'ar'
                ? 'يلتزم هذا النموذج بالشفافية الكاملة: يعرض حالة تسجيل الخادم الحالية ويوفر رابط mailto حقيقيًا دون ادعاء إرسال بريدي غير مربوط.'
                : 'This form is fully transparent: it logs to the live server and provides a real mailto fallback rather than claiming external SMTP delivery.'}
            </span>
          </div>
        </motion.aside>
      </div>
    </div>
  );
};
