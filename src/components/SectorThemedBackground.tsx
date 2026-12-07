import React, { useId } from 'react';
import type { SectorId } from '../types';

interface SectorThemedBackgroundProps {
  sectorId: SectorId;
}

export const SectorThemedBackground: React.FC<SectorThemedBackgroundProps> = ({ sectorId }) => {
  const uid = useId().replace(/:/g, '');
  const blueGrad = `secBgBlue-${uid}`;
  const skyGrad = `secBgSky-${uid}`;
  const goldGrad = `secBgGold-${uid}`;
  const waveGrad = `secBgWave-${uid}`;

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none no-print bg-gradient-to-b from-[#FFFFFF] via-[#F2F9FF] to-[#DFF0FE] dark:from-[#040D1A] dark:via-[#08172E] dark:to-[#0C2142] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Shared Brand Gradients */}
      <svg className="sr-only" width="0" height="0">
        <defs>
          <linearGradient id={blueGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#0D47A1" />
          </linearGradient>
          <linearGradient id={skyGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B3E5FC" />
            <stop offset="100%" stopColor="#0288D1" />
          </linearGradient>
          <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="100%" stopColor="#D9A441" />
          </linearGradient>
          <linearGradient id={waveGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B3E5FC" />
            <stop offset="50%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#0D47A1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle Brand Pattern Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.09] dark:opacity-[0.14]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M0 180 H280 L340 240 H1080 L1140 180 H1440 M0 680 H360 L420 620 H1020 L1080 680 H1440"
          stroke="#0288D1"
          className="dark:stroke-[#38BDF8]"
          strokeWidth="1.8"
          strokeDasharray="10 8"
        />
      </svg>

      {/* Ambient Brand Depth Orbs */}
      <div
        className="animate-bubble-slow absolute -top-24 -right-24 w-[440px] h-[440px] rounded-full opacity-50 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(2,136,209,0.34) 0%, rgba(179,229,252,0.14) 60%, transparent 100%)',
        }}
      />
      <div
        className="animate-bubble-slower absolute bottom-8 -left-24 w-[420px] h-[420px] rounded-full opacity-45 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(13,71,161,0.28) 0%, rgba(2,136,209,0.12) 60%, transparent 100%)',
        }}
      />

      {/* 1. EDUCATION SECTOR: Classroom Board, Opening/Closing Books, Writing Pen, Students & Graduation Cap */}
      {sectorId === 'education' && (
        <>
          <div className="sector-soft-float absolute top-[11%] right-2 sm:right-8 w-52 h-40 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 220 170" fill="none" className="w-full h-full">
              <rect x="14" y="16" width="192" height="122" rx="14" fill="#0D47A1" fillOpacity="0.18" stroke={`url(#${blueGrad})`} strokeWidth="4" />
              <rect x="24" y="26" width="172" height="102" rx="8" fill="#082B66" fillOpacity="0.9" />
              <line x1="42" y1="52" x2="146" y2="52" stroke="#7DD3FC" strokeWidth="4.5" strokeLinecap="round" className="sector-glow-pulse" />
              <line x1="42" y1="74" x2="168" y2="74" stroke="#E3F2FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
              <line x1="42" y1="96" x2="124" y2="96" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" className="sector-glow-pulse" style={{ animationDelay: '1.5s' }} />
              <circle cx="168" cy="100" r="14" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" className="sector-spin-slow" />
              <line x1="60" y1="138" x2="48" y2="162" stroke={`url(#${blueGrad})`} strokeWidth="4" strokeLinecap="round" />
              <line x1="160" y1="138" x2="172" y2="162" stroke={`url(#${blueGrad})`} strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-48 h-36 opacity-[0.52] dark:opacity-[0.58]">
            <svg viewBox="0 0 200 150" fill="none" className="w-full h-full">
              <path d="M22 106 Q100 124 178 106 L172 118 Q100 134 28 118 Z" fill={`url(#${blueGrad})`} />
              <g className="bg-book-left">
                <path d="M100 108 C75 98 46 102 26 106 L30 42 C52 38 78 40 100 54 Z" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
                <line x1="42" y1="58" x2="86" y2="62" stroke="#0288D1" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
                <line x1="42" y1="74" x2="84" y2="78" stroke="#0288D1" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
                <line x1="42" y1="90" x2="76" y2="92" stroke="#D9A441" strokeWidth="2.8" strokeLinecap="round" />
              </g>
              <g className="bg-book-right">
                <path d="M100 108 C125 98 154 102 174 106 L170 42 C148 38 122 40 100 54 Z" fill="#E3F2FD" stroke="#0288D1" strokeWidth="3" />
                <line x1="114" y1="62" x2="158" y2="58" stroke="#0288D1" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
                <line x1="114" y1="78" x2="156" y2="74" stroke="#0288D1" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
                <line x1="114" y1="92" x2="148" y2="90" stroke="#0D47A1" strokeWidth="2.8" strokeLinecap="round" />
              </g>
              <circle cx="100" cy="108" r="4.5" fill="#0D47A1" />
            </svg>
          </div>

          <div className="sector-soft-float absolute top-[34%] left-[22%] w-40 h-32 opacity-[0.44] dark:opacity-[0.50]" style={{ animationDelay: '1.2s' }}>
            <svg viewBox="0 0 200 150" fill="none" className="w-full h-full">
              <path d="M22 106 Q100 124 178 106 L172 118 Q100 134 28 118 Z" fill={`url(#${blueGrad})`} />
              <g className="bg-book-left" style={{ animationDelay: '1.4s' }}>
                <path d="M100 108 C75 98 46 102 26 106 L30 42 C52 38 78 40 100 54 Z" fill="#FFFFFF" stroke="#0288D1" strokeWidth="2.8" />
                <line x1="42" y1="64" x2="84" y2="66" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              </g>
              <g className="bg-book-right" style={{ animationDelay: '1.4s' }}>
                <path d="M100 108 C125 98 154 102 174 106 L170 42 C148 38 122 40 100 54 Z" fill="#E3F2FD" stroke="#0288D1" strokeWidth="2.8" />
                <line x1="116" y1="66" x2="158" y2="64" stroke="#0D47A1" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <div className="animate-robot-glide-wide absolute top-[15%] left-3 sm:left-[6%] w-44 h-36 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 180 140" fill="none" className="w-full h-full">
              <rect x="26" y="34" width="108" height="86" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke={`url(#${blueGrad})`} strokeWidth="3.5" />
              <line x1="44" y1="56" x2="112" y2="56" stroke="#7DD3FC" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="44" y1="74" x2="104" y2="74" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="44" y1="92" x2="96" y2="92" stroke="#0288D1" strokeWidth="3.5" strokeLinecap="round" />
              <g className="bg-pen-write">
                <path d="M82 68 L134 18 L146 30 L94 80 L76 84 Z" fill={`url(#${blueGrad})`} stroke="#0D47A1" strokeWidth="2" />
                <polygon points="76,84 82,68 94,80" fill={`url(#${goldGrad})`} />
              </g>
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-20 right-3 sm:right-[7%] w-52 h-40 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 210 150" fill="none" className="w-full h-full">
              <g className="sector-soft-float">
                <circle cx="62" cy="48" r="18" fill={`url(#${blueGrad})`} />
                <path d="M32 108 C32 82 92 82 92 108 Z" fill={`url(#${blueGrad})`} />
              </g>
              <g className="sector-soft-float" style={{ animationDelay: '1.8s' }}>
                <circle cx="144" cy="48" r="18" fill={`url(#${skyGrad})`} />
                <path d="M114 108 C114 82 174 82 174 108 Z" fill={`url(#${skyGrad})`} />
              </g>
              <rect x="20" y="108" width="166" height="12" rx="6" fill="#0D47A1" />
              <path d="M84 108 L103 100 L122 108 Z" fill="#FFE082" />
              <circle cx="103" cy="30" r="9" fill="#D9A441" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="sector-soft-float absolute top-[54%] right-[20%] w-36 h-32 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 130 130" fill="none" className="w-full h-full">
              <polygon points="65,24 116,48 65,72 14,48" fill={`url(#${blueGrad})`} />
              <path d="M36 58 V84 C36 94 94 94 94 84 V58" fill="#0D47A1" fillOpacity="0.88" />
              <line x1="108" y1="52" x2="108" y2="86" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
              <circle cx="108" cy="88" r="6" fill="#D9A441" />
            </svg>
          </div>
        </>
      )}

      {/* 2. RESEARCH SECTOR: Microscope, Bubbling Flasks, DNA Helix, Magnifier & Charts */}
      {sectorId === 'research' && (
        <>
          <div className="sector-soft-float absolute top-[12%] left-3 sm:left-10 w-48 h-48 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <rect x="34" y="148" width="112" height="14" rx="7" fill="#0D47A1" />
              <path d="M120 148 C142 120 138 66 108 50" stroke={`url(#${blueGrad})`} strokeWidth="12" strokeLinecap="round" fill="none" />
              <g className="bg-camera-pan">
                <rect x="66" y="28" width="24" height="62" rx="6" transform="rotate(24 78 59)" fill={`url(#${skyGrad})`} stroke="#0D47A1" strokeWidth="2.5" />
                <circle cx="62" cy="92" r="7" fill="#D9A441" className="sector-glow-pulse" />
              </g>
              <rect x="46" y="114" width="62" height="8" rx="4" fill="#0288D1" />
              <circle cx="77" cy="108" r="15" fill="#38BDF8" fillOpacity="0.35" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="animate-robot-patrol-b absolute top-[13%] right-3 sm:right-10 w-56 h-44 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 220 160" fill="none" className="w-full h-full">
              <rect x="14" y="16" width="180" height="122" rx="14" fill="#FFFFFF" fillOpacity="0.92" stroke={`url(#${blueGrad})`} strokeWidth="3.5" />
              <rect x="36" y="88" width="18" height="32" rx="4" fill="#B3E5FC" />
              <rect x="66" y="68" width="18" height="52" rx="4" fill="#38BDF8" />
              <rect x="96" y="50" width="18" height="70" rx="4" fill="#0288D1" />
              <rect x="126" y="38" width="18" height="82" rx="4" fill="#0D47A1" />
              <polyline points="44,82 75,62 105,46 135,34 166,28" stroke="#D9A441" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <g className="bg-magnifier-inspect">
                <circle cx="118" cy="68" r="24" fill="#38BDF8" fillOpacity="0.28" stroke="#0D47A1" strokeWidth="4" />
                <line x1="135" y1="85" x2="158" y2="108" stroke="#D9A441" strokeWidth="6" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-4 sm:left-14 w-40 h-44 opacity-[0.50] dark:opacity-[0.56]">
            <svg viewBox="0 0 150 170" fill="none" className="w-full h-full">
              <path d="M58 24 H92 M64 24 V58 L30 132 C26 140 32 148 42 148 H108 C118 148 124 140 120 132 L86 58 V24" fill="#FFFFFF" fillOpacity="0.82" stroke={`url(#${blueGrad})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M40 112 H110 L118 132 C121 138 117 144 108 144 H42 C33 144 29 138 32 132 Z" fill={`url(#${skyGrad})`} fillOpacity="0.85" />
              <circle cx="65" cy="126" r="5" fill="#FFFFFF" className="bg-flask-bubble" />
              <circle cx="84" cy="132" r="4" fill="#FFE082" className="bg-flask-bubble" style={{ animationDelay: '1.4s' }} />
              <circle cx="74" cy="118" r="3.5" fill="#FFFFFF" className="bg-flask-bubble" style={{ animationDelay: '2.6s' }} />
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-20 right-[8%] w-44 h-44 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <ellipse cx="80" cy="80" rx="60" ry="22" stroke="#0288D1" strokeWidth="3" className="sector-spin-slow" />
              <ellipse cx="80" cy="80" rx="60" ry="22" transform="rotate(60 80 80)" stroke="#38BDF8" strokeWidth="3" className="sector-spin-reverse" />
              <ellipse cx="80" cy="80" rx="60" ry="22" transform="rotate(-60 80 80)" stroke="#0D47A1" strokeWidth="3" className="sector-spin-slow" />
              <circle cx="80" cy="80" r="12" fill={`url(#${goldGrad})`} className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="sector-soft-float absolute top-[46%] left-[20%] w-36 h-32 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 160 140" fill="none" className="w-full h-full">
              <rect x="24" y="18" width="112" height="104" rx="10" fill="#FFFFFF" fillOpacity="0.9" stroke="#0288D1" strokeWidth="3" />
              <line x1="42" y1="42" x2="118" y2="42" stroke="#0D47A1" strokeWidth="4" strokeLinecap="round" />
              <line x1="42" y1="62" x2="110" y2="62" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="42" y1="80" x2="96" y2="80" stroke="#7DD3FC" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="110" cy="100" r="10" fill="#D9A441" className="sector-glow-pulse" />
            </svg>
          </div>
        </>
      )}

      {/* 3. MEDIA SECTOR: Broadcast Cameras, Studio Microphones, News Screens & Signal Waves */}
      {sectorId === 'media' && (
        <>
          <div className="sector-soft-float absolute top-[12%] left-3 sm:left-10 w-48 h-44 opacity-[0.50] dark:opacity-[0.56]">
            <svg viewBox="0 0 180 160" fill="none" className="w-full h-full">
              <line x1="90" y1="92" x2="54" y2="148" stroke="#0D47A1" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="90" y1="92" x2="90" y2="152" stroke="#0288D1" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="90" y1="92" x2="126" y2="148" stroke="#0D47A1" strokeWidth="4.5" strokeLinecap="round" />
              <g className="bg-camera-pan">
                <rect x="44" y="42" width="78" height="48" rx="10" fill={`url(#${blueGrad})`} />
                <polygon points="122,52 156,38 156,92 122,78" fill={`url(#${skyGrad})`} />
                <circle cx="68" cy="30" r="14" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" className="sector-spin-slow" />
                <circle cx="100" cy="32" r="12" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" className="sector-spin-reverse" />
                <circle cx="58" cy="56" r="5.5" fill="#D64545" className="sector-glow-pulse" />
              </g>
            </svg>
          </div>

          <div className="animate-robot-patrol-b absolute top-[13%] right-3 sm:right-10 w-56 h-44 opacity-[0.50] dark:opacity-[0.56]">
            <svg viewBox="0 0 220 165" fill="none" className="w-full h-full">
              <rect x="16" y="16" width="188" height="114" rx="14" fill="#082B66" stroke={`url(#${skyGrad})`} strokeWidth="4" />
              <rect x="28" y="28" width="52" height="18" rx="4" fill="#D64545" />
              <text x="54" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">LIVE</text>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect
                  key={i}
                  x={94 + i * 13}
                  y={36}
                  width="6"
                  height={18 + ((i * 7) % 24)}
                  rx="3"
                  fill="#38BDF8"
                  className="sector-wave-bar"
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
              ))}
              <rect x="28" y="96" width="164" height="22" rx="6" fill="#0288D1" fillOpacity="0.55" />
              <line x1="42" y1="107" x2="154" y2="107" stroke="#E3F2FD" strokeWidth="4" strokeLinecap="round" className="bg-ticker-slide" />
              <rect x="90" y="130" width="40" height="14" fill="#0D47A1" />
              <rect x="70" y="144" width="80" height="8" rx="4" fill="#0288D1" />
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-16 right-[7%] w-44 h-48 opacity-[0.50] dark:opacity-[0.58]">
            <svg viewBox="0 0 160 180" fill="none" className="w-full h-full">
              <circle cx="80" cy="64" r="36" stroke="#38BDF8" strokeWidth="3" className="bg-sound-ripple" />
              <circle cx="80" cy="64" r="36" stroke="#0288D1" strokeWidth="3" className="bg-sound-ripple" style={{ animationDelay: '1.8s' }} />
              <rect x="64" y="34" width="32" height="58" rx="16" fill={`url(#${blueGrad})`} />
              <line x1="70" y1="50" x2="90" y2="50" stroke="#E3F2FD" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="70" y1="62" x2="90" y2="62" stroke="#E3F2FD" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="70" y1="74" x2="90" y2="74" stroke="#E3F2FD" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M50 70 C50 104 110 104 110 70" stroke="#0D47A1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <line x1="80" y1="100" x2="80" y2="142" stroke="#0D47A1" strokeWidth="5" />
              <rect x="52" y="142" width="56" height="10" rx="5" fill={`url(#${blueGrad})`} />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-20 left-4 sm:left-12 w-48 h-40 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 180 150" fill="none" className="w-full h-full">
              <rect x="20" y="28" width="140" height="92" rx="12" fill="#FFFFFF" fillOpacity="0.92" stroke={`url(#${blueGrad})`} strokeWidth="3.5" />
              <rect x="34" y="44" width="64" height="44" rx="8" fill="#E3F2FD" stroke="#0288D1" strokeWidth="2.5" />
              <polygon points="60,56 76,66 60,76" fill="#0288D1" />
              <line x1="110" y1="52" x2="146" y2="52" stroke="#0D47A1" strokeWidth="4" strokeLinecap="round" />
              <line x1="110" y1="68" x2="142" y2="68" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              <circle cx="128" cy="96" r="10" fill="#22A06B" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="sector-soft-float absolute top-[46%] left-[20%] w-32 h-36 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 120 140" fill="none" className="w-full h-full">
              <circle cx="60" cy="48" r="26" stroke="#0288D1" strokeWidth="2" className="bg-sound-ripple" />
              <rect x="48" y="24" width="24" height="44" rx="12" fill={`url(#${blueGrad})`} />
              <path d="M36 52 C36 78 84 78 84 52" stroke="#0D47A1" strokeWidth="4" fill="none" />
              <line x1="60" y1="74" x2="60" y2="108" stroke="#0D47A1" strokeWidth="4" />
              <rect x="40" y="108" width="40" height="8" rx="4" fill="#0288D1" />
            </svg>
          </div>
        </>
      )}

      {/* 4. DEEPFAKE SECTOR: Biometric Face-Scan Mesh, Dual Frame Check, Voice Spectrum */}
      {sectorId === 'deepfake' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-3 sm:right-10 w-48 h-48 opacity-[0.50] dark:opacity-[0.58]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <path d="M24 48 V24 H48 M132 24 H156 V48 M24 132 V156 H48 M132 156 H156 V132" stroke="#0288D1" strokeWidth="4.5" strokeLinecap="round" />
              <ellipse cx="90" cy="88" rx="38" ry="48" stroke={`url(#${blueGrad})`} strokeWidth="3" strokeDasharray="6 4" />
              <circle cx="75" cy="76" r="5" fill="#0288D1" />
              <circle cx="105" cy="76" r="5" fill="#0288D1" />
              <path d="M76 110 Q90 120 104 110" stroke="#0288D1" strokeWidth="3" strokeLinecap="round" />
              <line x1="36" y1="88" x2="144" y2="88" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" className="bg-face-scan" />
            </svg>
          </div>

          <div className="animate-robot-glide-wide absolute top-[14%] left-3 sm:left-[6%] w-52 h-40 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 200 150" fill="none" className="w-full h-full">
              <rect x="14" y="20" width="80" height="96" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke="#0288D1" strokeWidth="3.5" />
              <rect x="106" y="20" width="80" height="96" rx="10" fill="#FFFFFF" fillOpacity="0.92" stroke="#D9A441" strokeWidth="3.5" />
              <circle cx="54" cy="56" r="14" fill="#38BDF8" fillOpacity="0.45" />
              <circle cx="146" cy="56" r="14" fill="#D9A441" fillOpacity="0.45" />
              <circle cx="54" cy="94" r="9.5" fill="#22A06B" className="sector-glow-pulse" />
              <circle cx="146" cy="94" r="9.5" fill="#D64545" className="sector-glow-pulse" style={{ animationDelay: '1.5s' }} />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-4 sm:left-12 w-44 h-44 opacity-[0.50] dark:opacity-[0.56]">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <circle cx="80" cy="80" r="62" stroke="#0288D1" strokeWidth="3" strokeDasharray="16 10" className="sector-spin-slow" />
              <circle cx="80" cy="80" r="44" stroke="#38BDF8" strokeWidth="3" strokeDasharray="10 8" className="sector-spin-reverse" />
              <circle cx="80" cy="80" r="18" fill={`url(#${blueGrad})`} fillOpacity="0.45" className="sector-glow-pulse" />
              <line x1="80" y1="18" x2="80" y2="142" stroke="#0288D1" strokeWidth="1.8" opacity="0.6" />
              <line x1="18" y1="80" x2="142" y2="80" stroke="#0288D1" strokeWidth="1.8" opacity="0.6" />
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-20 right-[8%] w-48 h-36 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 190 130" fill="none" className="w-full h-full">
              <rect x="14" y="18" width="162" height="94" rx="14" fill="#082B66" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="3.5" />
              {Array.from({ length: 11 }).map((_, i) => {
                const h = 18 + ((i * 13) % 42);
                return (
                  <rect
                    key={i}
                    x={32 + i * 12}
                    y={65 - h / 2}
                    width="6"
                    height={h}
                    rx="3"
                    fill={i % 3 === 0 ? '#FFE082' : '#38BDF8'}
                    className="sector-wave-bar"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                );
              })}
            </svg>
          </div>
        </>
      )}

      {/* 5. CYBERSECURITY SECTOR: Cyber Shield, Firewall Circuit Packets, Radar & Lock */}
      {sectorId === 'cybersecurity' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-3 sm:right-10 w-48 h-52 opacity-[0.50] dark:opacity-[0.58]">
            <svg viewBox="0 0 180 200" fill="none" className="w-full h-full">
              <path d="M90 18 L154 44 V96 C154 140 124 170 90 184 C56 170 26 140 26 96 V44 Z" fill={`url(#${blueGrad})`} fillOpacity="0.28" stroke={`url(#${blueGrad})`} strokeWidth="4.5" />
              <path d="M90 42 L134 60 V96 C134 128 112 150 90 162 C68 150 46 128 46 96 V60 Z" fill="#082B66" fillOpacity="0.9" stroke="#7DD3FC" strokeWidth="2.8" />
              <circle cx="90" cy="96" r="16" stroke="#FFE082" strokeWidth="3" className="sector-glow-pulse" />
              <path d="M84 96 L89 101 L98 90" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="animate-robot-glide-wide absolute top-[14%] left-3 sm:left-[6%] w-44 h-44 opacity-[0.48] dark:opacity-[0.56]">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <circle cx="80" cy="80" r="66" stroke="#0288D1" strokeWidth="3" />
              <circle cx="80" cy="80" r="44" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 6" />
              <circle cx="80" cy="80" r="22" stroke="#0D47A1" strokeWidth="2.5" />
              <g className="sector-spin-slow">
                <path d="M80 80 L80 14 A66 66 0 0 1 136 46 Z" fill="#38BDF8" fillOpacity="0.4" />
                <line x1="80" y1="80" x2="80" y2="14" stroke="#0D47A1" strokeWidth="3.5" />
              </g>
              <circle cx="112" cy="54" r="5.5" fill="#D9A441" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-4 sm:left-12 w-56 h-44 opacity-[0.50] dark:opacity-[0.58]">
            <svg viewBox="0 0 220 160" fill="none" className="w-full h-full">
              <path d="M20 120 H84 L112 72 H196" stroke="#0288D1" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 52 H72 L106 106 H196" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="84" cy="120" r="9.5" fill="#0D47A1" />
              <circle cx="112" cy="72" r="10.5" fill="#0288D1" />
              <circle cx="106" cy="106" r="9.5" fill="#0D47A1" />
              <circle r="6" fill="#D9A441">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M20 120 H84 L112 72 H196" />
              </circle>
              <circle r="5.5" fill="#7DD3FC">
                <animateMotion dur="5.6s" begin="1.2s" repeatCount="indefinite" path="M20 52 H72 L106 106 H196" />
              </circle>
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-20 right-[8%] w-40 h-40 opacity-[0.48] dark:opacity-[0.56]">
            <svg viewBox="0 0 150 150" fill="none" className="w-full h-full">
              <polygon points="75,14 128,44 128,106 75,136 22,106 22,44" stroke="#0288D1" strokeWidth="3.5" strokeDasharray="10 6" className="sector-spin-slow" />
              <rect x="52" y="68" width="46" height="36" rx="8" fill={`url(#${blueGrad})`} />
              <path d="M60 68 V54 C60 43 90 43 90 54 V68" stroke="#0D47A1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <circle cx="75" cy="86" r="5.5" fill="#FFE082" className="sector-glow-pulse" />
            </svg>
          </div>
        </>
      )}

      {/* 6. PRIVACY SECTOR: Vault Padlock, Shielded Workspace Laptop, Protected Folders & Keys */}
      {sectorId === 'privacy' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-3 sm:right-10 w-44 h-48 opacity-[0.50] dark:opacity-[0.58]">
            <svg viewBox="0 0 170 190" fill="none" className="w-full h-full">
              <circle cx="85" cy="108" r="68" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="8 6" className="sector-glow-pulse" />
              <path d="M56 84 V58 C56 38 114 38 114 58 V84" stroke="#0D47A1" strokeWidth="10" strokeLinecap="round" fill="none" />
              <rect x="40" y="80" width="90" height="74" rx="16" fill={`url(#${goldGrad})`} stroke="#0D47A1" strokeWidth="3.5" />
              <circle cx="85" cy="112" r="11" fill="#082B66" />
              <rect x="81" y="116" width="8" height="16" rx="4" fill="#082B66" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-4 sm:left-12 w-52 h-44 opacity-[0.50] dark:opacity-[0.56]">
            <svg viewBox="0 0 210 165" fill="none" className="w-full h-full">
              <rect x="30" y="24" width="150" height="96" rx="12" fill="#082B66" stroke={`url(#${skyGrad})`} strokeWidth="4" />
              <path d="M16 120 H194 L182 136 H28 Z" fill={`url(#${blueGrad})`} />
              <circle cx="56" cy="56" r="5" fill="#7DD3FC" />
              <circle cx="72" cy="56" r="5" fill="#7DD3FC" />
              <circle cx="88" cy="56" r="5" fill="#7DD3FC" />
              <circle cx="104" cy="56" r="5" fill="#7DD3FC" />
              <rect x="50" y="76" width="76" height="10" rx="5" fill="#38BDF8" fillOpacity="0.65" />
              <path d="M144 48 L164 56 V72 C164 86 154 96 144 100 C134 96 124 86 124 72 V56 Z" fill="#22A06B" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="animate-robot-glide-wide absolute top-[15%] left-3 sm:left-[7%] w-44 h-40 opacity-[0.48] dark:opacity-[0.55]">
            <svg viewBox="0 0 180 150" fill="none" className="w-full h-full">
              <path d="M22 44 H74 L88 58 H156 V124 H22 Z" fill={`url(#${skyGrad})`} fillOpacity="0.9" stroke="#0D47A1" strokeWidth="3.5" />
              <path d="M52 90 Q90 62 128 90 Q90 118 52 90 Z" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="3" />
              <circle cx="90" cy="90" r="10" fill="#0288D1" />
              <line x1="60" y1="112" x2="120" y2="68" stroke="#D9A441" strokeWidth="4.5" strokeLinecap="round" className="sector-glow-pulse" />
            </svg>
          </div>

          <div className="animate-robot-patrol-c absolute bottom-20 right-[8%] w-40 h-36 opacity-[0.48] dark:opacity-[0.56]">
            <svg viewBox="0 0 160 130" fill="none" className="w-full h-full">
              <circle cx="48" cy="64" r="24" stroke={`url(#${blueGrad})`} strokeWidth="8" fill="#E3F2FD" fillOpacity="0.8" />
              <line x1="72" y1="64" x2="136" y2="64" stroke="#0D47A1" strokeWidth="8" strokeLinecap="round" />
              <line x1="112" y1="64" x2="112" y2="86" stroke="#D9A441" strokeWidth="7" strokeLinecap="round" />
              <line x1="128" y1="64" x2="128" y2="82" stroke="#D9A441" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}

      {/* Calm Flowing Brand Wave at the Bottom */}
      <svg
        className="animate-wave-drift absolute bottom-0 left-0 w-[120%] max-w-none h-64 opacity-35 dark:opacity-20"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill={`url(#${waveGrad})`}
          d="M0,192L60,181.3C120,171,240,149,360,154.7C480,160,600,192,720,213.3C840,235,960,245,1080,224C1200,203,1320,149,1380,122.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>
    </div>
  );
};

