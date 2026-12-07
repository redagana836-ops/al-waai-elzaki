import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Contrast,
  EyeOff,
  Keyboard,
  Minus,
  Moon,
  MousePointer2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Square,
  Sun,
  Type,
  UserRound,
  Volume2,
  X,
} from 'lucide-react';
import type { Lang } from '../types';
import {
  chunkReadableSegments,
  collectSemanticQueue,
  findStartChunkIndex,
  formatTextForSpeech,
  skipCurrentSection,
  type ReadableSegment,
  type SpeechSpeed,
  type VoiceGender,
} from '../utils/a11yController';

interface AccessibilityPrefs {
  fontScale: number;
  highContrast: boolean;
  largeCursor: boolean;
  dyslexiaFont: boolean;
  keyboardNav: boolean;
  voiceGender: VoiceGender;
  speechSpeed: SpeechSpeed;
}

const DEFAULT_PREFS: AccessibilityPrefs = {
  fontScale: 100,
  highContrast: false,
  largeCursor: false,
  dyslexiaFont: false,
  keyboardNav: false,
  voiceGender: 'female',
  speechSpeed: 'normal',
};

const STORAGE_KEY = 'waai_a11y_prefs';

const SPEED_RATE: Record<SpeechSpeed, number> = {
  slow: 0.82,
  normal: 1.0,
  fast: 1.25,
};

