import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, X } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { ChatPanel } from './ChatPanel';

interface FloatingChatbotProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  hiddenOnChatbotPage?: boolean;
}

export const FloatingChatbot: React.FC<FloatingChatbotProps> = ({
  lang,
  onNavigate,
  hiddenOnChatbotPage = false,
}) => {
  const [open, setOpen] = useState(false);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        window.setTimeout(() => triggerBtnRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (hiddenOnChatbotPage) return null;

  // Bottom-left in Arabic RTL, bottom-right in English LTR
  const positionClass = lang === 'ar' ? 'left-4 sm:left-6' : 'right-4 sm:right-6';

  return (
    <div className={`fixed bottom-4 sm:bottom-6 z-40 no-print ${positionClass}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={lang === 'ar' ? 'المساعد التوعوي الذكي' : 'Smart Awareness Chatbot'}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] shadow-2xl rounded-2xl origin-bottom"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.setTimeout(() => triggerBtnRef.current?.focus(), 20);
                }}
                aria-label={lang === 'ar' ? 'إغلاق المحادثة' : 'Close chat'}
                className={`absolute top-2.5 z-10 p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer ${
                  lang === 'ar' ? 'left-10' : 'right-10'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
              <ChatPanel
                lang={lang}
                compact
                onNavigate={(r) => {
                  onNavigate(r);
                  setOpen(false);
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={triggerBtnRef}
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={lang === 'ar' ? 'افتح الشات بوت التوعوي' : 'Open Awareness Chatbot'}
        className="animate-btn-glow inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white font-display font-bold text-sm shadow-xl hover:shadow-2xl transition-all ring-2 ring-white dark:ring-[#38BDF8]/40 cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 animate-icon-pulse" />}
        <span>{lang === 'ar' ? 'اسأل الوعي الذكي' : 'Ask Smart AI'}</span>
      </motion.button>
    </div>
  );
};