export const SectorHeroMotifs: React.FC<{ sectorId: SectorId }> = ({ sectorId }) => {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {sectorId === 'education' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(360 115)">
            <g className="bg-book-left">
              <path d="M90 92 C66 84 40 88 22 92 L26 34 C46 30 70 32 90 44 Z" fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
            <g className="bg-book-right">
              <path d="M90 92 C114 84 140 88 158 92 L154 34 C134 30 110 32 90 44 Z" fill="#B3E5FC" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
          </g>
          <g transform="translate(40 30)" className="bg-pen-write">
            <path d="M18 52 L62 8 L72 18 L28 62 L12 66 Z" fill="#FFE082" fillOpacity="0.85" />
          </g>
          <rect x="440" y="22" width="132" height="78" rx="10" stroke="#B3E5FC" strokeWidth="2.5" fill="#062863" fillOpacity="0.45" />
          <line x1="458" y1="46" x2="538" y2="46" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" className="sector-glow-pulse" />
          <line x1="458" y1="66" x2="552" y2="66" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {sectorId === 'research' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(470 95)">
            <ellipse cx="0" cy="0" rx="58" ry="20" stroke="#FFFFFF" strokeWidth="2.2" className="sector-spin-slow" />
            <ellipse cx="0" cy="0" rx="58" ry="20" transform="rotate(60)" stroke="#7DD3FC" strokeWidth="2.2" className="sector-spin-reverse" />
            <ellipse cx="0" cy="0" rx="58" ry="20" transform="rotate(-60)" stroke="#FFE082" strokeWidth="2.2" className="sector-spin-slow" />
            <circle cx="0" cy="0" r="8" fill="#FFE082" className="sector-glow-pulse" />
          </g>
          <g transform="translate(300 110)">
            <path d="M40 10 H64 M44 10 V36 L20 96 C18 102 22 108 30 108 H74 C82 108 86 102 84 96 L60 36 V10" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="48" cy="88" r="4" fill="#FFFFFF" className="bg-flask-bubble" />
            <circle cx="58" cy="94" r="3.5" fill="#FFE082" className="bg-flask-bubble" style={{ animationDelay: '1.3s' }} />
          </g>
        </svg>
      )}

      {sectorId === 'media' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(410 34)" className="bg-camera-pan">
            <rect x="0" y="16" width="84" height="50" rx="10" fill="#FFFFFF" fillOpacity="0.28" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="84,26 116,14 116,68 84,56" fill="#7DD3FC" fillOpacity="0.45" />
            <circle cx="16" cy="30" r="5" fill="#FCA5A5" className="sector-glow-pulse" />
          </g>
          <g transform="translate(470 155)">
            <circle cx="0" cy="0" r="28" stroke="#FFFFFF" strokeWidth="2" className="bg-sound-ripple" />
            <rect x="-12" y="-22" width="24" height="42" rx="12" fill="#FFFFFF" fillOpacity="0.45" />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={310 + i * 14}
              y={170}
              width="6"
              height={22 + ((i * 9) % 26)}
              rx="3"
              fill="#B3E5FC"
              className="sector-wave-bar"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}
        </svg>
      )}

      {sectorId === 'deepfake' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(430 40)">
            <path d="M0 24 V0 H24 M96 0 H120 V24 M0 116 V140 H24 M96 140 H120 V116" stroke="#FFFFFF" strokeWidth="3" />
            <ellipse cx="60" cy="70" rx="34" ry="44" stroke="#7DD3FC" strokeWidth="2.2" strokeDasharray="6 4" />
            <line x1="14" y1="70" x2="106" y2="70" stroke="#FFE082" strokeWidth="3" className="bg-face-scan" />
          </g>
          <circle cx="340" cy="180" r="44" stroke="#B3E5FC" strokeWidth="2.2" strokeDasharray="12 8" className="sector-spin-slow" />
        </svg>
      )}

      {sectorId === 'cybersecurity' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(430 34)" className="sector-soft-float">
            <path d="M60 8 L112 28 V68 C112 104 88 128 60 140 C32 128 8 104 8 68 V28 Z" fill="#FFFFFF" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="60" cy="72" r="14" stroke="#FFE082" strokeWidth="2.5" className="sector-glow-pulse" />
          </g>
          <path d="M220 210 H340 L375 165 H560" stroke="#B3E5FC" strokeWidth="2.5" />
          <circle r="5" fill="#FFE082">
            <animateMotion dur="4.5s" repeatCount="indefinite" path="M220 210 H340 L375 165 H560" />
          </circle>
        </svg>
      )}

      {sectorId === 'privacy' && (
        <svg viewBox="0 0 600 260" className="w-full h-full opacity-28" fill="none">
          <g transform="translate(440 46)" className="sector-soft-float">
            <path d="M24 44 V26 C24 10 68 10 68 26 V44" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            <rect x="12" y="42" width="68" height="54" rx="12" fill="#FFE082" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="46" cy="68" r="7" fill="#0D47A1" />
          </g>
          <g transform="translate(290 155)" className="sector-glow-pulse">
            <path d="M0 24 Q40 -4 80 24 Q40 52 0 24 Z" stroke="#FFFFFF" strokeWidth="2.5" fill="#FFFFFF" fillOpacity="0.18" />
            <circle cx="40" cy="24" r="8" fill="#B3E5FC" />
          </g>
        </svg>
      )}
    </div>
  );
};
