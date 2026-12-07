import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileSearch,
  FileText,
  FileWarning,
  FlaskConical,
  Globe,
  GraduationCap,
  Image,
  KeyRound,
  Loader2,
  Lock,
  MailWarning,
  MicOff,
  Newspaper,
  Pause,
  PenLine,
  PhoneCall,
  PhoneOff,
  Play,
  RotateCcw,
  Scale,
  ScanFace,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Tag,
  UserCheck,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { Lang, VideoModalData } from '../types';
import { UI_STRINGS } from '../data/uiStrings';

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
let sharedModalAudioEl: HTMLAudioElement | null = null;

function getSharedModalAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedModalAudioEl) {
    sharedModalAudioEl = new Audio();
    sharedModalAudioEl.preload = 'auto';
  }
  return sharedModalAudioEl;
}

export function primeVideoModalAudio(): void {
  const el = getSharedModalAudioElement();
  if (!el) return;
  try {
    el.muted = false;
    el.volume = 1;
    el.src = SILENT_WAV_DATA_URI;
    el.play().catch(() => {});
  } catch {
    // Ignore browser autoplay prime errors
  }
}

interface TimedExplainerPlayerProps {
  video: VideoModalData;
  lang: Lang;
  autoPlay?: boolean;
  autoPlayOnView?: boolean;
  useSharedModalAudio?: boolean;
}

