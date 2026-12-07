import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Eye, EyeOff, Info, LogIn, UserPlus } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { UI_STRINGS } from '../data/uiStrings';
import { SiteAnimatedImage } from '../components/SiteAnimatedImage';
import { SkipSectionButton } from '../components/SkipSectionButton';

interface AuthPageProps {
  lang: Lang;
  initialMode?: 'login' | 'signup';
  user: { name: string; email: string } | null;
  onAuthSuccess: (user: { name: string; email: string }, token: string) => void;
  onLogout: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  lang,
  initialMode = 'login',
  user,
  onAuthSuccess,
  onLogout,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setFieldErrors({});
    setError(null);
  }, [initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const nextErrors: { name?: string; email?: string; password?: string } = {};
    if (mode === 'signup' && name.trim().length < 2) {
      nextErrors.name = lang === 'ar' ? 'يرجى إدخال الاسم (حرفان على الأقل).' : 'Please enter your name (min 2 chars).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      nextErrors.password =
        lang === 'ar'
          ? 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.'
          : 'Password must be at least 8 characters long.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }
    setFieldErrors({});

    setLoading(true);
    try {
      const endpoint = mode === 'signup' ? '/api/auth/register' : '/api/auth/login';
      const body =
        mode === 'signup'
          ? { name: name.trim(), email: email.trim(), password }
          : { email: email.trim(), password };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.error === 'EMAIL_EXISTS') {
          setError(lang === 'ar' ? 'هذا البريد مسجل بالفعل في الجلسة الحالية.' : 'This email is already registered in this session.');
        } else if (data?.error === 'INVALID_CREDENTIALS') {
          setError(lang === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' : 'Invalid email or password.');
        } else {
          setError(lang === 'ar' ? 'تعذر إتمام العملية، تحقق من المدخلات.' : 'Request failed, check your inputs.');
        }
      } else if (data?.token && data?.user) {
        setSuccessMsg(
          mode === 'signup'
            ? lang === 'ar'
              ? 'تم إنشاء حساب الجلسة وتشفير كلمة المرور على الخادم بنجاح.'
              : 'Session account created with server-side scrypt password hashing.'
            : lang === 'ar'
              ? 'تم تسجيل الدخول للجلسة بنجاح.'
              : 'Signed in to session successfully.'
        );
        onAuthSuccess(data.user, data.token);
      }
    } catch {
      setError(lang === 'ar' ? 'تعذر الاتصال بالخادم.' : 'Unable to reach authentication server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <motion.section
        data-a11y-section={
          mode === 'signup'
            ? lang === 'ar'
              ? 'إنشاء حساب جديد'
              : 'Sign Up'
            : lang === 'ar'
              ? 'تسجيل الدخول'
              : 'Sign In'
        }
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#38BDF8] shadow-xl overflow-hidden transition-colors"
      >
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'نموذج الحساب' : 'Account Form'}
        />
        <div className="h-40 sm:h-48 relative border-b border-[#B3E5FC] dark:border-[#1E3A63]">
          <SiteAnimatedImage
            theme="auth"
            alt={lang === 'ar' ? 'حماية الحساب والخصوصية' : 'Account Security & Privacy'}
          />
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 bg-[#E3F2FD] dark:bg-[#102544]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
              setFieldErrors({});
            }}
            className={`py-4 font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white'
                : 'text-[#0D47A1] dark:text-[#7DD3FC] hover:bg-[#B3E5FC]/50 dark:hover:bg-[#16345E]'
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>{UI_STRINGS.nav.login[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
              setFieldErrors({});
            }}
            className={`py-4 font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white'
                : 'text-[#0D47A1] dark:text-[#7DD3FC] hover:bg-[#B3E5FC]/50 dark:hover:bg-[#16345E]'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>{UI_STRINGS.nav.signup[lang]}</span>
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {user ? (
            <div className="text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#22A06B] dark:text-[#4ADE80] mx-auto" />
              <h2 className="text-xl font-display font-extrabold text-[#0D47A1] dark:text-[#E3F2FD]">
                {lang === 'ar' ? `مرحبًا، ${user.name}` : `Welcome, ${user.name}`}
              </h2>
              <p className="text-sm text-[#222222] dark:text-[#DCE7F5]">{user.email}</p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'journey', lessonIndex: 0 })}
                  className="px-5 py-2.5 rounded-xl bg-[#0288D1] hover:bg-[#0D47A1] text-white font-bold text-sm cursor-pointer transition-colors"
                >
                  {lang === 'ar' ? 'متابعة الرحلة التعليمية' : 'Continue AI Journey'}
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-5 py-2.5 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] text-[#D64545] dark:text-[#FCA5A5] font-bold text-sm cursor-pointer transition-colors"
                >
                  {lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <AnimatePresence initial={false}>
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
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
                      placeholder={lang === 'ar' ? 'اكتب اسمك...' : 'Your name...'}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
                        fieldErrors.name ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.name}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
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
                  placeholder="student@university.edu"
                  className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
                    fieldErrors.email ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-1">
                  {lang === 'ar' ? 'كلمة المرور (8 أحرف فأكثر)' : 'Password (min 8 characters)'}
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    aria-invalid={Boolean(fieldErrors.password)}
                    placeholder="••••••••"
                    className={`w-full ps-4 pe-11 py-3 rounded-xl bg-[#F4FAFF] dark:bg-[#0A182E] border focus:outline-none focus:border-[#0288D1] dark:focus:border-[#38BDF8] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-[#222222]/50 dark:placeholder:text-[#94A3B8] ${
                      fieldErrors.password ? 'border-[#D64545]' : 'border-[#B3E5FC] dark:border-[#1E3A63]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 -translate-y-1/2 end-3 text-[#0288D1] dark:text-[#38BDF8] hover:text-[#0D47A1] dark:hover:text-[#7DD3FC] cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]">{fieldErrors.password}</p>
                )}
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3 rounded-xl bg-[#D64545]/10 dark:bg-[#D64545]/20 border border-[#D64545] text-xs font-bold text-[#D64545] dark:text-[#FCA5A5]"
                  >
                    {error}
                  </motion.div>
                )}
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="p-3 rounded-xl bg-[#22A06B]/10 dark:bg-[#22A06B]/20 border border-[#22A06B] text-xs font-bold text-[#22A06B] dark:text-[#4ADE80]"
                  >
                    {successMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 text-white font-display font-bold text-sm cursor-pointer animate-btn-glow"
              >
                {loading
                  ? lang === 'ar'
                    ? 'جارٍ المعالجة...'
                    : 'Processing...'
                  : mode === 'signup'
                    ? UI_STRINGS.nav.signup[lang]
                    : UI_STRINGS.nav.login[lang]}
              </motion.button>
            </form>
          )}

          {/* Honest privacy & session note */}
          <div className="p-3.5 rounded-xl bg-[#FFF9EB] dark:bg-[#231C0D] border border-[#D9A441] text-xs text-[#222222] dark:text-[#F5ECD8] flex items-start gap-2">
            <Info className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
            <span>
              {lang === 'ar'
                ? 'ملاحظة أمان وشفافية: تُشفَّر كلمات المرور على الخادم عبر scrypt مع رمز جلسة في الذاكرة فقط (لا تُحفظ كلمات المرور في المتصفح). هذه المصادقة مخصصة للعرض الأكاديمي خلال الجلسة الحالية ولا ترتبط بقاعدة بيانات دائمة خارجية.'
                : 'Security & Transparency Notice: Passwords are hashed server-side using scrypt and never stored in browser storage. Accounts persist for the live academic preview server session without an external database.'}
            </span>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
