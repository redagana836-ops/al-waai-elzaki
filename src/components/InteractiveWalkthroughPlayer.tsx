import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Info,
  Loader2,
  Lock,
  LogIn,
  Mail,
  MessageSquarePlus,
  Moon,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sun,
  UserCheck,
  UserPlus,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { PLATFORM_GUIDE_VIDEO } from '../data/otherData';
import { SkipSectionButton } from './SkipSectionButton';

interface InteractiveWalkthroughPlayerProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

interface WalkthroughSceneMeta {
  id: string;
  stepNum: number;
  label: { ar: string; en: string };
  actionHint: { ar: string; en: string };
  cursorStart: { x: number; y: number };
  cursorTarget: { x: number; y: number };
  route: PageRoute;
  ctaLabel: { ar: string; en: string };
  estimatedSec: number;
}

const SCENES_META: WalkthroughSceneMeta[] = [
  {
    id: 'home-map',
    stepNum: 1,
    label: { ar: 'الرئيسية والخريطة', en: 'Home & Map' },
    actionHint: { ar: 'اضغط على فرع القطاعات', en: 'Click Sectors branch' },
    cursorStart: { x: 76, y: 28 },
    cursorTarget: { x: 28, y: 54 },
    route: { page: 'sectors' },
    ctaLabel: { ar: 'افتح القطاعات الآن', en: 'Try Sectors Live' },
    estimatedSec: 11,
  },
  {
    id: 'sector-pdf',
    stepNum: 2,
    label: { ar: 'القطاعات و PDF', en: 'Sectors & PDF' },
    actionHint: { ar: 'اضغط لتحميل PDF', en: 'Click Download PDF' },
    cursorStart: { x: 40, y: 66 },
    cursorTarget: { x: 24, y: 31 },
    route: { page: 'sector', sectorId: 'education' },
    ctaLabel: { ar: 'جرّب دليل قطاع التعليم', en: 'Try Education Guide' },
    estimatedSec: 11,
  },
  {
    id: 'smart-scale',
    stepNum: 3,
    label: { ar: 'الميزان الذكي', en: 'Smart Scale' },
    actionHint: { ar: 'اختر «نعم» في التحقق', en: 'Click Yes on Checklist' },
    cursorStart: { x: 70, y: 40 },
    cursorTarget: { x: 24, y: 67 },
    route: { page: 'smart-scale' },
    ctaLabel: { ar: 'جرّب الميزان الذكي', en: 'Try Smart Scale' },
    estimatedSec: 11,
  },
  {
    id: 'journey-quiz',
    stepNum: 4,
    label: { ar: 'الرحلة والاختبار', en: 'Journey & Quiz' },
    actionHint: { ar: 'اختر الإجابة الآمنة', en: 'Select safe answer' },
    cursorStart: { x: 75, y: 38 },
    cursorTarget: { x: 46, y: 61 },
    route: { page: 'quiz' },
    ctaLabel: { ar: 'ابدأ الاختبار التفاعلي', en: 'Take Ethics Quiz' },
    estimatedSec: 11,
  },
  {
    id: 'docs-chat',
    stepNum: 5,
    label: { ar: 'الوثائق والشات بوت', en: 'Docs & Chatbot' },
    actionHint: { ar: 'اضغط لنسخ الاقتباس', en: 'Click Copy Citation' },
    cursorStart: { x: 52, y: 68 },
    cursorTarget: { x: 70, y: 56 },
    route: { page: 'chatbot' },
    ctaLabel: { ar: 'اسأل الشات بوت الآن', en: 'Try Smart Chatbot' },
    estimatedSec: 11,
  },
  {
    id: 'theme-lang',
    stepNum: 6,
    label: { ar: 'الوضع الليلي واللغة', en: 'Theme & Language' },
    actionHint: { ar: 'تبديل الوضع الليلي', en: 'Toggle Dark Mode' },
    cursorStart: { x: 50, y: 58 },
    cursorTarget: { x: 18, y: 14 },
    route: { page: 'search' },
    ctaLabel: { ar: 'جرّب البحث المتقدم', en: 'Try Advanced Search' },
    estimatedSec: 10,
  },
  {
    id: 'auth-login',
    stepNum: 7,
    label: { ar: 'تسجيل الدخول', en: 'Sign In & Account' },
    actionHint: { ar: 'اضغط تسجيل الدخول', en: 'Click Sign In' },
    cursorStart: { x: 16, y: 14 },
    cursorTarget: { x: 66, y: 74 },
    route: { page: 'auth', mode: 'login' },
    ctaLabel: { ar: 'افتح صفحة تسجيل الدخول', en: 'Open Sign In Page' },
    estimatedSec: 13,
  },
  {
    id: 'feedback-notes',
    stepNum: 8,
    label: { ar: 'التعليقات والملاحظات', en: 'Feedback & Notes' },
    actionHint: { ar: 'اضغط أضف ملاحظتك', en: 'Click Post Feedback' },
    cursorStart: { x: 52, y: 38 },
    cursorTarget: { x: 26, y: 78 },
    route: { page: 'home' },
    ctaLabel: { ar: 'أضف ملاحظتك الآن', en: 'Try Feedback Wall' },
    estimatedSec: 12,
  },
  {
    id: 'about-us',
    stepNum: 9,
    label: { ar: 'من نحن', en: 'About Us' },
    actionHint: { ar: 'استعراض أهداف المشروع', en: 'Explore Project Goals' },
    cursorStart: { x: 68, y: 24 },
    cursorTarget: { x: 34, y: 66 },
    route: { page: 'about' },
    ctaLabel: { ar: 'افتح صفحة من نحن', en: 'Open About Page' },
    estimatedSec: 11,
  },
  {
    id: 'contact-us',
    stepNum: 10,
    label: { ar: 'تواصل معنا', en: 'Contact Us' },
    actionHint: { ar: 'اضغط إرسال الرسالة', en: 'Click Send Message' },
    cursorStart: { x: 54, y: 40 },
    cursorTarget: { x: 32, y: 80 },
    route: { page: 'contact' },
    ctaLabel: { ar: 'افتح تواصل معنا', en: 'Open Contact Us' },
    estimatedSec: 11,
  },
];

const SCENE_COUNT = SCENES_META.length;

