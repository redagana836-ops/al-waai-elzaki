import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bot, Send, Sparkles, User } from 'lucide-react';
import type { Lang, PageRoute, SectorId } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import { answerFromKnowledgeBase, serializeSiteKnowledge } from '../utils/knowledgeBase';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  suggestedSectorId?: SectorId;
  sourceMode?: 'gemini' | 'kb';
}

interface ChatPanelProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  compact?: boolean;
}

const SUGGESTIONS = {
  ar: [
    'إزاي أستخدم الذكاء الاصطناعي في البحث من غير غش؟',
    'إزاي أعرف الفيديو المزيف؟',
    'إيه ضوابط الخصوصية؟',
    'قطاع التعليم',
  ],
  en: [
    'How do I use AI in research without cheating?',
    'How can I spot a fake deepfake video?',
    'What are the key privacy controls?',
    'Education',
  ],
};

export const ChatPanel: React.FC<ChatPanelProps> = ({ lang, onNavigate, compact = false }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text:
        lang === 'ar'
          ? 'مرحبًا بك في مساعد «الوعي الذكي»! أنا مرتبط بمحتوى القطاعات الستة والضوابط والمصادر الموثقة داخل المنصة. اكتب سؤالك أو اختر أحد الاقتراحات أدناه، أو اكتب اسم قطاع مثل «قطاع التعليم» للانتقال إليه.'
          : 'Welcome to the Smart Awareness Assistant! I am grounded in our six sectors, practical controls, and verified documents. Ask a question, pick a prompt below, or type a sector name like "Education" to jump straight there.',
      sourceMode: 'kb',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [geminiAvailable, setGeminiAvailable] = useState<boolean | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setGeminiAvailable(Boolean(d?.geminiConfigured)))
      .catch(() => setGeminiAvailable(false));
  }, []);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [
            {
              ...prev[0],
              text:
                lang === 'ar'
                  ? 'مرحبًا بك في مساعد «الوعي الذكي»! أنا مرتبط بمحتوى القطاعات الستة والضوابط والمصادر الموثقة داخل المنصة. اكتب سؤالك أو اختر أحد الاقتراحات أدناه، أو اكتب اسم قطاع مثل «قطاع التعليم» للانتقال إليه.'
                  : 'Welcome to the Smart Awareness Assistant! I am grounded in our six sectors, practical controls, and verified documents. Ask a question, pick a prompt below, or type a sector name like "Education" to jump straight there.',
            },
          ]
        : prev
    );
  }, [lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  const detectNavigationSector = (text: string): SectorId | undefined => {
    const q = text.trim().toLowerCase();
    for (const s of SECTORS_DATA) {
      if (
        q.includes(s.name.ar.toLowerCase()) ||
        q.includes(`قطاع ${s.name.ar.toLowerCase()}`) ||
        q.includes(s.name.en.toLowerCase())
      ) {
        return s.id;
      }
    }
    return undefined;
  };

  const handleSend = async (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsLoading(true);

    // Check explicit sector navigation shortcut first
    const kbResult = answerFromKnowledgeBase(text, lang);
    const directNav = detectNavigationSector(text);

    // If Gemini backend is configured, request a grounded response with a timeout; otherwise transparently use KB
    if (geminiAvailable) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 12000);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: text,
            lang,
            siteKnowledge: serializeSiteKnowledge(lang),
            history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) {
            setMessages((prev) => [
              ...prev,
              {
                id: `b-${Date.now()}`,
                role: 'bot',
                text: data.reply,
                suggestedSectorId: directNav || kbResult.suggestedSectorId,
                sourceMode: 'gemini',
              },
            ]);
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // Fallback transparently to local KB below
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        role: 'bot',
        text: kbResult.reply,
        suggestedSectorId: kbResult.suggestedSectorId || directNav,
        sourceMode: 'kb',
      },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0D1E38] rounded-2xl border-2 border-[#B3E5FC] dark:border-[#1E3A63] overflow-hidden shadow-lg transition-colors">
      {/* Header Bar */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#0D47A1] to-[#0288D1] text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm md:text-base leading-tight">
              {lang === 'ar' ? 'مساعد الوعي الذكي' : 'Smart Awareness Assistant'}
            </h3>
            <p className="text-[11px] text-[#E3F2FD]">
              {geminiAvailable
                ? lang === 'ar'
                  ? 'نموذج Gemini مرتبط بمحتوى المنصة'
                  : 'Gemini AI grounded in site knowledge'
                : lang === 'ar'
                  ? 'مساعد قاعدة معرفة المنصة والأسئلة الموثقة'
                  : 'Platform Knowledge Base Assistant (grounded)'}
            </p>
          </div>
        </div>
        <Sparkles className="w-4 h-4 text-[#B3E5FC] shrink-0 animate-icon-pulse" />
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className={`flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7FBFF] dark:bg-[#08152B] ${
          compact ? 'min-h-[270px] max-h-[340px]' : 'min-h-[380px] max-h-[500px]'
        }`}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const sectorObj = msg.suggestedSectorId
              ? SECTORS_DATA.find((s) => s.id === msg.suggestedSectorId)
              : undefined;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={`flex items-start gap-2.5 ${
                  msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-[#0D47A1] text-white'
                      : 'bg-[#0288D1] text-white'
                  }`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white'
                      : 'bg-white dark:bg-[#102544] text-[#222222] dark:text-[#E6EEF8] border border-[#B3E5FC] dark:border-[#1E3A63]'
                  }`}
                >
                  {msg.text}
                  {msg.role === 'bot' && sectorObj && (
                    <div className="mt-2.5 pt-2 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate({ page: 'sector', sectorId: sectorObj.id })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3F2FD] dark:bg-[#16325B] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#7DD3FC] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>
                          {lang === 'ar'
                            ? `الانتقال إلى قطاع ${sectorObj.name.ar}`
                            : `Open ${sectorObj.name.en} Sector`}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-xs text-[#0288D1] dark:text-[#7DD3FC] font-medium px-2"
          >
            <Bot className="w-4 h-4 animate-bounce" />
            <span>{lang === 'ar' ? 'جارٍ البحث في محتوى المنصة...' : 'Checking platform knowledge...'}</span>
          </motion.div>
        )}
      </div>

      {/* Suggested Prompts */}
      <div className="px-3 py-2 bg-[#E3F2FD]/70 dark:bg-[#0B1B34] border-t border-[#B3E5FC] dark:border-[#1E3A63] flex flex-wrap gap-1.5">
        {SUGGESTIONS[lang].map((sug, idx) => (
          <motion.button
            key={idx}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSend(sug)}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#102544] hover:bg-[#0288D1] dark:hover:bg-[#0288D1] text-[#0D47A1] dark:text-[#E3F2FD] hover:text-white border border-[#B3E5FC] dark:border-[#1E3A63] font-medium transition-colors cursor-pointer text-start"
          >
            {sug}
          </motion.button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white dark:bg-[#0D1E38] border-t border-[#B3E5FC] dark:border-[#1E3A63] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'اكتب سؤالك أو اسم القطاع هنا...'
              : 'Type your question or a sector name...'
          }
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] focus:outline-none focus:border-[#0288D1] text-sm text-[#222222] dark:text-[#E6EEF8] placeholder:text-slate-500 dark:placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label={lang === 'ar' ? 'إرسال' : 'Send'}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0288D1] to-[#0D47A1] hover:opacity-95 disabled:opacity-50 text-white font-semibold text-sm inline-flex items-center gap-1.5 transition-opacity cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">{lang === 'ar' ? 'إرسال' : 'Send'}</span>
        </button>
      </form>
    </div>
  );
};