export const TimedExplainerPlayer: React.FC<TimedExplainerPlayerProps> = ({
  video,
  lang,
  autoPlay = false,
  autoPlayOnView = false,
  useSharedModalAudio = false,
}) => {
  const cueCount = video.subtitles.length;
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeCueIndex, setActiveCueIndex] = useState(0);
  const [cueProgress, setCueProgress] = useState(0); // 0..1 inside active cue
  const [cueDurations, setCueDurations] = useState<number[]>(() =>
    video.subtitles.map((c) => Math.max(4, c.endSec - c.startSec))
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loadingClip, setLoadingClip] = useState(autoPlay);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [cueUsingFallback, setCueUsingFallback] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clipCacheRef = useRef<Record<string, (string | null)[]>>({});
  const inFlightClipRef = useRef<Record<string, Promise<string | null> | undefined>>({});
  const fallbackTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasAutoPlayedOnViewRef = useRef(false);
  const playerIdRef = useRef(`player-${Math.random().toString(36).slice(2, 9)}`);
  const playTokenRef = useRef(0);
  const activeCueRef = useRef(0);
  const langRef = useRef(lang);
  const isPlayingRef = useRef(false);

  activeCueRef.current = activeCueIndex;
  langRef.current = lang;
  isPlayingRef.current = isPlaying;

  const isIntroVideo = video.title.en.includes('Smart Awareness Intro');
  const getAudioEl = useCallback(
    () => (useSharedModalAudio ? getSharedModalAudioElement() : audioRef.current),
    [useSharedModalAudio]
  );

  const fetchCueClip = useCallback(
    async (targetLang: Lang, idx: number): Promise<string | null> => {
      const cacheKeyBase = `${video.title.en}:${targetLang}`;
      if (!clipCacheRef.current[cacheKeyBase]) {
        clipCacheRef.current[cacheKeyBase] = Array(cueCount).fill(null);
      }
      const existing = clipCacheRef.current[cacheKeyBase][idx];
      if (existing) return existing;

      const reqKey = `${cacheKeyBase}:${idx}`;
      const pending = inFlightClipRef.current[reqKey];
      if (pending) return pending;

      const text = video.subtitles[idx]?.[targetLang];
      if (!text) return null;

      const promise = (async () => {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const res = await fetch('/api/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text, lang: targetLang }),
            });
            if (!res.ok) {
              if (res.status === 503) return null;
              if (attempt === 0) {
                await new Promise((r) => setTimeout(r, 400));
                continue;
              }
              return null;
            }
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            clipCacheRef.current[cacheKeyBase][idx] = url;

            const probe = new Audio(url);
            probe.addEventListener('loadedmetadata', () => {
              if (probe.duration && Number.isFinite(probe.duration)) {
                setCueDurations((prev) => {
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
        delete inFlightClipRef.current[reqKey];
      });

      inFlightClipRef.current[reqKey] = promise;
      return promise;
    },
    [cueCount, video.subtitles, video.title.en]
  );

  // Revoke object URLs on unmount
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

  const playCue = useCallback(
    async (idx: number, seekRatio = 0) => {
      const token = ++playTokenRef.current;
      const targetLang = langRef.current;
      const cacheKeyBase = `${video.title.en}:${targetLang}`;
      setHasStarted(true);
      setActiveCueIndex(idx);
      setCueProgress(seekRatio);
      setCueUsingFallback(false);

      if (fallbackTimerRef.current) window.clearInterval(fallbackTimerRef.current);

      let url = clipCacheRef.current[cacheKeyBase]?.[idx] ?? null;
      if (!url) {
        setLoadingClip(true);
        try {
          url = await fetchCueClip(targetLang, idx);
        } finally {
          if (token === playTokenRef.current) {
            setLoadingClip(false);
          }
        }
        if (token !== playTokenRef.current) return;
      } else {
        setLoadingClip(false);
      }

      const el = getAudioEl();
      if (url && el) {
        el.pause();
        el.muted = !soundEnabled;
        setAudioUnavailable(false);

        const waitForReady = () =>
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

        await waitForReady();
        if (token !== playTokenRef.current) return;

        if (el.duration && Number.isFinite(el.duration)) {
          setCueDurations((prev) => {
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
          if (token !== playTokenRef.current) return;
          if (err instanceof DOMException && err.name === 'NotAllowedError') {
            setAudioBlocked(true);
          }
          setCueUsingFallback(true);
          setIsPlaying(true);
        }
      } else {
        setCueUsingFallback(true);
        setIsPlaying(true);
      }
    },
    [fetchCueClip, getAudioEl, soundEnabled, video.title.en]
  );

  // Reset and preload sequential natural WAV clips when video or language changes
  useEffect(() => {
    let cancelled = false;
    playTokenRef.current += 1;
    setIsPlaying(false);
    setHasStarted(false);
    setActiveCueIndex(0);
    setCueProgress(0);
    setAudioBlocked(false);
    setAudioUnavailable(false);
    setCueUsingFallback(false);
    setLoadingClip(autoPlay);
    setCueDurations(video.subtitles.map((c) => Math.max(4, c.endSec - c.startSec)));

    const el = getAudioEl();
    if (el && !useSharedModalAudio) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    } else if (el && useSharedModalAudio) {
      el.pause();
    }

    (async () => {
      await fetchCueClip(lang, 0);
      if (cancelled) return;
      if (autoPlay && !cancelled) {
        playCue(0, 0);
      }
      for (let k = 1; k < cueCount; k++) {
        if (cancelled) return;
        await fetchCueClip(lang, k);
      }
    })();

    return () => {
      cancelled = true;
      if (useSharedModalAudio) {
        const sharedEl = getSharedModalAudioElement();
        sharedEl?.pause();
      }
    };
  }, [autoPlay, cueCount, fetchCueClip, getAudioEl, lang, playCue, useSharedModalAudio, video.subtitles]);

  // Coordinate with other players on the page so only one plays/speaks at a time
  useEffect(() => {
    if (isPlaying) {
      window.dispatchEvent(
        new CustomEvent('waai-video-play', { detail: playerIdRef.current })
      );
    }
  }, [isPlaying]);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const activeId = (e as CustomEvent<string>).detail;
      if (activeId !== playerIdRef.current) {
        playTokenRef.current += 1;
        setIsPlaying(false);
        getAudioEl()?.pause();
      }
    };
    window.addEventListener('waai-video-play', onOtherPlay);
    return () => window.removeEventListener('waai-video-play', onOtherPlay);
  }, [getAudioEl]);

  // Auto-play when scrolled into view (e.g. Home Intro Video)
  useEffect(() => {
    if (!autoPlayOnView || autoPlay || hasAutoPlayedOnViewRef.current) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAutoPlayedOnViewRef.current) {
          hasAutoPlayedOnViewRef.current = true;
          playCue(0, 0);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [autoPlay, autoPlayOnView, playCue]);

  // Sync progress at 60fps when audio is active
  useEffect(() => {
    if (!isPlaying || cueUsingFallback || audioUnavailable) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const tick = () => {
      const el = getAudioEl();
      if (el && el.duration && Number.isFinite(el.duration) && !el.paused) {
        setCueProgress(Math.min(1, el.currentTime / el.duration));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [audioUnavailable, cueUsingFallback, getAudioEl, isPlaying]);

  // Fallback timer if browser blocked autoplay or TTS unavailable for this cue
  useEffect(() => {
    if (!isPlaying || (!cueUsingFallback && !audioUnavailable)) {
      if (fallbackTimerRef.current) window.clearInterval(fallbackTimerRef.current);
      return;
    }
    fallbackTimerRef.current = window.setInterval(() => {
      setCueProgress((prev) => {
        const idx = activeCueRef.current;
        const dur = cueDurations[idx] || 10;
        const next = prev + 0.1 / dur;
        if (next >= 1) {
          if (idx + 1 < cueCount) {
            window.clearInterval(fallbackTimerRef.current!);
            playCue(idx + 1, 0);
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
  }, [audioUnavailable, cueCount, cueDurations, cueUsingFallback, isPlaying, playCue]);

  useEffect(() => {
    const el = getAudioEl();
    if (el) {
      el.muted = !soundEnabled;
    }
  }, [getAudioEl, soundEnabled]);

  const handleAudioEnded = useCallback(() => {
    const el = getAudioEl();
    if (!isPlayingRef.current || !el?.src || el.src === SILENT_WAV_DATA_URI) return;
    const curr = activeCueRef.current;
    if (curr + 1 < cueCount) {
      playCue(curr + 1, 0);
    } else {
      setIsPlaying(false);
      setCueProgress(1);
    }
  }, [cueCount, getAudioEl, playCue]);

  const handleAudioEndedRef = useRef(handleAudioEnded);
  handleAudioEndedRef.current = handleAudioEnded;

  useEffect(() => {
    if (!useSharedModalAudio) return;
    const el = getSharedModalAudioElement();
    if (!el) return;
    const onEnded = () => handleAudioEndedRef.current();
    el.addEventListener('ended', onEnded);
    return () => el.removeEventListener('ended', onEnded);
  }, [useSharedModalAudio]);

  const togglePlay = () => {
    setAudioBlocked(false);
    const el = getAudioEl();
    if (isPlaying) {
      playTokenRef.current += 1;
      setIsPlaying(false);
      el?.pause();
      return;
    }
    if (activeCueIndex === cueCount - 1 && cueProgress >= 0.99) {
      playCue(0, 0);
      return;
    }
    if (hasStarted && el && el.src && el.src !== SILENT_WAV_DATA_URI && !cueUsingFallback && !audioUnavailable) {
      el.muted = !soundEnabled;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => playCue(activeCueIndex, cueProgress));
    } else {
      playCue(activeCueIndex, cueProgress);
    }
  };

  const handleRestart = () => {
    setAudioBlocked(false);
    playCue(0, 0);
  };

  const toggleSound = () => {
    setAudioBlocked(false);
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next && isPlaying && audioBlocked) {
      playCue(activeCueIndex, cueProgress);
    }
  };

  const handleUnlockAudio = () => {
    setAudioBlocked(false);
    setSoundEnabled(true);
    playCue(activeCueIndex, cueProgress);
  };

  const totalDurationSec = cueDurations.reduce((sum, d) => sum + d, 0);
  const elapsedBeforeCurrent = cueDurations
    .slice(0, activeCueIndex)
    .reduce((sum, d) => sum + d, 0);
  const currentCueElapsed = cueProgress * (cueDurations[activeCueIndex] || 10);
  const globalElapsedSec = elapsedBeforeCurrent + currentCueElapsed;
  const progressPct =
    totalDurationSec > 0 ? Math.min(100, (globalElapsedSec / totalDurationSec) * 100) : 0;

  const handleGlobalSeek = (sec: number) => {
    const targetSec = Math.max(0, Math.min(totalDurationSec, sec));
    let acc = 0;
    for (let i = 0; i < cueCount; i++) {
      const dur = cueDurations[i] || 10;
      if (targetSec <= acc + dur || i === cueCount - 1) {
        const localRatio = Math.max(0, Math.min(0.99, (targetSec - acc) / dur));
        playCue(i, localRatio);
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

  const sectorVisualIcons = [
    GraduationCap,
    FileSearch,
    Newspaper,
    ScanFace,
    ShieldCheck,
    Lock,
  ];
  const highlightedSectorCount = Math.min(6, Math.max(1, Math.floor(cueProgress * 6) + 1));

  const sectorSceneKind = video.thumbnail.includes('education')
    ? 'education'
    : video.thumbnail.includes('research')
      ? 'research'
      : video.thumbnail.includes('media')
        ? 'media'
        : video.thumbnail.includes('deepfake')
          ? 'deepfake'
          : video.title.en.includes('Cybersecurity')
            ? 'cybersecurity'
            : 'privacy';

  const renderSectorCueScene = () => {
    const stepTwoActive = cueProgress >= 0.35;
    const stepThreeActive = cueProgress >= 0.65;

    const SceneTile = ({
      icon: Icon,
      active = true,
      accent = 'blue',
      hero = false,
    }: {
      icon: React.ComponentType<{ className?: string }>;
      active?: boolean;
      accent?: 'blue' | 'gold' | 'red' | 'green';
      hero?: boolean;
    }) => {
      const borderClass = !active
        ? 'border-white/20 bg-[#061F4D]/65 text-white/40 scale-95 opacity-60'
        : accent === 'gold'
          ? 'border-[#FFE082] bg-[#061F4D]/85 text-[#FFE082] scale-105 ring-4 ring-[#FFE082]/25'
          : accent === 'red'
            ? 'border-[#D64545] bg-[#061F4D]/85 text-[#FCA5A5] scale-105 ring-4 ring-[#D64545]/25'
            : accent === 'green'
              ? 'border-white bg-[#22A06B] text-white scale-110 ring-4 ring-[#4ADE80]/30'
              : 'border-[#38BDF8] bg-[#061F4D]/85 text-[#7DD3FC] scale-105 ring-4 ring-[#38BDF8]/25';

      return (
        <div
          className={`${
            hero ? 'w-20 h-20 sm:w-24 sm:h-24 rounded-full' : 'w-14 h-14 sm:w-16 sm:h-16 rounded-2xl'
          } border-2 flex items-center justify-center shadow-2xl transition-all duration-500 ${borderClass}`}
        >
          <Icon className={hero ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-7 h-7 sm:w-8 sm:h-8'} />
        </div>
      );
    };

    const Connector = ({ active }: { active: boolean }) => (
      <div
        className={`w-6 sm:w-8 h-1 rounded-full transition-colors duration-300 ${
          active ? 'bg-[#FFE082]' : 'bg-white/20'
        }`}
      />
    );

    if (sectorSceneKind === 'education') {
      if (activeCueIndex === 0) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={GraduationCap} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={BookOpen} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Sparkles} accent="blue" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 1) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Bot} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={AlertTriangle} hero accent="red" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={XCircle} accent="red" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 2) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={PenLine} accent="gold" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={Search} accent="blue" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={CheckCircle2} hero accent="green" active={stepThreeActive} />
          </div>
        );
      }
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={FileCheck2} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={ShieldCheck} hero accent="green" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={UserCheck} accent="gold" active={stepThreeActive} />
        </div>
      );
    }

    if (sectorSceneKind === 'research') {
      if (activeCueIndex === 0) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={FlaskConical} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={Scale} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Lock} accent="blue" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 1) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={FileSearch} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={AlertTriangle} hero accent="red" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={XCircle} accent="red" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 2) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={FileText} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={ShieldAlert} hero accent="red" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Lock} accent="gold" active={stepThreeActive} />
          </div>
        );
      }
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={Database} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={Search} accent="gold" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={CheckCircle2} hero accent="green" active={stepThreeActive} />
        </div>
      );
    }

    if (sectorSceneKind === 'media') {
      if (activeCueIndex === 0) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Newspaper} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={Scale} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={ShieldCheck} accent="green" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 1) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={FileWarning} accent="red" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={Search} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={CheckCircle2} accent="green" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 2) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Image} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={Sparkles} accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Tag} hero accent="green" active={stepThreeActive} />
          </div>
        );
      }
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={UserCheck} accent="gold" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={MicOff} hero accent="red" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={Lock} accent="green" active={stepThreeActive} />
        </div>
      );
    }

    if (sectorSceneKind === 'deepfake') {
      if (activeCueIndex === 0) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Video} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={ScanFace} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Volume2} accent="red" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 1) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Eye} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={ScanFace} hero accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Search} accent="blue" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 2) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={PhoneOff} accent="red" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={PhoneCall} hero accent="green" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={ShieldCheck} accent="gold" active={stepThreeActive} />
          </div>
        );
      }
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={Globe} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={Search} accent="gold" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={CheckCircle2} hero accent="green" active={stepThreeActive} />
        </div>
      );
    }

    if (sectorSceneKind === 'cybersecurity') {
      if (activeCueIndex === 0) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Bot} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={MailWarning} hero accent="red" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={AlertTriangle} accent="gold" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 1) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={Search} accent="blue" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={KeyRound} accent="gold" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={ShieldCheck} hero accent="green" active={stepThreeActive} />
          </div>
        );
      }
      if (activeCueIndex === 2) {
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <SceneTile icon={KeyRound} accent="gold" />
            <Connector active={stepTwoActive} />
            <SceneTile icon={ShieldAlert} hero accent="red" active={stepTwoActive} />
            <Connector active={stepThreeActive} />
            <SceneTile icon={Lock} accent="green" active={stepThreeActive} />
          </div>
        );
      }
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={Code2} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={Search} accent="gold" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={ShieldCheck} hero accent="green" active={stepThreeActive} />
        </div>
      );
    }

    // Privacy & Workplace
    if (activeCueIndex === 0) {
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={Building2} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={FileText} accent="gold" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={AlertTriangle} hero accent="red" active={stepThreeActive} />
        </div>
      );
    }
    if (activeCueIndex === 1) {
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={EyeOff} accent="gold" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={Lock} hero accent="blue" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={ShieldCheck} accent="green" active={stepThreeActive} />
        </div>
      );
    }
    if (activeCueIndex === 2) {
      return (
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <SceneTile icon={Building2} accent="blue" />
          <Connector active={stepTwoActive} />
          <SceneTile icon={Lock} hero accent="gold" active={stepTwoActive} />
          <Connector active={stepThreeActive} />
          <SceneTile icon={CheckCircle2} accent="green" active={stepThreeActive} />
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <SceneTile icon={Users} accent="blue" />
        <Connector active={stepTwoActive} />
        <SceneTile icon={Scale} accent="gold" active={stepTwoActive} />
        <Connector active={stepThreeActive} />
        <SceneTile icon={UserCheck} hero accent="green" active={stepThreeActive} />
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="rounded-2xl overflow-hidden border-2 border-[#B3E5FC] bg-[#0D47A1] text-white shadow-lg"
    >
      {!useSharedModalAudio && (
        <audio ref={audioRef} preload="auto" onEnded={handleAudioEnded} />
      )}

      {/* Animated Visual Stage (100% synced visual scenes — zero written spoken sentences) */}
      <div
        onClick={audioBlocked ? handleUnlockAudio : togglePlay}
        className="relative aspect-video bg-[#082B66] overflow-hidden cursor-pointer select-none"
      >
        <img
          src={video.thumbnail}
          alt={video.title[lang]}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isPlaying
              ? 'animate-video-kenburns opacity-35'
              : hasStarted
                ? 'opacity-40'
                : 'opacity-75'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061F4D]/95 via-[#0D47A1]/65 to-[#0288D1]/35" />

        {/* Subtle Moving Light Sweep while playing */}
        {isPlaying && (
          <div
            className="animate-hero-beam pointer-events-none absolute -top-20 -bottom-20 w-1/3 opacity-20"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(179,229,252,0.5) 50%, transparent 100%)',
            }}
          />
        )}

        {/* Duration & Title Top Bar */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 text-xs font-medium text-[#E3F2FD]">
          <span className="bg-[#061F4D]/85 px-2.5 py-1 rounded-md border border-white/15 truncate max-w-[70%]">
            {video.title[lang]}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {isPlaying && soundEnabled && !audioBlocked && !audioUnavailable && (
              <span
                className="inline-flex items-end gap-0.5 h-4 px-2 py-1 rounded-md bg-[#061F4D]/85 border border-[#38BDF8]/40"
                aria-hidden="true"
              >
                <span className="w-0.5 h-2.5 bg-[#38BDF8] rounded-full animate-video-eq" />
                <span
                  className="w-0.5 h-3 bg-[#FFE082] rounded-full animate-video-eq"
                  style={{ animationDelay: '0.18s' }}
                />
                <span
                  className="w-0.5 h-2 bg-[#38BDF8] rounded-full animate-video-eq"
                  style={{ animationDelay: '0.35s' }}
                />
              </span>
            )}
            <span className="bg-[#061F4D]/85 px-2.5 py-1 rounded-md border border-white/15 tabular-nums">
              {formatTime(globalElapsedSec)} / {formatTime(totalDurationSec)}
            </span>
          </div>
        </div>

        {/* Browser Autoplay Sound Unlock Pill */}
        {audioBlocked && isPlaying && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleUnlockAudio();
            }}
            className="absolute top-12 inset-x-0 mx-auto w-fit inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D9A441] hover:bg-[#e5b353] text-[#061F4D] font-bold text-xs shadow-lg cursor-pointer z-10"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'اضغط لتشغيل الصوت' : 'Click to enable sound'}</span>
          </button>
        )}

        {/* Synced Visual Graphic Scene (Pure icons & motion matching the exact spoken sentence) */}
        {isPlaying && (
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none">
            {isIntroVideo ? (
              <>
                {/* Cue 0: Smart Awareness Shield + Knowledge & Responsibility Balance */}
                {activeCueIndex === 0 && (
                  <div className="flex items-center justify-center gap-4 sm:gap-6">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#061F4D]/80 border-2 border-[#38BDF8]/60 flex items-center justify-center shadow-xl transition-all duration-500 ${
                        cueProgress >= 0.2 ? 'scale-105 opacity-100' : 'scale-90 opacity-60'
                      }`}
                    >
                      <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-[#7DD3FC]" />
                    </div>
                    <div className="relative flex items-center justify-center">
                      <span className="absolute -inset-3 rounded-full border-2 border-[#FFE082]/40 animate-ping" />
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#0288D1] to-[#0D47A1] border-4 border-[#FFE082] flex items-center justify-center shadow-2xl">
                        <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                      </div>
                    </div>
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#061F4D]/80 border-2 border-[#FFE082]/60 flex items-center justify-center shadow-xl transition-all duration-500 ${
                        cueProgress >= 0.55 ? 'scale-105 opacity-100' : 'scale-90 opacity-60'
                      }`}
                    >
                      <Scale className="w-7 h-7 sm:w-8 sm:h-8 text-[#FFE082]" />
                    </div>
                  </div>
                )}

                {/* Cue 1: Speed/Ideas (first half) vs Hallucination/Privacy Risks (second half) */}
                {activeCueIndex === 1 && (
                  <div className="flex items-center justify-center gap-4 sm:gap-8">
                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-[#061F4D]/85 border-2 transition-all duration-500 flex items-center gap-3 shadow-xl ${
                        cueProgress < 0.45
                          ? 'border-[#38BDF8] scale-110 ring-4 ring-[#38BDF8]/25'
                          : 'border-[#38BDF8]/35 opacity-75 scale-95'
                      }`}
                    >
                      <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#38BDF8]" />
                      <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-[#FFE082]" />
                    </div>

                    <div className="w-8 h-0.5 bg-white/30 rounded-full" />

                    <div
                      className={`p-4 sm:p-5 rounded-2xl bg-[#061F4D]/85 border-2 transition-all duration-500 flex items-center gap-3 shadow-xl ${
                        cueProgress >= 0.45
                          ? 'border-[#D64545] scale-110 ring-4 ring-[#D64545]/30'
                          : 'border-white/20 opacity-45 scale-95'
                      }`}
                    >
                      <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10 text-[#FCA5A5]" />
                      <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-[#FFE082]" />
                    </div>
                  </div>
                )}

                {/* Cue 2: Six Sectors illuminating sequentially step-by-step */}
                {activeCueIndex === 2 && (
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                    {sectorVisualIcons.map((Icon, idx) => {
                      const active = idx < highlightedSectorCount;
                      const current = idx === highlightedSectorCount - 1;
                      return (
                        <div
                          key={idx}
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 shadow-lg ${
                            current
                              ? 'bg-[#0288D1] border-[#FFE082] text-white scale-110 ring-4 ring-[#FFE082]/25'
                              : active
                                ? 'bg-[#0D47A1]/90 border-[#38BDF8] text-[#7DD3FC]'
                                : 'bg-[#061F4D]/65 border-white/20 text-white/40'
                          }`}
                        >
                          <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Cue 3: Human-in-the-loop Review, Verification & Final Decision */}
                {activeCueIndex >= 3 && (
                  <div className="flex items-center justify-center gap-3 sm:gap-5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#061F4D]/85 border-2 border-[#38BDF8]/60 flex items-center justify-center shadow-lg">
                      <Bot className="w-7 h-7 sm:w-8 sm:h-8 text-[#7DD3FC]" />
                    </div>
                    <div
                      className={`w-6 h-1 rounded-full transition-colors duration-300 ${
                        cueProgress >= 0.28 ? 'bg-[#FFE082]' : 'bg-white/20'
                      }`}
                    />
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#061F4D]/85 border-2 flex items-center justify-center shadow-lg transition-all duration-500 ${
                        cueProgress >= 0.28
                          ? 'border-[#FFE082] text-[#FFE082] scale-105'
                          : 'border-white/20 text-white/40 scale-95'
                      }`}
                    >
                      <Search className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <div
                      className={`w-6 h-1 rounded-full transition-colors duration-300 ${
                        cueProgress >= 0.58 ? 'bg-[#4ADE80]' : 'bg-white/20'
                      }`}
                    />
                    <div
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center shadow-2xl transition-all duration-500 ${
                        cueProgress >= 0.58
                          ? 'bg-[#22A06B] border-white text-white scale-110 ring-4 ring-[#4ADE80]/30'
                          : 'bg-[#061F4D]/75 border-white/25 text-white/45 scale-95'
                      }`}
                    >
                      <UserCheck className="w-8 h-8 sm:w-10 sm:h-10" />
                      {cueProgress >= 0.68 && (
                        <CheckCircle2 className="w-5 h-5 text-[#FFE082] absolute -top-2 -end-2 bg-[#061F4D] rounded-full" />
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              renderSectorCueScene()
            )}
          </div>
        )}

        {/* Center Play Callout when paused, or subtle icon-only loader during instant auto-start */}
        {!isPlaying && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            {autoPlay && loadingClip && !hasStarted ? (
              <div className="w-14 h-14 rounded-full bg-[#061F4D]/80 border-2 border-[#38BDF8]/60 flex items-center justify-center shadow-xl">
                <Loader2 className="w-7 h-7 animate-spin text-[#7DD3FC]" />
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  disabled={loadingClip}
                  aria-label={lang === 'ar' ? 'تشغيل العرض التوعوي' : 'Play awareness video'}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00B0FF] to-[#0288D1] hover:from-[#29B6F6] hover:to-[#0277BD] text-white flex items-center justify-center shadow-xl ring-4 ring-white/30 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {loadingClip ? (
                    <Loader2 className="w-7 h-7 animate-spin" />
                  ) : (
                    <Play className="w-7 h-7 fill-current" />
                  )}
                </button>
                {!autoPlay && (
                  <p className="mt-3 text-sm font-semibold text-white bg-[#061F4D]/85 px-3.5 py-1.5 rounded-lg border border-white/15">
                    {loadingClip
                      ? lang === 'ar'
                        ? 'جاري تجهيز الصوت...'
                        : 'Preparing audio...'
                      : activeCueIndex === cueCount - 1 && cueProgress >= 0.99
                        ? lang === 'ar'
                          ? 'إعادة تشغيل الفيديو'
                          : 'Replay Video'
                        : hasStarted
                          ? lang === 'ar'
                            ? 'متابعة المشاهدة'
                            : 'Resume Video'
                          : lang === 'ar'
                            ? `تشغيل الفيديو (${formatTime(totalDurationSec)})`
                            : `Play Video (${formatTime(totalDurationSec)})`}
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Visual Synced Scene Indicator Strip at bottom edge (no written narration) */}
        <div
          className="absolute bottom-3 inset-x-4 flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {video.subtitles.map((_, idx) => {
            const fillPct =
              idx < activeCueIndex
                ? 100
                : idx === activeCueIndex
                  ? Math.min(100, cueProgress * 100)
                  : 0;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => playCue(idx, 0)}
                aria-label={
                  lang === 'ar' ? `المشهد ${idx + 1}` : `Scene ${idx + 1}`
                }
                className="flex-1 h-1.5 rounded-full bg-white/25 overflow-hidden cursor-pointer hover:h-2 transition-all"
              >
                <div
                  className="h-full bg-[#38BDF8] rounded-full transition-[width] duration-75"
                  style={{ width: `${fillPct}%` }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="p-3 bg-[#061F4D] flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={totalDurationSec || 1}
            step={0.25}
            value={globalElapsedSec}
            aria-label={lang === 'ar' ? 'شريط التقدم' : 'Timeline scrubber'}
            onChange={(e) => handleGlobalSeek(Number(e.target.value))}
            className="w-full accent-[#00B0FF] cursor-pointer h-2 rounded-lg"
          />
        </div>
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
            <span className="text-[#B3E5FC] tabular-nums hidden sm:inline">
              {Math.round(progressPct)}%
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                soundEnabled && !audioBlocked && !audioUnavailable
                  ? 'bg-[#0288D1] text-white font-semibold'
                  : 'bg-white/10 text-[#E3F2FD]'
              }`}
              title={
                lang === 'ar'
                  ? 'تشغيل أو كتم الصوت التلقائي للفيديو'
                  : 'Mute or unmute automatic video audio'
              }
            >
              {soundEnabled && !audioBlocked && !audioUnavailable ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span>
                {soundEnabled && !audioBlocked && !audioUnavailable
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

interface VideoPlayerModalProps {
  video: VideoModalData | null;
  lang: Lang;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ video, lang, onClose }) => {
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!video) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => {
        if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
          lastFocusedRef.current.focus();
        }
      }, 20);
    };
  }, [onClose, video]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061F4D]/75 dark:bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={video.title[lang]}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0D1E38] rounded-2xl border-2 border-[#0288D1] dark:border-[#1E3A63] shadow-2xl p-5 md:p-6 text-[#222222] dark:text-[#E6EEF8]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-lg md:text-xl font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC]">
            {video.title[lang]}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={UI_STRINGS.common.close[lang]}
            className="p-2 rounded-lg bg-[#E3F2FD] dark:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] hover:bg-[#0288D1] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <TimedExplainerPlayer
          key={video.title.en}
          video={video}
          lang={lang}
          autoPlay
          useSharedModalAudio
        />

        {/* 3-Point Summary */}
        <div className="mt-5 p-4 rounded-xl bg-[#E3F2FD] dark:bg-[#102544] border border-[#B3E5FC] dark:border-[#1E3A63]">
          <h4 className="font-display font-bold text-[#0D47A1] dark:text-[#7DD3FC] mb-2">
            {lang === 'ar' ? 'ملخص سريع من ثلاث نقاط' : 'Three-Point Summary'}
          </h4>
          <ul className="space-y-2 text-sm text-[#222222] dark:text-[#DCE7F5]">
            {video.summaryPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0288D1] text-white text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                  {i + 1}
                </span>
                <span>{pt[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Official Verified Source Link */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E3F2FD] dark:border-[#1E3A63]">
          <span className="text-xs text-[#0D47A1] dark:text-[#7DD3FC] font-medium">
            {lang === 'ar' ? 'المرجع الموثق:' : 'Verified Reference:'} {video.sourceLabel[lang]}
          </span>
          <a
            href={video.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] dark:hover:bg-[#0091EA] text-white text-xs font-semibold transition-colors"
          >
            <span>{UI_STRINGS.common.openSource[lang]}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