export const InteractiveWalkthroughPlayer: React.FC<InteractiveWalkthroughPlayerProps> = ({
  lang,
  onNavigate,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0); // 0..1 inside current scene
  const [sceneDurations, setSceneDurations] = useState<number[]>(() =>
    SCENES_META.map((m) => m.estimatedSec)
  );
  const [loadingClip, setLoadingClip] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [manualTriggeredStep, setManualTriggeredStep] = useState<number | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clipCacheRef = useRef<Record<string, (string | null)[]>>({});
  const inFlightClipRef = useRef<Record<string, Promise<string | null> | undefined>>({});
  const fallbackTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const playerIdRef = useRef(`walkthrough-${Math.random().toString(36).slice(2, 9)}`);
  const isPlayingRef = useRef(false);
  const activeSceneRef = useRef(0);
  const langRef = useRef(lang);
  const playTokenRef = useRef(0);

  isPlayingRef.current = isPlaying;
  activeSceneRef.current = activeSceneIndex;
  langRef.current = lang;

  const activeMeta = SCENES_META[activeSceneIndex];

  // If user manually clicks a hotspot inside the current scene, reveal the result immediately
  const effectiveSceneProgress =
    manualTriggeredStep === activeSceneIndex ? Math.max(0.62, sceneProgress) : sceneProgress;

  const isClicking =
    effectiveSceneProgress >= 0.25 && effectiveSceneProgress <= 0.42 && hasStarted;
  const isResultVisible =
    effectiveSceneProgress >= 0.38 && (hasStarted || manualTriggeredStep === activeSceneIndex);

  // Interpolate simulated mouse pointer coordinates smoothly inside active scene
  const cursorRatio = Math.min(1, effectiveSceneProgress / 0.28);
  const easedCursor = 1 - Math.pow(1 - cursorRatio, 3);
  const targetX =
    activeMeta.cursorStart.x +
    (activeMeta.cursorTarget.x - activeMeta.cursorStart.x) * easedCursor;
  const targetY =
    activeMeta.cursorStart.y +
    (activeMeta.cursorTarget.y - activeMeta.cursorStart.y) * easedCursor;
  const cursorLeftPct = lang === 'ar' ? targetX : 100 - targetX;

  // Fetch and cache one WAV clip per scene with retry so every single stage (1..6) gets audio reliably
  const fetchSceneClip = useCallback(
    async (targetLang: Lang, idx: number): Promise<string | null> => {
      if (!clipCacheRef.current[targetLang]) {
        clipCacheRef.current[targetLang] = Array(SCENE_COUNT).fill(null);
      }
      const existingUrl = clipCacheRef.current[targetLang][idx];
      if (existingUrl) return existingUrl;

      const cacheKey = `${targetLang}:${idx}`;
      const pending = inFlightClipRef.current[cacheKey];
      if (pending) {
        return pending;
      }

      const sceneText = PLATFORM_GUIDE_VIDEO.subtitles[idx]?.[targetLang];
      if (!sceneText) return null;

      const promise = (async () => {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const res = await fetch('/api/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: sceneText, lang: targetLang }),
            });
            if (!res.ok) {
              if (res.status === 503) return null; // API key not configured
              if (attempt === 0) {
                await new Promise((r) => setTimeout(r, 400));
                continue;
              }
              return null;
            }
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            clipCacheRef.current[targetLang][idx] = url;

            // Probe natural WAV duration cleanly for accurate timeline bar
            const probe = new Audio(url);
            probe.addEventListener('loadedmetadata', () => {
              if (probe.duration && Number.isFinite(probe.duration)) {
                setSceneDurations((prev) => {
                  const next = [...prev];
                  next[idx] = probe.duration;
                  return next;
                });
              }
            });

            return url;
          } catch {
            if (attempt === 0) {
              await new Promise((r) => setTimeout(r, 400));
              continue;
            }
            return null;
          }
        }
        return null;
      })().finally(() => {
        delete inFlightClipRef.current[cacheKey];
      });

      inFlightClipRef.current[cacheKey] = promise;
      return promise;
    },
    []
  );

  // Preload Scene 0 first, then preload remaining Scenes 1..6 sequentially
  useEffect(() => {
    let cancelled = false;
    playTokenRef.current += 1;
    setIsPlaying(false);
    setHasStarted(false);
    setActiveSceneIndex(0);
    setSceneProgress(0);
    setManualTriggeredStep(null);
    setAudioBlocked(false);
    setAudioUnavailable(false);
    setLoadingClip(false);
    setSceneDurations(SCENES_META.map((m) => m.estimatedSec));

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
    }

    (async () => {
      for (let k = 0; k < SCENE_COUNT; k++) {
        if (cancelled) return;
        const clip = await fetchSceneClip(lang, k);
        if (cancelled) return;
        if (k === 0 && !clip) {
          // Do not abort preloading remaining scenes if one clip fails
          setAudioUnavailable(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [fetchSceneClip, lang]);

  // Revoke blob URLs on unmount
  useEffect(() => {
    const cache = clipCacheRef.current;
    return () => {
      Object.values(cache).forEach((arr) =>
        arr.forEach((u) => {
          if (u) URL.revokeObjectURL(u);
        })
      );
    };
  }, []);

  // Coordinate with other players on HomePage
  useEffect(() => {
    if (isPlaying) {
      window.dispatchEvent(
        new CustomEvent('waai-video-play', { detail: playerIdRef.current })
      );
    }
  }, [isPlaying]);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const otherId = (e as CustomEvent<string>).detail;
      if (otherId !== playerIdRef.current) {
        playTokenRef.current += 1;
        setIsPlaying(false);
        audioRef.current?.pause();
      }
    };
    window.addEventListener('waai-video-play', onOtherPlay);
    return () => window.removeEventListener('waai-video-play', onOtherPlay);
  }, []);

  const [sceneUsingFallback, setSceneUsingFallback] = useState(false);

  const playScene = useCallback(
    async (idx: number, seekRatio = 0) => {
      const token = ++playTokenRef.current;
      const targetLang = langRef.current;
      setHasStarted(true);
      setActiveSceneIndex(idx);
      setSceneProgress(seekRatio);
      setManualTriggeredStep(null);
      setSceneUsingFallback(false);
      setAudioBlocked(false);

      if (fallbackTimerRef.current) window.clearInterval(fallbackTimerRef.current);

      let url = clipCacheRef.current[targetLang]?.[idx] ?? null;
      if (!url) {
        setLoadingClip(true);
        try {
          url = await fetchSceneClip(targetLang, idx);
        } finally {
          if (token === playTokenRef.current) {
            setLoadingClip(false);
          }
        }
        if (token !== playTokenRef.current) return;
      }

      if (url && audioRef.current) {
        const el = audioRef.current;
        el.pause();
        el.muted = !soundEnabled;
        setAudioUnavailable(false);

        const waitForMediaReady = () =>
          new Promise<void>((resolve) => {
            if (el.src === url && el.readyState >= 2) {
              resolve();
              return;
            }
            const timer = window.setTimeout(() => {
              el.removeEventListener('canplay', onReady);
              el.removeEventListener('loadedmetadata', onReady);
              el.removeEventListener('error', onReady);
              resolve();
            }, 2500);
            const onReady = () => {
              window.clearTimeout(timer);
              el.removeEventListener('canplay', onReady);
              el.removeEventListener('loadedmetadata', onReady);
              el.removeEventListener('error', onReady);
              resolve();
            };
            el.addEventListener('loadedmetadata', onReady);
            el.addEventListener('canplay', onReady);
            el.addEventListener('error', onReady);
            el.src = url;
            el.load();
          });

        await waitForMediaReady();
        if (token !== playTokenRef.current) return;

        if (el.duration && Number.isFinite(el.duration)) {
          setSceneDurations((prev) => {
            const next = [...prev];
            next[idx] = el.duration;
            return next;
          });
          el.currentTime = Math.max(0, Math.min(el.duration - 0.05, seekRatio * el.duration));
        }

        try {
          await el.play();
          if (token === playTokenRef.current) {
            setAudioBlocked(false);
            setIsPlaying(true);
          }
        } catch (err) {
          if (token === playTokenRef.current) {
            if (err instanceof DOMException && err.name === 'NotAllowedError') {
              setAudioBlocked(true);
            }
            setSceneUsingFallback(true);
            setIsPlaying(true);
          }
        }
      } else {
        setSceneUsingFallback(true);
        setIsPlaying(true);
      }
    },
    [fetchSceneClip, soundEnabled]
  );

  // Sync scene progress smoothly at 60fps from current scene's audio playback
  useEffect(() => {
    if (!isPlaying || sceneUsingFallback || audioUnavailable) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const tick = () => {
      const el = audioRef.current;
      if (el && el.duration && Number.isFinite(el.duration) && !el.paused) {
        setSceneProgress(Math.min(1, el.currentTime / el.duration));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [audioUnavailable, isPlaying, sceneUsingFallback]);

  // Fallback timer ONLY for a scene whose audio couldn't play
  useEffect(() => {
    if (!isPlaying || (!sceneUsingFallback && !audioUnavailable)) {
      if (fallbackTimerRef.current) window.clearInterval(fallbackTimerRef.current);
      return;
    }
    fallbackTimerRef.current = window.setInterval(() => {
      setSceneProgress((prev) => {
        const idx = activeSceneRef.current;
        const dur = sceneDurations[idx] || 10;
        const next = prev + 0.1 / dur;
        if (next >= 1) {
          if (idx + 1 < SCENE_COUNT) {
            window.clearInterval(fallbackTimerRef.current!);
            playScene(idx + 1, 0);
            return 0;
          }
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
    }, 100);
    return () => {
      if (fallbackTimerRef.current) window.clearInterval(fallbackTimerRef.current);
    };
  }, [audioUnavailable, isPlaying, playScene, sceneDurations, sceneUsingFallback]);

  // Sync mute state cleanly
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = !soundEnabled;
    }
  }, [soundEnabled]);

  const handleAudioEnded = () => {
    const curr = activeSceneRef.current;
    if (curr + 1 < SCENE_COUNT) {
      playScene(curr + 1, 0);
    } else {
      setIsPlaying(false);
      setSceneProgress(1);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      playTokenRef.current += 1;
      setIsPlaying(false);
      audioRef.current?.pause();
      return;
    }
    // Resume or restart from beginning if finished
    if (activeSceneIndex === SCENE_COUNT - 1 && sceneProgress >= 0.99) {
      playScene(0, 0);
      return;
    }
    const el = audioRef.current;
    if (hasStarted && el && el.src && !audioUnavailable) {
      el.muted = !soundEnabled;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => playScene(activeSceneIndex, sceneProgress));
    } else {
      playScene(activeSceneIndex, sceneProgress);
    }
  };

  const handleRestart = () => {
    setManualTriggeredStep(null);
    playScene(0, 0);
  };

  const handleJumpToStep = (stepIndex: number) => {
    playScene(stepIndex, 0);
  };

  const handleInteractiveDemoClick = (stepIndex: number) => {
    setManualTriggeredStep(stepIndex);
    if (!hasStarted) {
      playScene(stepIndex, 0);
    }
  };

  // Global elapsed / total calculations across the 6 locked clips
  const totalDurationSec = sceneDurations.reduce((sum, d) => sum + d, 0);
  const elapsedBeforeCurrent = sceneDurations
    .slice(0, activeSceneIndex)
    .reduce((sum, d) => sum + d, 0);
  const currentSceneElapsed = sceneProgress * (sceneDurations[activeSceneIndex] || 10);
  const globalElapsedSec = elapsedBeforeCurrent + currentSceneElapsed;
  const globalProgress = totalDurationSec > 0 ? Math.min(1, globalElapsedSec / totalDurationSec) : 0;

  const handleGlobalSeek = (pct: number) => {
    const targetSec = Math.max(0, Math.min(totalDurationSec, pct * totalDurationSec));
    let acc = 0;
    for (let i = 0; i < SCENE_COUNT; i++) {
      const dur = sceneDurations[i] || 10;
      if (targetSec <= acc + dur || i === SCENE_COUNT - 1) {
        const localRatio = Math.max(0, Math.min(0.99, (targetSec - acc) / dur));
        playScene(i, localRatio);
        return;
      }
      acc += dur;
    }
  };

  const formatTime = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const mins = String(Math.floor(s / 60)).padStart(2, '0');
    const rem = String(s % 60).padStart(2, '0');
    return `${mins}:${rem}`;
  };

  const isDarkSim = activeSceneIndex === 5 && isResultVisible;

  return (
    <div
      data-skip-group="true"
      data-a11y-section={lang === 'ar' ? 'معرض شرح استخدام المنصة' : 'Platform Walkthrough Carousel'}
      className="rounded-2xl overflow-hidden border-2 border-[#0288D1] dark:border-[#1E3A63] bg-[#061F4D] text-white shadow-xl"
    >
      <div className="px-3 pt-2">
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'معرض خطوات المنصة' : 'Platform Walkthrough Carousel'}
        />
      </div>
      {/* Audio Track (Plays exact WAV clip for active scene) */}
      <audio ref={audioRef} preload="auto" onEnded={handleAudioEnded} />

      {/* Interactive Simulated Screen Recording Stage (Clean, zero text clutter on video) */}
      <div
        className={`relative aspect-[16/10] sm:aspect-video overflow-hidden transition-colors duration-500 ${
          isDarkSim ? 'bg-[#040D1A]' : 'bg-[#F0F8FF]'
        }`}
      >
        {/* Browser Chrome Bar */}
        <div
          className={`h-8 sm:h-9 px-3 flex items-center justify-between border-b text-[10px] sm:text-xs transition-colors duration-500 ${
            isDarkSim
              ? 'bg-[#08172E] border-[#1E3A63] text-[#B3E5FC]'
              : 'bg-[#E3F2FD] border-[#B3E5FC] text-[#0D47A1]'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D64545]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9A441]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22A06B]" />
          </div>
          <div
            className={`px-3 py-0.5 rounded-md font-mono text-[10px] truncate max-w-[55%] ${
              isDarkSim ? 'bg-[#040D1A] text-[#7DD3FC]' : 'bg-white text-[#0288D1]'
            }`}
          >
            waai-smart.edu / {activeMeta.id}
          </div>
          <span className="font-bold tabular-nums">
            {formatTime(globalElapsedSec)} / {formatTime(totalDurationSec)}
          </span>
        </div>

        {/* Simulated Website Top Navbar */}
        <div
          className={`h-9 sm:h-10 px-3 sm:px-4 flex items-center justify-between border-b transition-colors duration-500 ${
            isDarkSim
              ? 'bg-[#07162C] border-[#1E3A63] text-white'
              : 'bg-white border-[#E3F2FD] text-[#0D47A1]'
          }`}
        >
          <div className="flex items-center gap-2 font-display font-extrabold text-[11px] sm:text-xs">
            <span className="w-5 h-5 rounded-md bg-[#0288D1] text-white flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5" />
            </span>
            <span>{lang === 'ar' ? 'الوعي الذكي' : 'Smart Awareness'}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold">
            {[
              { idx: 0, ar: 'الرئيسية', en: 'Home' },
              { idx: 1, ar: 'القطاعات', en: 'Sectors' },
              { idx: 2, ar: 'الميزان الذكي', en: 'Scale' },
              { idx: 3, ar: 'الرحلة والاختبار', en: 'Quiz' },
              { idx: 4, ar: 'الوثائق والشات', en: 'Docs & Chat' },
            ].map((item) => (
              <button
                key={item.idx}
                type="button"
                onClick={() => handleJumpToStep(item.idx)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  activeSceneIndex === item.idx
                    ? 'bg-[#0288D1] text-white'
                    : isDarkSim
                      ? 'text-[#B3E5FC] hover:bg-[#102544]'
                      : 'text-[#0D47A1] hover:bg-[#E3F2FD]'
                }`}
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleInteractiveDemoClick(5)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                activeSceneIndex === 5
                  ? 'ring-2 ring-[#D9A441] bg-[#0288D1] text-white scale-105'
                  : isDarkSim
                    ? 'bg-[#102544] text-[#FFE082]'
                    : 'bg-[#E3F2FD] text-[#0D47A1]'
              }`}
            >
              {isDarkSim ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
              <span>{lang === 'ar' ? 'AR / EN' : 'EN / AR'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleJumpToStep(6)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                activeSceneIndex === 6 && isResultVisible
                  ? 'bg-[#22A06B] text-white ring-2 ring-[#FFE082]'
                  : activeSceneIndex === 6
                    ? 'bg-[#D9A441] text-[#061F4D] ring-2 ring-[#0288D1] scale-105'
                    : isDarkSim
                      ? 'bg-[#102544] text-[#7DD3FC]'
                      : 'bg-[#0D47A1] text-white'
              }`}
            >
              {activeSceneIndex === 6 && isResultVisible ? (
                <>
                  <UserCheck className="w-3 h-3" />
                  <span>{lang === 'ar' ? 'سارة أحمد' : 'Sarah A.'}</span>
                </>
              ) : (
                <>
                  <LogIn className="w-3 h-3" />
                  <span>{lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Screen Simulation Area */}
        <div className="relative h-[calc(100%-4.75rem)] p-3 sm:p-5 overflow-hidden">
          {/* SCENE 0: Home Page Interactive Map & Search */}
          {activeSceneIndex === 0 && (
            <div className="h-full flex flex-col justify-between gap-2.5 text-[#0D47A1]">
              <div className="flex items-center gap-2 bg-white border-2 border-[#B3E5FC] rounded-xl px-3 py-1.5 shadow-xs">
                <Search className="w-4 h-4 text-[#0288D1] shrink-0" />
                <span className="text-[11px] sm:text-xs text-[#475569] truncate">
                  {isResultVisible
                    ? lang === 'ar'
                      ? 'البحث: التزييف العميق، التعليم، الخصوصية...'
                      : 'Search: deepfake, education, privacy...'
                    : lang === 'ar'
                      ? 'ابحث في القطاعات أو اضغط على فرع في الخريطة...'
                      : 'Search sectors or click a map branch...'}
                </span>
              </div>

              <div className="flex-1 grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 h-full rounded-2xl bg-white border border-[#B3E5FC] p-3 flex items-center justify-center relative">
                  <div className="relative w-full max-w-[230px] aspect-square flex items-center justify-center">
                    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
                      <path
                        d="M100 100 Q65 65 40 48 M100 100 Q135 65 160 48 M100 100 Q65 135 40 152 M100 100 Q135 135 160 152"
                        stroke="#0288D1"
                        strokeWidth="2.5"
                        fill="none"
                      />
                    </svg>
                    <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#0288D1] to-[#0D47A1] text-white flex items-center justify-center text-center text-[10px] sm:text-xs font-extrabold shadow-lg p-1">
                      {lang === 'ar' ? 'الوعي الذكي' : 'Smart AI'}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleInteractiveDemoClick(0)}
                      className={`absolute top-2 start-1 px-2.5 py-1 rounded-lg text-[10px] font-extrabold border-2 transition-all cursor-pointer ${
                        isResultVisible
                          ? 'bg-[#D9A441] border-[#0D47A1] text-[#061F4D] scale-110 shadow-md'
                          : 'bg-[#E3F2FD] border-[#0288D1] text-[#0D47A1]'
                      }`}
                    >
                      {lang === 'ar' ? 'القطاعات' : 'Sectors'}
                    </button>
                    <span className="absolute top-2 end-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-[#E3F2FD] border border-[#B3E5FC]">
                      {lang === 'ar' ? 'المكتبة' : 'Library'}
                    </span>
                    <span className="absolute bottom-2 start-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-[#E3F2FD] border border-[#B3E5FC]">
                      {lang === 'ar' ? 'الميزان' : 'Scale'}
                    </span>
                    <span className="absolute bottom-2 end-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-[#E3F2FD] border border-[#B3E5FC]">
                      {lang === 'ar' ? 'الشات بوت' : 'Chatbot'}
                    </span>
                  </div>
                </div>

                <div className="col-span-5 h-full rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-3 flex flex-col justify-center gap-2 shadow">
                  <div className="text-[10px] font-bold text-[#FFE082]">
                    {lang === 'ar' ? 'معاينة النتيجة' : 'Live Result'}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold">
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'تم فتح خريطة القطاعات الستة! ✓'
                        : 'Six Sectors Opened! ✓'
                      : lang === 'ar'
                        ? 'اضغط على أي فرع للتنقل الفوري'
                        : 'Click any branch to navigate'}
                  </div>
                  {isResultVisible && (
                    <button
                      type="button"
                      onClick={() => onNavigate(activeMeta.route)}
                      className="mt-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D9A441] text-[#061F4D] text-[10px] sm:text-xs font-extrabold cursor-pointer"
                    >
                      <span>{activeMeta.ctaLabel[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 1: Sector Guide & PDF Export */}
          {activeSceneIndex === 1 && (
            <div className="h-full flex flex-col justify-between gap-2.5 text-[#0D47A1]">
              <div className="flex items-center justify-between gap-2 bg-white border border-[#B3E5FC] rounded-xl p-2.5 shadow-xs">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#0288D1]" />
                  <span className="text-xs sm:text-sm font-extrabold">
                    {lang === 'ar' ? 'قطاع التعليم والتعلّم' : 'Education Sector Guide'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleInteractiveDemoClick(1)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                    isResultVisible
                      ? 'bg-[#22A06B] text-white scale-105 shadow'
                      : 'bg-[#0D47A1] text-white ring-2 ring-[#D9A441]'
                  }`}
                >
                  {isResultVisible ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                  <span>
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'تم تحميل PDF ✓'
                        : 'PDF Saved ✓'
                      : lang === 'ar'
                        ? 'تحميل PDF'
                        : 'Download PDF'}
                  </span>
                </button>
              </div>

              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border-2 border-[#D64545]/40 p-3 flex flex-col justify-between">
                  <div className="text-[11px] sm:text-xs font-extrabold text-[#D64545]">
                    {lang === 'ar' ? 'المخاطر الموثقة' : 'Documented Risks'}
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#334155] leading-relaxed">
                    {lang === 'ar'
                      ? 'اختلاق المراجع العلمية (الهلوسة) والنسخ المباشر دون فهم أو مراجعة.'
                      : 'Fabricated citations (hallucinations) and unverified copy-pasting.'}
                  </p>
                </div>
                <div className="rounded-xl bg-white border-2 border-[#22A06B]/45 p-3 flex flex-col justify-between">
                  <div className="text-[11px] sm:text-xs font-extrabold text-[#22A06B]">
                    {lang === 'ar' ? 'الضوابط والحلول' : 'Practical Controls'}
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#334155] leading-relaxed">
                    {lang === 'ar'
                      ? 'التحقق من كل مرجع من مصدره الأصلي، وإعادة الصياغة بأسلوبك الشخصي.'
                      : 'Verify every source from original databases and write in your own voice.'}
                  </p>
                </div>
              </div>

              {isResultVisible && (
                <div className="flex items-center justify-between bg-[#22A06B] text-white px-3 py-1.5 rounded-xl text-[11px] font-bold shadow">
                  <span>
                    {lang === 'ar'
                      ? 'ملف PDF منسق A4 جاهز الآن للطباعة والمذاكرة!'
                      : 'Formatted A4 PDF is ready to print and study!'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(activeMeta.route)}
                    className="underline cursor-pointer shrink-0"
                  >
                    {activeMeta.ctaLabel[lang]}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SCENE 2: Smart Scale & Checklist */}
          {activeSceneIndex === 2 && (
            <div className="h-full grid grid-cols-12 gap-3 text-[#0D47A1]">
              <div className="col-span-5 rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-3 flex flex-col items-center justify-center text-center gap-2">
                <Scale className="w-9 h-9 text-[#FFE082]" />
                <div className="text-xs sm:text-sm font-extrabold">
                  {lang === 'ar' ? 'الميزان الذكي' : 'Smart Scale'}
                </div>
                <span className="text-[10px] text-[#E3F2FD]">
                  {isResultVisible
                    ? lang === 'ar'
                      ? 'توازن واعٍ بين الفوائد والأمان ✓'
                      : 'Balanced Benefits & Safety ✓'
                    : lang === 'ar'
                      ? 'وازن الفوائد مقابل المخاطر'
                      : 'Balance utility vs. risk'}
                </span>
              </div>

              <div className="col-span-7 rounded-2xl bg-white border-2 border-[#B3E5FC] p-3 flex flex-col justify-between gap-2">
                <div className="text-xs font-extrabold">
                  {lang === 'ar' ? 'قائمة التحقق قبل النشر (5 أسئلة)' : 'Pre-Publish Checklist (5 Items)'}
                </div>
                {[
                  lang === 'ar' ? '١. تحققت من دقة الحقائق والمصادر؟' : '1. Verified facts & sources?',
                  lang === 'ar' ? '٢. خالٍ من البيانات الشخصية السرية؟' : '2. Free of private personal data?',
                ].map((q, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] text-[10px] sm:text-xs font-bold"
                  >
                    <span className="truncate">{q}</span>
                    <button
                      type="button"
                      onClick={() => handleInteractiveDemoClick(2)}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold transition-all cursor-pointer ${
                        isResultVisible
                          ? 'bg-[#22A06B] text-white scale-105'
                          : 'bg-white border border-[#22A06B] text-[#22A06B]'
                      }`}
                    >
                      {lang === 'ar' ? 'نعم' : 'Yes'}
                    </button>
                  </div>
                ))}
                <div
                  className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-extrabold flex items-center justify-between transition-all ${
                    isResultVisible
                      ? 'bg-[#22A06B] text-white'
                      : 'bg-[#E3F2FD] text-[#0D47A1]'
                  }`}
                >
                  <span>
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'اجتاز العمل قائمة التحقق بنجاح ✓'
                        : 'Passed Pre-Publish Checklist ✓'
                      : lang === 'ar'
                        ? 'أجب بنعم لتقييم الجاهزية...'
                        : 'Select Yes to verify readiness...'}
                  </span>
                  {isResultVisible && (
                    <button
                      type="button"
                      onClick={() => onNavigate(activeMeta.route)}
                      className="underline cursor-pointer"
                    >
                      {activeMeta.ctaLabel[lang]}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SCENE 3: Learning Journey & Ethics Quiz */}
          {activeSceneIndex === 3 && (
            <div className="h-full flex flex-col justify-between gap-2.5 text-[#0D47A1]">
              <div className="flex items-center justify-between bg-white border border-[#B3E5FC] rounded-xl px-3 py-2">
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  <Compass className="w-4 h-4 text-[#0288D1]" />
                  <span>{lang === 'ar' ? 'الرحلة التعليمية (٩ دروس) + الاختبار' : 'AI Journey (9 Lessons) + Quiz'}</span>
                </div>
                <span className="text-[10px] font-bold bg-[#E3F2FD] px-2 py-0.5 rounded-md">
                  {lang === 'ar' ? 'السؤال ١ من ٥' : 'Q 1 of 5'}
                </span>
              </div>

              <div className="flex-1 rounded-2xl bg-white border-2 border-[#B3E5FC] p-3 flex flex-col justify-between gap-2">
                <div className="text-xs sm:text-sm font-extrabold">
                  {lang === 'ar'
                    ? 'موقف: أداة الذكاء الاصطناعي قدّمت مرجعًا علميًا، ما التصرف السليم؟'
                    : 'Scenario: AI gave you an academic citation. What should you do?'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-[10px] sm:text-xs text-[#475569]">
                    {lang === 'ar' ? 'أ. نسخه فورًا في البحث' : 'A. Paste it directly'}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInteractiveDemoClick(3)}
                    className={`p-2 rounded-lg border-2 text-start text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                      isResultVisible
                        ? 'bg-[#22A06B]/15 border-[#22A06B] text-[#14532D] scale-[1.02]'
                        : 'bg-[#F4FAFF] border-[#0288D1] text-[#0D47A1]'
                    }`}
                  >
                    {lang === 'ar'
                      ? 'ب. التحقق من وجود الورقة ومؤلفيها أولًا ✓'
                      : 'B. Verify paper title & authors first ✓'}
                  </button>
                </div>
                {isResultVisible && (
                  <div className="flex items-center justify-between bg-[#EEF9F3] border border-[#22A06B] text-[#14532D] px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold">
                    <span>
                      {lang === 'ar'
                        ? 'أحسنت! التحقق يمنع الاستشهاد بمراجع مختلقة.'
                        : 'Correct! Verification prevents citing hallucinated papers.'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(activeMeta.route)}
                      className="text-[#0D47A1] underline cursor-pointer shrink-0"
                    >
                      {activeMeta.ctaLabel[lang]}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SCENE 4: Global Docs Citation & Chatbot */}
          {activeSceneIndex === 4 && (
            <div className="h-full grid grid-cols-12 gap-3 text-[#0D47A1]">
              <div className="col-span-6 rounded-2xl bg-white border-2 border-[#B3E5FC] p-3 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0288D1] mb-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'وثيقة اليونسكو لأخلاقيات AI' : 'UNESCO AI Ethics Doc'}</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#334155] leading-relaxed">
                    {lang === 'ar'
                      ? 'اقتباس أكاديمي جاهز للاستخدام في أبحاثك ومشاريعك.'
                      : 'Ready-to-use academic citation for your papers.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleInteractiveDemoClick(4)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                    isResultVisible
                      ? 'bg-[#22A06B] text-white'
                      : 'bg-[#0D47A1] text-white'
                  }`}
                >
                  {isResultVisible ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'تم نسخ الاقتباس ✓'
                        : 'Citation Copied ✓'
                      : lang === 'ar'
                        ? 'نسخ الاقتباس'
                        : 'Copy Citation'}
                  </span>
                </button>
              </div>

              <div className="col-span-6 rounded-2xl bg-white border-2 border-[#0288D1] p-3 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-extrabold">
                  <Bot className="w-4 h-4 text-[#0288D1]" />
                  <span>{lang === 'ar' ? 'الشات بوت الذكي' : 'Smart Chatbot'}</span>
                </div>
                <div className="space-y-1.5 text-[10px] sm:text-xs">
                  <div className="bg-[#0288D1] text-white px-2.5 py-1.5 rounded-lg self-end">
                    {lang === 'ar' ? 'كيف أكشف التزييف العميق؟' : 'How to spot a deepfake?'}
                  </div>
                  {isResultVisible && (
                    <div className="bg-[#E3F2FD] text-[#0D47A1] px-2.5 py-1.5 rounded-lg font-medium">
                      {lang === 'ar'
                        ? 'راجع حواف الوجه والإضاءة، واتصل برقم موثوق للتحقق.'
                        : 'Inspect facial edges & verify via a trusted callback.'}
                    </div>
                  )}
                </div>
                {isResultVisible && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activeMeta.route)}
                    className="text-[10px] sm:text-xs font-extrabold text-[#0288D1] underline text-start cursor-pointer"
                  >
                    {activeMeta.ctaLabel[lang]}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SCENE 5: Theme & Language Switch */}
          {activeSceneIndex === 5 && (
            <div
              className={`h-full rounded-2xl border-2 p-4 flex flex-col items-center justify-center text-center gap-3 transition-all duration-500 ${
                isDarkSim
                  ? 'bg-[#08172E] border-[#38BDF8] text-[#E3F2FD]'
                  : 'bg-white border-[#B3E5FC] text-[#0D47A1]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#0288D1] text-white flex items-center justify-center shadow">
                  {isDarkSim ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#D9A441] text-[#061F4D] flex items-center justify-center shadow font-extrabold text-xs">
                  AR/EN
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-display font-extrabold">
                {isDarkSim
                  ? lang === 'ar'
                    ? 'تم تفعيل الوضع الليلي المريح للعين ✓'
                    : 'Comfortable Dark Mode Activated ✓'
                  : lang === 'ar'
                    ? 'تخصيص فوري للوضع النهاري والليلي واللغة'
                    : 'Instant Light/Dark Theme & Language Control'}
              </h4>
              <button
                type="button"
                onClick={() => onNavigate(activeMeta.route)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0288D1] text-white text-xs font-bold cursor-pointer"
              >
                <span>{activeMeta.ctaLabel[lang]}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* SCENE 6: Sign In / Account & Post-Login Experience */}
          {activeSceneIndex === 6 && (
            <div className="h-full grid grid-cols-12 gap-3 text-[#0D47A1]">
              {/* Why Sign In & What Happens After */}
              <div className="col-span-5 rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-3 flex flex-col justify-between gap-2 shadow">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FFE082]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'لماذا نسجل الدخول؟' : 'Why Sign In?'}</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#E3F2FD] leading-relaxed">
                    {lang === 'ar'
                      ? 'تأمين جلستك التعليمية بتشفير scrypt على الخادم دون حفظ كلمات المرور بالمتصفح.'
                      : 'Secures your learning session with server-side scrypt encryption.'}
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 border border-white/20 p-2 space-y-1 text-[10px]">
                  <div className="font-extrabold text-[#FFE082]">
                    {lang === 'ar' ? 'بعد التسجيل مباشرة:' : 'Right After Sign In:'}
                  </div>
                  <div>
                    {isResultVisible
                      ? lang === 'ar'
                        ? '• ظهر حسابك بالأعلى وتم تفعيل المتابعة ✓'
                        : '• Account active & Learning Journey unlocked ✓'
                      : lang === 'ar'
                        ? '• يظهر اسمك بالشريط العلوي وتتابع رحلتك'
                        : '• Name appears at top & unlocks quick resume'}
                  </div>
                </div>

                {isResultVisible && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activeMeta.route)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D9A441] text-[#061F4D] text-[10px] font-extrabold cursor-pointer"
                  >
                    <span>{activeMeta.ctaLabel[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Simulated AuthPage Mini Card */}
              <div className="col-span-7 rounded-2xl bg-white border-2 border-[#B3E5FC] overflow-hidden flex flex-col justify-between shadow-xs">
                <div className="grid grid-cols-2 bg-[#E3F2FD] text-[10px] font-extrabold">
                  <div className="py-1.5 px-2 bg-[#0D47A1] text-white flex items-center justify-center gap-1">
                    <LogIn className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
                  </div>
                  <div className="py-1.5 px-2 text-[#0D47A1] flex items-center justify-center gap-1">
                    <UserPlus className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'حساب جديد' : 'Sign Up'}</span>
                  </div>
                </div>

                {isResultVisible ? (
                  <div className="flex-1 p-3 flex flex-col items-center justify-center text-center gap-1.5">
                    <CheckCircle2 className="w-8 h-8 text-[#22A06B]" />
                    <div className="text-xs sm:text-sm font-extrabold text-[#0D47A1]">
                      {lang === 'ar' ? 'مرحبًا، سارة أحمد ✓' : 'Welcome, Sarah Ahmed ✓'}
                    </div>
                    <div className="text-[10px] text-[#475569]">student@university.edu</div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'journey', lessonIndex: 0 })}
                      className="mt-1 px-3 py-1 rounded-lg bg-[#22A06B] text-white text-[10px] font-extrabold cursor-pointer"
                    >
                      {lang === 'ar' ? 'متابعة الرحلة التعليمية' : 'Continue AI Journey'}
                    </button>
                  </div>
                ) : (
                  <div className="flex-1 p-3 flex flex-col justify-between gap-1.5">
                    <div className="space-y-1.5">
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] text-[10px] text-[#334155]">
                        student@university.edu
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] text-[10px] text-[#334155]">
                        ••••••••
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleInteractiveDemoClick(6)}
                      className="w-full py-1.5 rounded-lg bg-gradient-to-r from-[#0288D1] to-[#0D47A1] text-white text-[10px] sm:text-xs font-extrabold ring-2 ring-[#D9A441] cursor-pointer"
                    >
                      {lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SCENE 7: Visitor Feedback & Comments Wall */}
          {activeSceneIndex === 7 && (
            <div className="h-full grid grid-cols-12 gap-3 text-[#0D47A1]">
              {/* Simulated Feedback Form */}
              <div className="col-span-6 rounded-2xl bg-white border-2 border-[#B3E5FC] p-3 flex flex-col justify-between gap-1.5 shadow-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0288D1]">
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'التفاعل والملاحظات' : 'Feedback & Notes'}</span>
                </div>

                <div className="space-y-1 text-[10px]">
                  <div className="px-2 py-1 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] text-[#0D47A1] font-bold">
                    {lang === 'ar' ? 'أحمد علي · طالب جامعي' : 'Sarah Ahmed · Student'}
                  </div>
                  <div className="px-2 py-1.5 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] text-[#334155] leading-snug">
                    {lang === 'ar'
                      ? 'الميزان الذكي ساعدني جدًا في مراجعة بحثي!'
                      : 'The Smart Scale helped me review my paper!'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleInteractiveDemoClick(7)}
                  className={`w-full py-1.5 rounded-lg text-white text-[10px] sm:text-xs font-extrabold transition-all cursor-pointer ${
                    isResultVisible
                      ? 'bg-[#22A06B] scale-[1.02]'
                      : 'bg-gradient-to-r from-[#0288D1] to-[#0D47A1] ring-2 ring-[#D9A441]'
                  }`}
                >
                  {isResultVisible
                    ? lang === 'ar'
                      ? 'تمت إضافة الملاحظة ✓'
                      : 'Feedback Posted ✓'
                    : lang === 'ar'
                      ? 'أضف ملاحظتك'
                      : 'Post Feedback'}
                </button>
              </div>

              {/* Simulated Live Feedback Wall */}
              <div className="col-span-6 rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-3 flex flex-col justify-between gap-2 shadow">
                <div className="text-[10px] font-bold text-[#FFE082]">
                  {lang === 'ar' ? 'جدار التفاعل الحي' : 'Live Feedback Wall'}
                </div>

                {isResultVisible ? (
                  <div className="rounded-xl bg-white text-[#0D47A1] p-2.5 space-y-1 shadow">
                    <div className="flex items-center justify-between text-[9px] font-extrabold text-[#0288D1]">
                      <span>{lang === 'ar' ? 'أحمد علي · طالب جامعي' : 'Sarah Ahmed · Student'}</span>
                      <span className="text-[#22A06B]">✓</span>
                    </div>
                    <p className="text-[10px] font-medium text-[#222222] leading-snug">
                      {lang === 'ar'
                        ? 'الميزان الذكي ساعدني جدًا في مراجعة بحثي!'
                        : 'The Smart Scale helped me review my paper!'}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl bg-white/10 border border-dashed border-white/35 p-2.5 text-[10px] text-[#E3F2FD] text-center">
                    {lang === 'ar'
                      ? 'تظهر ملاحظتك هنا فور إرسالها بكل شفافية'
                      : 'Your feedback appears here live upon submission'}
                  </div>
                )}

                {isResultVisible && (
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('feedback-wall')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D9A441] text-[#061F4D] text-[10px] font-extrabold cursor-pointer"
                  >
                    <span>{activeMeta.ctaLabel[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* SCENE 8: About Us Page */}
          {activeSceneIndex === 8 && (
            <div className="h-full flex flex-col justify-between gap-2.5 text-[#0D47A1]">
              <div className="rounded-2xl bg-gradient-to-r from-[#0D47A1] to-[#0288D1] text-white p-3 flex items-center justify-between gap-3 shadow">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FFE082]">
                    <Info className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'مشروع أكاديمي توعوي غير ربحي' : 'Non-Profit Academic Initiative'}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold">
                    {lang === 'ar' ? 'من نحن: مشروع الوعي الذكي' : 'About Us: Smart Awareness Project'}
                  </div>
                </div>
                <ShieldCheck className="w-7 h-7 text-[#FFE082] shrink-0" />
              </div>

              <div className="flex-1 grid grid-cols-12 gap-2.5">
                <div className="col-span-6 rounded-xl bg-white border border-[#B3E5FC] p-2.5 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-extrabold text-[#0288D1]">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'رسالتنا والفئات المستهدفة' : 'Mission & Audience'}</span>
                  </div>
                  <ul className="text-[10px] text-[#334155] space-y-0.5">
                    <li>• {lang === 'ar' ? 'طلاب المدارس والجامعات' : 'Students & Graduate Learners'}</li>
                    <li>• {lang === 'ar' ? 'الباحثون وأعضاء هيئة التدريس' : 'Researchers & Faculty Members'}</li>
                    <li>• {lang === 'ar' ? 'الإعلاميون وصنّاع المحتوى' : 'Journalists & Content Creators'}</li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleInteractiveDemoClick(8)}
                  className={`col-span-6 rounded-xl border-2 p-2.5 flex flex-col justify-between text-start transition-all cursor-pointer ${
                    isResultVisible
                      ? 'bg-[#EEF9F3] border-[#22A06B] text-[#14532D]'
                      : 'bg-white border-[#B3E5FC] text-[#0D47A1]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-extrabold">
                    <Users className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>{lang === 'ar' ? 'أهداف المشروع الأساسية' : 'Core Objectives'}</span>
                  </div>
                  <div className="text-[10px] leading-relaxed">
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'ترسيخ النزاهة الأكاديمية وتبسيط مفاهيم AI وتوفير الميزان الذكي ✓'
                        : 'Academic integrity, clear AI concepts, and Smart Scale tools ✓'
                      : lang === 'ar'
                        ? 'اضغط لاستعراض الأهداف الأكاديمية للمشروع'
                        : 'Click to inspect project academic objectives'}
                  </div>
                </button>
              </div>

              {isResultVisible && (
                <div className="flex items-center justify-between bg-[#0D47A1] text-white px-3 py-1.5 rounded-xl text-[10px] font-bold">
                  <span>
                    {lang === 'ar' ? 'اطّلع على الرؤية والأهداف الكاملة للمنصة' : 'Read full project vision & objectives'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(activeMeta.route)}
                    className="text-[#FFE082] underline cursor-pointer shrink-0"
                  >
                    {activeMeta.ctaLabel[lang]}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SCENE 9: Contact Us Page */}
          {activeSceneIndex === 9 && (
            <div className="h-full grid grid-cols-12 gap-3 text-[#0D47A1]">
              <div className="col-span-7 rounded-2xl bg-white border-2 border-[#B3E5FC] p-3 flex flex-col justify-between gap-1.5 shadow-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0288D1]">
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
                </div>
                <div className="space-y-1 text-[10px] text-[#334155]">
                  <div className="px-2 py-1 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC]">
                    {lang === 'ar' ? 'الاسم: سارة محمد' : 'Name: Sarah Mohamed'}
                  </div>
                  <div className="px-2 py-1 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC]">
                    name@university.edu
                  </div>
                  <div className="px-2 py-1 rounded-lg bg-[#F4FAFF] border border-[#B3E5FC] truncate">
                    {lang === 'ar' ? 'استفسار حول مصادر قطاع البحث...' : 'Question on Research sources...'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleInteractiveDemoClick(9)}
                  className={`w-full py-1.5 rounded-lg text-white text-[10px] sm:text-xs font-extrabold inline-flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    isResultVisible
                      ? 'bg-[#22A06B]'
                      : 'bg-gradient-to-r from-[#0288D1] to-[#0D47A1] ring-2 ring-[#D9A441]'
                  }`}
                >
                  <Send className="w-3 h-3" />
                  <span>
                    {isResultVisible
                      ? lang === 'ar'
                        ? 'تم استلام رسالتك بنجاح ✓'
                        : 'Message Logged ✓'
                      : lang === 'ar'
                        ? 'تسجيل الرسالة عبر الخادم'
                        : 'Submit to Project Server'}
                  </span>
                </button>
              </div>

              <div className="col-span-5 rounded-2xl bg-gradient-to-br from-[#0D47A1] to-[#0288D1] text-white p-3 flex flex-col justify-between gap-2 shadow">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FFE082]">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'البريد المباشر' : 'Direct Email'}</span>
                  </div>
                  <div className="space-y-0.5 text-[9px] font-mono bg-white/10 px-2 py-1 rounded-md break-all" dir="ltr">
                    <div>ganaelala@gmail.com</div>
                    <div>nohabadrynhy0@gmail.com</div>
                    <div>Jana.mamdouh2007007@gmail.com</div>
                    <div>redagana836@gmail.com</div>
                  </div>
                </div>

                {isResultVisible && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activeMeta.route)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D9A441] text-[#061F4D] text-[10px] font-extrabold cursor-pointer"
                  >
                    <span>{activeMeta.ctaLabel[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Simulated Animated Mouse Pointer + Click Ripple */}
          {(isPlaying || hasStarted) && (
            <div
              className="pointer-events-none absolute z-20 transition-all duration-150 ease-out"
              style={{
                left: `${cursorLeftPct}%`,
                top: `${targetY}%`,
                transform: `translate(-20%, -15%) scale(${isClicking ? 0.86 : 1})`,
              }}
            >
              {isClicking && (
                <span className="absolute -inset-2.5 rounded-full border-2 border-[#D9A441] bg-[#D9A441]/30 animate-ping" />
              )}
              <div className="relative flex items-center gap-1">
                <MousePointer2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#061F4D] fill-[#FFE082] drop-shadow-md" />
                {isClicking && (
                  <span className="px-2 py-0.5 rounded-md bg-[#D9A441] text-[#061F4D] text-[10px] font-extrabold shadow whitespace-nowrap">
                    {activeMeta.actionHint[lang]}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Browser Audio Unlock Pill if autoplay transition was blocked */}
          {audioBlocked && isPlaying && (
            <button
              type="button"
              onClick={() => playScene(activeSceneIndex, sceneProgress)}
              className="absolute top-12 inset-x-0 mx-auto w-fit z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D9A441] hover:bg-[#e5b353] text-[#061F4D] font-bold text-xs shadow-lg cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'اضغط لتشغيل الصوت' : 'Click to enable sound'}</span>
            </button>
          )}

          {/* Initial Play Overlay before first start */}
          {!hasStarted && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 z-30 bg-[#061F4D]/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center cursor-pointer"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                disabled={loadingClip}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00B0FF] to-[#0288D1] hover:from-[#29B6F6] hover:to-[#0277BD] text-white flex items-center justify-center shadow-2xl ring-4 ring-white/35 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={lang === 'ar' ? 'تشغيل شرح استخدام الموقع' : 'Play website walkthrough'}
              >
                {loadingClip ? (
                  <Loader2 className="w-7 h-7 animate-spin" />
                ) : (
                  <Play className="w-7 h-7 fill-current" />
                )}
              </button>
              <p className="mt-3 text-sm sm:text-base font-display font-bold text-white bg-[#061F4D]/85 px-4 py-1.5 rounded-xl border border-white/20">
                {loadingClip
                  ? lang === 'ar'
                    ? 'جاري تجهيز الصوت المتزامن...'
                    : 'Preparing synced audio...'
                  : lang === 'ar'
                    ? 'اضغط لتشغيل الشرح التفاعلي بالصوت المتزامن'
                    : 'Click to Play Synced Interactive Guide'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Step Selector Strip (Click any step to jump audio & demo directly) */}
      <div className="px-3 pt-2.5 pb-1 bg-[#082559] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto">
        {SCENES_META.map((meta, idx) => {
          const isCurrent = idx === activeSceneIndex;
          return (
            <button
              key={meta.id}
              type="button"
              onClick={() => handleJumpToStep(idx)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#D9A441] text-[#061F4D]'
                  : 'bg-white/10 hover:bg-white/20 text-[#E3F2FD]'
              }`}
            >
              <span className="tabular-nums">{meta.stepNum}.</span>
              <span>{meta.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Media Control Bar */}
      <div className="p-3 bg-[#061F4D] flex flex-col gap-2">
        <input
          type="range"
          min={0}
          max={1}
          step={0.005}
          value={globalProgress}
          aria-label={lang === 'ar' ? 'شريط التقدم' : 'Timeline scrubber'}
          onChange={(e) => handleGlobalSeek(Number(e.target.value))}
          className="w-full accent-[#00B0FF] cursor-pointer h-2 rounded-lg"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              disabled={loadingClip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0288D1] hover:bg-[#039BE5] text-white font-semibold transition-colors cursor-pointer"
            >
              {loadingClip ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              <span>
                {loadingClip
                  ? lang === 'ar'
                    ? 'جاري التحميل...'
                    : 'Loading...'
                  : isPlaying
                    ? lang === 'ar'
                      ? 'إيقاف'
                      : 'Pause'
                    : lang === 'ar'
                      ? 'تشغيل'
                      : 'Play'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label={lang === 'ar' ? 'إعادة التشغيل' : 'Restart'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title={lang === 'ar' ? 'إعادة التشغيل' : 'Restart'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (activeMeta.id === 'feedback-notes') {
                  document
                    .getElementById('feedback-wall')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                  onNavigate(activeMeta.route);
                }
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D9A441] hover:bg-[#e5b353] text-[#061F4D] font-bold transition-colors cursor-pointer"
            >
              <span>{activeMeta.ctaLabel[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                soundEnabled && !audioUnavailable
                  ? 'bg-[#0288D1] text-white font-semibold'
                  : 'bg-white/10 text-[#E3F2FD]'
              }`}
            >
              {soundEnabled && !audioUnavailable ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span>
                {audioUnavailable
                  ? lang === 'ar'
                    ? 'صامت (الصوت غير متاح)'
                    : 'Muted (Audio Unavailable)'
                  : soundEnabled
                    ? lang === 'ar'
                      ? 'الصوت مفعل'
                      : 'Sound On'
                    : lang === 'ar'
                      ? 'صامت'
                      : 'Muted'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