function loadSavedPrefs(): AccessibilityPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return {
      fontScale:
        typeof parsed?.fontScale === 'number' && parsed.fontScale >= 85 && parsed.fontScale <= 145
          ? parsed.fontScale
          : 100,
      highContrast: Boolean(parsed?.highContrast),
      largeCursor: Boolean(parsed?.largeCursor),
      dyslexiaFont: Boolean(parsed?.dyslexiaFont),
      keyboardNav: Boolean(parsed?.keyboardNav),
      voiceGender: parsed?.voiceGender === 'male' ? 'male' : 'female',
      speechSpeed:
        parsed?.speechSpeed === 'slow' || parsed?.speechSpeed === 'fast'
          ? parsed.speechSpeed
          : 'normal',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

interface AccessibilityMenuProps {
  lang: Lang;
  theme: 'light' | 'dark';
  onSetTheme: (next: 'light' | 'dark') => void;
  stopAnimations: boolean;
  onSetStopAnimations: (next: boolean) => void;
  routeKey: string;
}

export const AccessibilityMenu: React.FC<AccessibilityMenuProps> = ({
  lang,
  theme,
  onSetTheme,
  stopAnimations,
  onSetStopAnimations,
  routeKey,
}) => {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(() => loadSavedPrefs());
  const [speechState, setSpeechState] = useState<'idle' | 'loading' | 'speaking' | 'paused'>('idle');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Audio playback refs for seamless natural Gemini TTS chunk streaming
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const chunksRef = useRef<ReadableSegment[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const sessionTokenRef = useRef<number>(0);
  const ttsBlobCacheRef = useRef<Map<string, Blob>>(new Map());
  const ttsInFlightRef = useRef<Map<string, Promise<Blob | null>>>(new Map());
  const pauseTimerRef = useRef<number | null>(null);
  const abortControllersRef = useRef<Set<AbortController>>(new Set());

  // Keep latest settings in refs for callbacks
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const langRef = useRef(lang);
  langRef.current = lang;
  const speechStateRef = useRef(speechState);
  speechStateRef.current = speechState;

  // Sync preferences immediately to <html> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = prefs.fontScale === 100 ? '' : `${prefs.fontScale}%`;
    root.classList.toggle('a11y-high-contrast', prefs.highContrast);
    root.classList.toggle('a11y-large-cursor', prefs.largeCursor);
    root.classList.toggle('a11y-dyslexia-font', prefs.dyslexiaFont);
    root.classList.toggle('a11y-keyboard-nav', prefs.keyboardNav);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-stop-animations', stopAnimations);
  }, [stopAnimations]);

  // Apply real-time speed updates on active HTMLAudioElement
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEED_RATE[prefs.speechSpeed];
    }
  }, [prefs.speechSpeed]);

  const stopAllAudio = useCallback(() => {
    sessionTokenRef.current += 1;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    abortControllersRef.current.forEach((ctrl) => ctrl.abort());
    abortControllersRef.current.clear();

    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechState('idle');
  }, []);

  const fetchNaturalTtsBlob = useCallback(
    async (text: string, activeLang: Lang, voiceGender: VoiceGender): Promise<Blob | null> => {
      const cleanText = text.trim().slice(0, 1200);
      if (!cleanText) return null;
      const cacheKey = `${activeLang}:${voiceGender}:screen_reader:${cleanText}`;

      const cached = ttsBlobCacheRef.current.get(cacheKey);
      if (cached) return cached;

      const existing = ttsInFlightRef.current.get(cacheKey);
      if (existing) return existing;

      const controller = new AbortController();
      abortControllersRef.current.add(controller);

      const promise = (async () => {
        try {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: cleanText,
              lang: activeLang,
              voiceGender,
              mode: 'screen_reader',
            }),
            signal: controller.signal,
          });
          if (!res.ok) return null;
          const blob = await res.blob();
          if (blob.size <= 44) return null;

          if (ttsBlobCacheRef.current.size >= 40) {
            const oldest = ttsBlobCacheRef.current.keys().next().value;
            if (oldest) ttsBlobCacheRef.current.delete(oldest);
          }
          ttsBlobCacheRef.current.set(cacheKey, blob);
          return blob;
        } catch {
          return null;
        } finally {
          abortControllersRef.current.delete(controller);
          ttsInFlightRef.current.delete(cacheKey);
        }
      })();

      ttsInFlightRef.current.set(cacheKey, promise);
      return promise;
    },
    []
  );

  const fallbackSpeakBrowser = useCallback(
    (text: string, activeLang: Lang, rate: number, onDone: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        onDone();
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = activeLang === 'ar' ? 'ar-EG' : 'en-US';
      utterance.rate = rate;
      const voices = synth.getVoices();
      const matched =
        voices.find((v) => v.lang.toLowerCase().startsWith(activeLang === 'ar' ? 'ar-eg' : 'en')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(activeLang));
      if (matched) utterance.voice = matched;
      utterance.onend = onDone;
      utterance.onerror = onDone;
      synth.speak(utterance);
    },
    []
  );

  const playChunkAt = useCallback(
    async (index: number, token: number) => {
      if (token !== sessionTokenRef.current) return;
      const chunks = chunksRef.current;
      if (index < 0 || index >= chunks.length) {
        stopAllAudio();
        return;
      }

      chunkIndexRef.current = index;
      const chunk = chunks[index];
      setSpeechState('loading');

      const activeLang = langRef.current;
      const { voiceGender, speechSpeed } = prefsRef.current;
      const speedRate = SPEED_RATE[speechSpeed];

      // Prefetch upcoming chunks in the background for seamless transitions
      if (index + 1 < chunks.length) {
        void fetchNaturalTtsBlob(chunks[index + 1].text, activeLang, voiceGender);
      }
      if (index + 2 < chunks.length) {
        void fetchNaturalTtsBlob(chunks[index + 2].text, activeLang, voiceGender);
      }

      const blob = await fetchNaturalTtsBlob(chunk.text, activeLang, voiceGender);
      if (token !== sessionTokenRef.current) return;

      if (blob) {
        if (audioUrlRef.current) {
          URL.revokeObjectURL(audioUrlRef.current);
          audioUrlRef.current = null;
        }
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;

        if (!audioRef.current) {
          audioRef.current = new Audio();
        }
        const audio = audioRef.current;
        audio.src = url;
        audio.playbackRate = speedRate;

        const advance = () => {
          if (token !== sessionTokenRef.current) return;
          pauseTimerRef.current = window.setTimeout(() => {
            void playChunkAt(index + 1, token);
          }, 220);
        };

        audio.onended = advance;
        audio.onerror = advance;

        try {
          await audio.play();
          if (token !== sessionTokenRef.current) return;
          setSpeechState('speaking');
        } catch {
          fallbackSpeakBrowser(chunk.text, activeLang, speedRate, advance);
          setSpeechState('speaking');
        }
      } else {
        setSpeechState('speaking');
        fallbackSpeakBrowser(chunk.text, activeLang, speedRate, () => {
          if (token !== sessionTokenRef.current) return;
          pauseTimerRef.current = window.setTimeout(() => {
            void playChunkAt(index + 1, token);
          }, 220);
        });
      }
    },
    [fallbackSpeakBrowser, fetchNaturalTtsBlob, stopAllAudio]
  );

  const speakShortNotice = useCallback(
    async (text: string, resumeAfterTarget?: HTMLElement) => {
      const wasReading =
        speechStateRef.current === 'speaking' || speechStateRef.current === 'loading';
      stopAllAudio();
      const token = sessionTokenRef.current;
      const activeLang = langRef.current;
      const { voiceGender, speechSpeed } = prefsRef.current;
      const speedRate = SPEED_RATE[speechSpeed];
      const cleanNotice = formatTextForSpeech(text, activeLang);

      const continueInSection = () => {
        if (!wasReading || token !== sessionTokenRef.current) return;
        const segments = collectSemanticQueue(activeLang);
        const chunks = chunkReadableSegments(segments);
        chunksRef.current = chunks;
        let nextIdx = 0;
        if (resumeAfterTarget) {
          const found = chunks.findIndex((c) => c.sectionElement === resumeAfterTarget);
          if (found >= 0) nextIdx = found;
        }
        void playChunkAt(nextIdx, token);
      };

      const blob = await fetchNaturalTtsBlob(cleanNotice, activeLang, voiceGender);
      if (token !== sessionTokenRef.current) return;

      if (blob) {
        if (audioUrlRef.current) {
          URL.revokeObjectURL(audioUrlRef.current);
          audioUrlRef.current = null;
        }
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;
        if (!audioRef.current) audioRef.current = new Audio();
        const audio = audioRef.current;
        audio.src = url;
        audio.playbackRate = speedRate;
        audio.onended = () => {
          setSpeechState('idle');
          continueInSection();
        };
        audio.onerror = () => {
          setSpeechState('idle');
          continueInSection();
        };
        try {
          await audio.play();
          setSpeechState('speaking');
        } catch {
          fallbackSpeakBrowser(cleanNotice, activeLang, speedRate, () => {
            setSpeechState('idle');
            continueInSection();
          });
        }
      } else {
        fallbackSpeakBrowser(cleanNotice, activeLang, speedRate, () => {
          setSpeechState('idle');
          continueInSection();
        });
      }
    },
    [fallbackSpeakBrowser, fetchNaturalTtsBlob, playChunkAt, stopAllAudio]
  );

  const performSectionSkip = useCallback(
    (sourceEl?: HTMLElement | null) => {
      const result = skipCurrentSection(langRef.current, stopAnimations, sourceEl);
      if (!result) return;
      const announcement =
        langRef.current === 'ar'
          ? `تم تخطي القسم، أنت الآن في قسم ${result.targetLabel}`
          : `Section skipped, you are now in ${result.targetLabel}`;
      setLiveAnnouncement(announcement);
      void speakShortNotice(announcement, result.targetElement);
    },
    [speakShortNotice, stopAnimations]
  );

  // Keyboard shortcuts: Alt+M works globally across the entire site; Esc closes menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.altKey && (e.code === 'KeyM' || e.key.toLowerCase() === 'm')) {
        e.preventDefault();
        performSectionSkip();
      }
    };

    const onTriggerSkip = (evt: Event) => {
      const custom = evt as CustomEvent<{ sourceEl?: HTMLElement | null }>;
      performSectionSkip(custom.detail?.sourceEl ?? null);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('waai:trigger-skip', onTriggerSkip);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('waai:trigger-skip', onTriggerSkip);
    };
  }, [open, performSectionSkip]);

  // Stop speech cleanly on route/language change or unmount
  useEffect(() => {
    stopAllAudio();
    setLiveAnnouncement('');
  }, [routeKey, lang, stopAllAudio]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  const handleToggleSpeech = () => {
    if (speechState === 'speaking') {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
      setSpeechState('paused');
      return;
    }

    if (speechState === 'paused') {
      if (audioRef.current && audioRef.current.src) {
        audioRef.current.playbackRate = SPEED_RATE[prefs.speechSpeed];
        void audioRef.current.play();
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.resume();
      }
      setSpeechState('speaking');
      return;
    }

    if (speechState === 'loading') {
      stopAllAudio();
      return;
    }

    // Start reading from user's CURRENT focused or visible viewport position
    stopAllAudio();
    const segments = collectSemanticQueue(lang);
    const chunks = chunkReadableSegments(segments);
    if (chunks.length === 0) return;

    chunksRef.current = chunks;
    const startIndex = findStartChunkIndex(chunks);
    const token = sessionTokenRef.current;
    void playChunkAt(startIndex, token);
  };

  const handleVoiceChange = (nextGender: VoiceGender) => {
    if (nextGender === prefs.voiceGender) return;
    setPrefs((p) => ({ ...p, voiceGender: nextGender }));
    if (speechState === 'speaking' || speechState === 'loading') {
      const resumeIdx = chunkIndexRef.current;
      stopAllAudio();
      window.setTimeout(() => {
        if (chunksRef.current.length > 0) {
          void playChunkAt(resumeIdx, sessionTokenRef.current);
        }
      }, 40);
    }
  };

  const handleStopSpeech = () => {
    stopAllAudio();
  };

  const handleResetAll = () => {
    setPrefs(DEFAULT_PREFS);
    onSetStopAnimations(false);
    onSetTheme('light');
    stopAllAudio();
    document.documentElement.style.fontSize = '';
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const activeCount =
    (prefs.fontScale !== 100 ? 1 : 0) +
    (prefs.highContrast ? 1 : 0) +
    (theme === 'dark' ? 1 : 0) +
    (stopAnimations ? 1 : 0) +
    (prefs.largeCursor ? 1 : 0) +
    (prefs.dyslexiaFont ? 1 : 0) +
    (prefs.keyboardNav ? 1 : 0) +
    (speechState !== 'idle' ? 1 : 0);

  // Opposite side of FloatingChatbot (Chatbot is bottom-left in AR, bottom-right in EN)
  const dockSideClass = lang === 'ar' ? 'right-4 sm:right-6' : 'left-4 sm:left-6';
  const panelAlignClass = lang === 'ar' ? 'right-0 origin-bottom-right' : 'left-0 origin-bottom-left';

  return (
    <>
      {/* Accessible Live Region announcing Alt+M Section Skips */}
      <div
        role="status"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {liveAnnouncement}
      </div>

      {/* Keyboard-Only Navigation Floating Quick Bar */}
      {prefs.keyboardNav && (
        <div
          role="region"
          aria-label={lang === 'ar' ? 'شريط التنقل بلوحة المفاتيح' : 'Keyboard navigation bar'}
          className="fixed top-14 inset-x-0 z-50 flex justify-center px-3 pointer-events-none no-print"
        >
          <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#0D47A1] text-white border-2 border-[#D9A441] shadow-2xl text-xs font-bold">
            <Keyboard className="w-4 h-4 text-[#FFE082] shrink-0" />
            <span>
              {lang === 'ar'
                ? 'اضغط ALT + M لتخطي القسم الحالي والانتقال للقسم التالي · Tab للتنقل · Enter للتشغيل · Esc للإغلاق'
                : 'Press ALT + M to skip current section to next · Tab to move · Enter to activate · Esc to close'}
            </span>
            <button
              type="button"
              onClick={() => performSectionSkip()}
              className="px-2.5 py-1 rounded-lg bg-[#D9A441] text-[#061F4D] font-extrabold hover:bg-[#FFE082] cursor-pointer"
            >
              {lang === 'ar' ? 'تخطي القسم التالي (Alt+M)' : 'Skip Section (Alt+M)'}
            </button>
          </div>
        </div>
      )}

      <div className={`fixed bottom-4 sm:bottom-6 z-40 no-print ${dockSideClass}`}>
        <AnimatePresence>
          {open && (
            <motion.div
              ref={panelRef}
              id="accessibility-menu-panel"
              data-a11y-panel="true"
              role="dialog"
              aria-modal="false"
              aria-label={lang === 'ar' ? 'قائمة إمكانية الوصول' : 'Accessibility Menu'}
              initial={stopAnimations ? false : { opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={stopAnimations ? undefined : { opacity: 0, y: 14, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={`absolute bottom-20 ${panelAlignClass} w-[calc(100vw-2rem)] sm:w-[390px] max-h-[80vh] flex flex-col rounded-3xl bg-white dark:bg-[#0D1E38] border-2 border-[#0288D1] dark:border-[#38BDF8] shadow-2xl overflow-hidden`}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <AccessibilitySymbolIcon className="w-5 h-5 text-white" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-base leading-tight truncate">
                      {lang === 'ar' ? 'إمكانية الوصول' : 'Accessibility Tools'}
                    </h2>
                    <p className="text-[11px] text-[#E3F2FD] truncate">
                      {lang === 'ar' ? 'صوت طبيعي وقراءة وتنقل كامل بالكيبورد' : 'Natural human voice & full keyboard control'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={lang === 'ar' ? 'إغلاق قائمة إمكانية الوصول' : 'Close accessibility menu'}
                  className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Options List */}
              <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-[#F4FAFF]/70 dark:bg-[#08152B]/70">
                {/* 1. Font Size Stepper */}
                <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] p-3.5 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      <Type className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8]" />
                      <span>{lang === 'ar' ? 'حجم الخط' : 'Font Size'}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] text-xs font-display font-extrabold text-[#0288D1] dark:text-[#38BDF8] tabular-nums">
                      {prefs.fontScale}%
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPrefs((p) => ({ ...p, fontScale: Math.max(85, p.fontScale - 10) }))
                      }
                      disabled={prefs.fontScale <= 85}
                      aria-label={lang === 'ar' ? 'تصغير الخط' : 'Decrease font size'}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] hover:text-white disabled:opacity-40 text-[#0D47A1] dark:text-[#E3F2FD] font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'تصغير' : 'Smaller'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrefs((p) => ({ ...p, fontScale: 100 }))}
                      className="py-2 rounded-xl bg-white dark:bg-[#08152B] border border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1] text-[#0D47A1] dark:text-[#7DD3FC] font-bold text-xs tabular-nums transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'عادي 100%' : 'Normal 100%'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPrefs((p) => ({ ...p, fontScale: Math.min(145, p.fontScale + 10) }))
                      }
                      disabled={prefs.fontScale >= 145}
                      aria-label={lang === 'ar' ? 'تكبير الخط' : 'Increase font size'}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#0288D1] hover:text-white disabled:opacity-40 text-[#0D47A1] dark:text-[#E3F2FD] font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'تكبير' : 'Larger'}</span>
                    </button>
                  </div>
                </div>

                {/* 2. Light / Dark Mode Switcher */}
                <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] p-3.5 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      {theme === 'dark' ? (
                        <Moon className="w-4 h-4 text-[#D9A441]" />
                      ) : (
                        <Sun className="w-4 h-4 text-[#D9A441]" />
                      )}
                      <span>{lang === 'ar' ? 'وضع الألوان' : 'Color Mode'}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={theme === 'light'}
                      onClick={() => onSetTheme('light')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        theme === 'light'
                          ? 'bg-[#0288D1] text-white border-[#0288D1] shadow-sm'
                          : 'bg-[#F4FAFF] dark:bg-[#08152B] text-[#0D47A1] dark:text-[#DCE7F5] border-[#B3E5FC] dark:border-[#1E3A63]'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'ألوان فاتحة' : 'Light Mode'}</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={theme === 'dark'}
                      onClick={() => onSetTheme('dark')}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-[#0D47A1] text-white border-[#38BDF8] shadow-sm'
                          : 'bg-[#F4FAFF] dark:bg-[#08152B] text-[#0D47A1] dark:text-[#DCE7F5] border-[#B3E5FC] dark:border-[#1E3A63]'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'ألوان داكنة' : 'Dark Mode'}</span>
                    </button>
                  </div>
                </div>

                {/* 3. Natural Human-Like Screen Reader + Voice & Speed Settings */}
                <div className="rounded-2xl bg-white dark:bg-[#0D1E38] border border-[#B3E5FC] dark:border-[#1E3A63] p-3.5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-display font-bold text-sm text-[#0D47A1] dark:text-[#7DD3FC]">
                      <Volume2 className="w-4 h-4 text-[#0288D1] dark:text-[#38BDF8]" />
                      <span>{lang === 'ar' ? 'قراءة الصفحة بصوت بشري طبيعي' : 'Natural Page Reader'}</span>
                    </div>
                    {(speechState === 'speaking' || speechState === 'loading') && (
                      <span className="text-[11px] font-bold text-[#22A06B] dark:text-[#4ADE80]">
                        {speechState === 'loading'
                          ? lang === 'ar'
                            ? 'جارٍ التحضير'
                            : 'Preparing'
                          : lang === 'ar'
                            ? 'جارٍ القراءة'
                            : 'Reading'}
                      </span>
                    )}
                  </div>

                  {/* Voice Gender Choice: Female vs Male */}
                  <div>
                    <div className="text-[11px] font-bold text-[#0D47A1] dark:text-[#B3E5FC] mb-1.5 flex items-center gap-1.5">
                      <UserRound className="w-3.5 h-3.5 text-[#0288D1]" />
                      <span>{lang === 'ar' ? 'اختيار الصوت' : 'Voice Selection'}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        aria-pressed={prefs.voiceGender === 'female'}
                        onClick={() => handleVoiceChange('female')}
                        className={`py-1.5 px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          prefs.voiceGender === 'female'
                            ? 'bg-[#0288D1] text-white border-[#0288D1]'
                            : 'bg-[#F4FAFF] dark:bg-[#08152B] text-[#0D47A1] dark:text-[#DCE7F5] border-[#B3E5FC] dark:border-[#1E3A63]'
                        }`}
                      >
                        {lang === 'ar' ? 'صوت نسائي' : 'Female Voice'}
                      </button>
                      <button
                        type="button"
                        aria-pressed={prefs.voiceGender === 'male'}
                        onClick={() => handleVoiceChange('male')}
                        className={`py-1.5 px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          prefs.voiceGender === 'male'
                            ? 'bg-[#0288D1] text-white border-[#0288D1]'
                            : 'bg-[#F4FAFF] dark:bg-[#08152B] text-[#0D47A1] dark:text-[#DCE7F5] border-[#B3E5FC] dark:border-[#1E3A63]'
                        }`}
                      >
                        {lang === 'ar' ? 'صوت رجالي' : 'Male Voice'}
                      </button>
                    </div>
                  </div>

                  {/* Voice Speed Choice: Slow / Normal / Fast */}
                  <div>
                    <div className="text-[11px] font-bold text-[#0D47A1] dark:text-[#B3E5FC] mb-1.5">
                      {lang === 'ar' ? 'سرعة الصوت' : 'Reading Speed'}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'slow' as const, ar: 'بطيء', en: 'Slow' },
                          { id: 'normal' as const, ar: 'طبيعي', en: 'Normal' },
                          { id: 'fast' as const, ar: 'سريع', en: 'Fast' },
                        ] as const
                      ).map((sp) => (
                        <button
                          key={sp.id}
                          type="button"
                          aria-pressed={prefs.speechSpeed === sp.id}
                          onClick={() => setPrefs((p) => ({ ...p, speechSpeed: sp.id }))}
                          className={`py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            prefs.speechSpeed === sp.id
                              ? 'bg-[#0D47A1] dark:bg-[#0288D1] text-white border-[#0D47A1] dark:border-[#38BDF8]'
                              : 'bg-[#F4FAFF] dark:bg-[#08152B] text-[#0D47A1] dark:text-[#DCE7F5] border-[#B3E5FC] dark:border-[#1E3A63]'
                          }`}
                        >
                          {sp[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Play / Pause / Stop Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleSpeech}
                      className={`flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        speechState === 'speaking' || speechState === 'loading'
                          ? 'bg-[#D9A441] text-[#061F4D]'
                          : 'bg-[#0288D1] hover:bg-[#0D47A1] text-white'
                      }`}
                    >
                      {speechState === 'speaking' ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'إيقاف مؤقت' : 'Pause'}</span>
                        </>
                      ) : speechState === 'loading' ? (
                        <>
                          <Square className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'جارٍ التشغيل...' : 'Loading...'}</span>
                        </>
                      ) : speechState === 'paused' ? (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'استكمال القراءة' : 'Resume'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'تشغيل من موضعي الحالي' : 'Play From Here'}</span>
                        </>
                      )}
                    </button>
                    {speechState !== 'idle' && (
                      <button
                        type="button"
                        onClick={handleStopSpeech}
                        aria-label={lang === 'ar' ? 'إيقاف القراءة' : 'Stop reading'}
                        className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#D64545] hover:opacity-90 text-white text-xs font-bold cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'إيقاف' : 'Stop'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* 4. Toggle Grid for Instant Visual & Interaction Modes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <A11yToggleButton
                    active={prefs.highContrast}
                    onClick={() => setPrefs((p) => ({ ...p, highContrast: !p.highContrast }))}
                    icon={Contrast}
                    label={lang === 'ar' ? 'التباين العالي' : 'High Contrast'}
                    hint={lang === 'ar' ? 'لضعاف البصر' : 'High readability'}
                  />

                  <A11yToggleButton
                    active={stopAnimations}
                    onClick={() => onSetStopAnimations(!stopAnimations)}
                    icon={EyeOff}
                    label={lang === 'ar' ? 'إيقاف الحركات' : 'Stop Animations'}
                    hint={lang === 'ar' ? 'تثبيت الصفحة' : 'Zero motion'}
                  />

                  <A11yToggleButton
                    active={prefs.largeCursor}
                    onClick={() => setPrefs((p) => ({ ...p, largeCursor: !p.largeCursor }))}
                    icon={MousePointer2}
                    label={lang === 'ar' ? 'تكبير المؤشر' : 'Large Cursor'}
                    hint={lang === 'ar' ? 'مؤشر واضح وكبير' : 'Enlarged pointer'}
                  />

                  <A11yToggleButton
                    active={prefs.dyslexiaFont}
                    onClick={() => setPrefs((p) => ({ ...p, dyslexiaFont: !p.dyslexiaFont }))}
                    icon={Type}
                    label={lang === 'ar' ? 'خط عسر القراءة' : 'Dyslexia Font'}
                    hint={lang === 'ar' ? 'تباعد ووضوح أعلى' : 'Clear spacing'}
                  />

                  <div className="sm:col-span-2">
                    <A11yToggleButton
                      active={prefs.keyboardNav}
                      onClick={() => setPrefs((p) => ({ ...p, keyboardNav: !p.keyboardNav }))}
                      icon={Keyboard}
                      label={lang === 'ar' ? 'التنقل بالكيبورد فقط' : 'Keyboard-Only Navigation'}
                      hint={
                        lang === 'ar'
                          ? 'اضغط ALT + M لتخطي القسم الحالي والانتقال للقسم التالي'
                          : 'Press ALT + M to skip the current section and move to the next section'
                      }
                    />
                  </div>
                </div>

                {/* Clear ALT + M Shortcut Guide & Skip Now Button */}
                <div className="rounded-2xl bg-[#E3F2FD]/80 dark:bg-[#102544] border border-[#0288D1]/50 dark:border-[#38BDF8]/40 p-3 text-xs space-y-2">
                  <p className="font-bold text-[#0D47A1] dark:text-[#7DD3FC] leading-relaxed">
                    {lang === 'ar'
                      ? 'اضغط ALT + M لتخطي القسم الحالي والانتقال للقسم التالي'
                      : 'Press ALT + M to skip the current section and move to the next section'}
                  </p>
                  <button
                    type="button"
                    onClick={() => performSectionSkip()}
                    className="w-full py-2 px-3 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] hover:opacity-95 text-white font-bold text-xs transition-opacity cursor-pointer"
                  >
                    {lang === 'ar' ? 'تخطي للقسم التالي الآن (ALT + M)' : 'Skip to Next Section Now (ALT + M)'}
                  </button>
                </div>
              </div>

              {/* Footer Reset Button */}
              <div className="p-3.5 bg-white dark:bg-[#0D1E38] border-t border-[#B3E5FC] dark:border-[#1E3A63] shrink-0">
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] hover:bg-[#D64545] hover:text-white text-[#0D47A1] dark:text-[#E3F2FD] font-display font-extrabold text-sm transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إعادة تعيين الكل' : 'Reset All Settings'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Always-Visible Large Side Accessibility Trigger Button */}
        <motion.button
          ref={triggerRef}
          type="button"
          whileHover={stopAnimations ? undefined : { scale: 1.07, y: -2 }}
          whileTap={stopAnimations ? undefined : { scale: 0.94 }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="accessibility-menu-panel"
          aria-label={lang === 'ar' ? 'فتح قائمة إمكانية الوصول' : 'Open Accessibility Menu'}
          title={lang === 'ar' ? 'إمكانية الوصول' : 'Accessibility'}
          className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA] text-white shadow-2xl ring-4 transition-all cursor-pointer ${
            open
              ? 'ring-[#D9A441]'
              : 'ring-white dark:ring-[#38BDF8]/50 hover:ring-[#FFE082]'
          }`}
        >
          {open ? (
            <X className="w-7 h-7" />
          ) : (
            <AccessibilitySymbolIcon className="w-8 h-8" />
          )}
          {activeCount > 0 && (
            <span
              className="absolute -top-1 -end-1 min-w-[22px] h-[22px] px-1 rounded-full bg-[#D9A441] text-[#061F4D] border-2 border-white dark:border-[#0D1E38] text-[11px] font-display font-extrabold flex items-center justify-center tabular-nums shadow"
              aria-hidden="true"
            >
              {activeCount}
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
};

interface A11yToggleButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  hint: string;
}

const A11yToggleButton: React.FC<A11yToggleButtonProps> = ({
  active,
  onClick,
  icon: Icon,
  label,
  hint,
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`w-full p-3 rounded-2xl border text-start transition-all cursor-pointer flex items-start gap-2.5 ${
      active
        ? 'bg-[#0288D1] text-white border-[#0D47A1] dark:border-[#7DD3FC] shadow-md'
        : 'bg-white dark:bg-[#0D1E38] text-[#0D47A1] dark:text-[#E3F2FD] border-[#B3E5FC] dark:border-[#1E3A63] hover:border-[#0288D1]'
    }`}
  >
    <span
      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
        active
          ? 'bg-white/20 text-[#FFE082]'
          : 'bg-[#E3F2FD] dark:bg-[#102544] text-[#0288D1] dark:text-[#38BDF8]'
      }`}
    >
      <Icon className="w-4 h-4" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block font-display font-bold text-xs sm:text-sm leading-snug">
        {label}
      </span>
      <span
        className={`block text-[11px] mt-0.5 leading-tight ${
          active ? 'text-[#E3F2FD]' : 'text-slate-500 dark:text-[#B3E5FC]/80'
        }`}
      >
        {hint}
      </span>
    </span>
  </button>
);

const AccessibilitySymbolIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none" />
    <path d="M9.5 9.5 L14.5 9.5" />
    <path d="M11 8.5 V14.5 H16.5 L18 19" />
    <path d="M13.5 17.5 A4.5 4.5 0 1 1 8.5 11.5" />
  </svg>
);
