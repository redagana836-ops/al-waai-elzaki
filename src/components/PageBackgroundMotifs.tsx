import React, { useId } from 'react';
import type { PageRoute } from '../types';

interface PageBackgroundMotifsProps {
  page: PageRoute['page'];
  blueGrad: string;
  skyGrad: string;
  goldGrad: string;
}

export const PageBackgroundMotifs: React.FC<PageBackgroundMotifsProps> = ({
  page,
  blueGrad,
  skyGrad,
  goldGrad,
}) => {
  const uid = useId().replace(/:/g, '');
  const visorGrad = `pVisor-${uid}`;

  return (
    <>
      <svg className="sr-only" width="0" height="0">
        <defs>
          <linearGradient id={visorGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#041533" />
            <stop offset="100%" stopColor="#082B66" />
          </linearGradient>
        </defs>
      </svg>

      {/* 1. HOME PAGE: AI Guardian Constellation + Knowledge Orbs + Roaming Smart Sentinel */}
      {page === 'home' && (
        <>
          <div className="sector-soft-float absolute top-[11%] right-2 sm:right-8 w-52 h-52 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <circle cx="110" cy="110" r="88" stroke="#0288D1" strokeWidth="2" strokeDasharray="8 6" className="sector-spin-slow" />
              <circle cx="110" cy="110" r="64" stroke="#D9A441" strokeWidth="1.8" strokeDasharray="5 5" className="sector-spin-reverse" />
              <circle cx="110" cy="110" r="34" fill={`url(#${blueGrad})`} fillOpacity="0.22" stroke={`url(#${blueGrad})`} strokeWidth="2.8" />
              <path d="M96 110 L106 120 L126 98" stroke="#FFE082" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="sector-glow-pulse" />
              {[
                { cx: 110, cy: 22, fill: '#38BDF8', d: '0s' },
                { cx: 198, cy: 110, fill: '#D9A441', d: '0.7s' },
                { cx: 110, cy: 198, fill: '#0288D1', d: '1.4s' },
                { cx: 22, cy: 110, fill: '#7DD3FC', d: '2.1s' },
              ].map((n, i) => (
                <circle key={i} cx={n.cx} cy={n.cy} r="7" fill={n.fill} className="sector-glow-pulse" style={{ animationDelay: n.d }} />
              ))}
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-8 w-44 h-48 opacity-[0.38] dark:opacity-[0.44]">
            <svg className="w-full h-full" viewBox="0 0 240 260" fill="none">
              <g className="animate-robot-arm-left">
                <rect x="44" y="118" width="22" height="54" rx="11" fill={`url(#${blueGrad})`} />
                <circle cx="55" cy="178" r="8" fill="#38BDF8" />
              </g>
              <g className="animate-robot-arm-right">
                <rect x="174" y="114" width="22" height="54" rx="11" fill={`url(#${blueGrad})`} />
                <circle cx="185" cy="174" r="8" fill="#38BDF8" />
              </g>
              <rect x="74" y="112" width="92" height="84" rx="26" fill={`url(#${blueGrad})`} />
              <circle cx="120" cy="154" r="16" fill="#E3F2FD" fillOpacity="0.22" stroke="#FFE082" strokeWidth="2.5" />
              <circle cx="120" cy="154" r="5" fill="#FFE082" />
              <g className="animate-robot-head">
                <line x1="120" y1="22" x2="120" y2="42" stroke="#0288D1" strokeWidth="4" strokeLinecap="round" />
                <circle cx="120" cy="18" r="6" fill="#FFE082" stroke="#0288D1" strokeWidth="2" />
                <rect x="74" y="40" width="92" height="64" rx="24" fill={`url(#${blueGrad})`} />
                <rect x="84" y="52" width="72" height="36" rx="14" fill={`url(#${visorGrad})`} />
                <g className="animate-robot-eyes">
                  <rect x="98" y="64" width="12" height="14" rx="6" fill="#38BDF8" />
                  <rect x="130" y="64" width="12" height="14" rx="6" fill="#38BDF8" />
                </g>
              </g>
            </svg>
          </div>

          <div className="sector-soft-float hidden md:block absolute top-[46%] left-[12%] w-36 h-36 opacity-[0.34] dark:opacity-[0.42]" style={{ animationDelay: '1.1s' }}>
            <svg viewBox="0 0 150 150" fill="none" className="w-full h-full">
              <rect x="20" y="34" width="110" height="82" rx="16" fill="#082B66" fillOpacity="0.82" stroke="#38BDF8" strokeWidth="2.5" />
              <rect x="36" y="80" width="14" height="22" rx="4" fill="#38BDF8" className="sector-wave-bar" />
              <rect x="58" y="64" width="14" height="38" rx="4" fill="#0288D1" className="sector-wave-bar" style={{ animationDelay: '0.3s' }} />
              <rect x="80" y="50" width="14" height="52" rx="4" fill="#D9A441" className="sector-wave-bar" style={{ animationDelay: '0.6s' }} />
              <rect x="102" y="70" width="14" height="32" rx="4" fill="#7DD3FC" className="sector-wave-bar" style={{ animationDelay: '0.9s' }} />
            </svg>
          </div>

          <div className="animate-robot-patrol-c hidden sm:block absolute bottom-20 right-[8%] w-36 h-36 opacity-[0.38] dark:opacity-[0.46]">
            <svg viewBox="0 0 150 150" fill="none" className="w-full h-full">
              <polygon points="75,14 128,44 128,106 75,136 22,106 22,44" stroke="#0288D1" strokeWidth="2.5" strokeDasharray="8 5" className="sector-spin-reverse" />
              <circle cx="75" cy="75" r="24" fill={`url(#${blueGrad})`} />
              <rect x="55" y="65" width="40" height="18" rx="9" fill={`url(#${visorGrad})`} />
              <circle cx="66" cy="74" r="3.5" fill="#FFE082" />
              <circle cx="84" cy="74" r="3.5" fill="#FFE082" />
            </svg>
          </div>
        </>
      )}

      {/* 2. SECTORS OVERVIEW: 6-Node Orbital Nexus Wheel & Sector Satellites */}
      {page === 'sectors' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-3 sm:right-10 w-56 h-56 opacity-[0.44] dark:opacity-[0.50]">
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full">
              <circle cx="120" cy="120" r="96" stroke={`url(#${blueGrad})`} strokeWidth="2.5" strokeDasharray="10 6" className="sector-spin-slow" />
              <polygon points="120,38 190,79 190,161 120,202 50,161 50,79" stroke="#D9A441" strokeWidth="2.2" fill="#082B66" fillOpacity="0.16" />
              <circle cx="120" cy="120" r="28" fill={`url(#${blueGrad})`} />
              <circle cx="120" cy="120" r="10" fill="#FFE082" className="sector-glow-pulse" />
              {[
                { cx: 120, cy: 38, color: '#0288D1', delay: '0s' },
                { cx: 190, cy: 79, color: '#22A06B', delay: '0.5s' },
                { cx: 190, cy: 161, color: '#D9A441', delay: '1.0s' },
                { cx: 120, cy: 202, color: '#38BDF8', delay: '1.5s' },
                { cx: 50, cy: 161, color: '#0D47A1', delay: '2.0s' },
                { cx: 50, cy: 79, color: '#7DD3FC', delay: '2.5s' },
              ].map((pt, i) => (
                <g key={i}>
                  <line x1="120" y1="120" x2={pt.cx} y2={pt.cy} stroke="#38BDF8" strokeWidth="1.8" strokeOpacity="0.6" />
                  <circle cx={pt.cx} cy={pt.cy} r="10" fill={pt.color} className="sector-seq-pulse" style={{ animationDelay: pt.delay }} />
                </g>
              ))}
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-3 sm:left-10 w-44 h-44 opacity-[0.44] dark:opacity-[0.50]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <circle cx="90" cy="90" r="70" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 6" className="sector-spin-reverse" />
              <rect x="44" y="44" width="38" height="38" rx="10" fill={`url(#${blueGrad})`} />
              <rect x="98" y="44" width="38" height="38" rx="10" fill={`url(#${skyGrad})`} />
              <rect x="44" y="98" width="38" height="38" rx="10" fill={`url(#${goldGrad})`} />
              <rect x="98" y="98" width="38" height="38" rx="10" fill={`url(#${blueGrad})`} />
            </svg>
          </div>

          <div className="animate-robot-arc hidden md:block absolute top-[48%] right-[16%] w-32 h-32 opacity-[0.36] dark:opacity-[0.44]">
            <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
              <path d="M12 58 L36 44 V72 Z" fill={`url(#${skyGrad})`} />
              <path d="M108 58 L84 44 V72 Z" fill={`url(#${skyGrad})`} />
              <rect x="35" y="34" width="50" height="48" rx="20" fill={`url(#${blueGrad})`} />
              <rect x="43" y="46" width="34" height="18" rx="9" fill={`url(#${visorGrad})`} />
              <rect x="50" y="52" width="20" height="6" rx="3" fill="#38BDF8" />
            </svg>
          </div>
        </>
      )}

      {/* 3. LIBRARY & MEDIA: Presentation Slides, Spinning Film Reels, Open Reference Books, Audio Equalizer */}
      {page === 'library' && (
        <>
          {/* Top-right Animated Presentation Projector Screen */}
          <div className="sector-soft-float absolute top-[11%] right-2 sm:right-8 w-56 h-44 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 220 175" fill="none" className="w-full h-full">
              <rect x="16" y="14" width="188" height="118" rx="14" fill="#082B66" fillOpacity="0.88" stroke={`url(#${blueGrad})`} strokeWidth="4" />
              <rect x="34" y="32" width="76" height="10" rx="5" fill="#FFE082" className="sector-glow-pulse" />
              <rect x="34" y="52" width="60" height="7" rx="3.5" fill="#B3E5FC" opacity="0.85" />
              {/* Mini growing slide bars */}
              <rect x="128" y="84" width="14" height="30" rx="3" fill="#38BDF8" className="sector-wave-bar" />
              <rect x="148" y="64" width="14" height="50" rx="3" fill="#0288D1" className="sector-wave-bar" style={{ animationDelay: '0.35s' }} />
              <rect x="168" y="48" width="14" height="66" rx="3" fill="#D9A441" className="sector-wave-bar" style={{ animationDelay: '0.7s' }} />
              <circle cx="52" cy="96" r="18" stroke="#38BDF8" strokeWidth="3" strokeDasharray="18 8" className="sector-spin-slow" />
              <line x1="110" y1="132" x2="110" y2="158" stroke={`url(#${blueGrad})`} strokeWidth="5" strokeLinecap="round" />
              <line x1="78" y1="162" x2="142" y2="162" stroke={`url(#${blueGrad})`} strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Bottom-left Flapping Open Media Library Book */}
          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-48 h-36 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 200 150" fill="none" className="w-full h-full">
              <path d="M22 106 Q100 124 178 106 L172 118 Q100 134 28 118 Z" fill={`url(#${blueGrad})`} />
              <g className="bg-book-left">
                <path d="M100 108 C75 98 46 102 26 106 L30 42 C52 38 78 40 100 54 Z" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
                <line x1="42" y1="58" x2="86" y2="62" stroke="#0288D1" strokeWidth="3" strokeLinecap="round" />
                <line x1="42" y1="76" x2="80" y2="80" stroke="#D9A441" strokeWidth="3" strokeLinecap="round" />
              </g>
              <g className="bg-book-right">
                <path d="M100 108 C125 98 154 102 174 106 L170 42 C148 38 122 40 100 54 Z" fill="#E3F2FD" stroke="#0288D1" strokeWidth="3" />
                <polygon points="128,62 128,88 150,75" fill="#0288D1" />
              </g>
            </svg>
          </div>

          {/* Mid-left Spinning Cinema Film Reel & Video Portal */}
          <div className="sector-soft-float hidden md:block absolute top-[42%] left-[8%] w-40 h-40 opacity-[0.42] dark:opacity-[0.48]" style={{ animationDelay: '0.8s' }}>
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <circle cx="80" cy="80" r="62" fill="#082B66" fillOpacity="0.85" stroke={`url(#${blueGrad})`} strokeWidth="4" />
              <g className="sector-spin-slow">
                <circle cx="80" cy="40" r="11" fill="#E3F2FD" />
                <circle cx="120" cy="80" r="11" fill="#E3F2FD" />
                <circle cx="80" cy="120" r="11" fill="#E3F2FD" />
                <circle cx="40" cy="80" r="11" fill="#E3F2FD" />
              </g>
              <circle cx="80" cy="80" r="20" fill={`url(#${goldGrad})`} />
              <polygon points="75,70 75,90 92,80" fill="#082B66" />
            </svg>
          </div>

          {/* Bottom-right Infographic Flow Nodes & Equalizer */}
          <div className="animate-robot-patrol-c hidden sm:block absolute bottom-20 right-[8%] w-44 h-36 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 180 140" fill="none" className="w-full h-full">
              <path d="M22 86 C54 32, 126 116, 158 50" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="7 5" fill="none" />
              <circle cx="22" cy="86" r="12" fill="#0288D1" className="sector-seq-pulse" />
              <circle cx="90" cy="72" r="14" fill="#D9A441" className="sector-seq-pulse" style={{ animationDelay: '0.8s' }} />
              <circle cx="158" cy="50" r="12" fill="#22A06B" className="sector-seq-pulse" style={{ animationDelay: '1.6s' }} />
              {[42, 62, 82, 102, 122].map((x, idx) => (
                <rect
                  key={x}
                  x={x}
                  y="108"
                  width="9"
                  height="22"
                  rx="4"
                  fill={idx % 2 === 0 ? '#0288D1' : '#7DD3FC'}
                  className="sector-wave-bar"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />
              ))}
            </svg>
          </div>
        </>
      )}

      {/* 4. INTERNATIONAL REPORTS / DOCS: Orbiting Global Treaties Globe, UNESCO Colonnade, EU Risk Prism, Signed Charters */}
      {page === 'reports' && (
        <>
          {/* Top-right Orbiting Treaty Globe */}
          <div className="sector-soft-float absolute top-[11%] right-2 sm:right-8 w-52 h-52 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <ellipse cx="110" cy="110" rx="94" ry="38" transform="rotate(-22 110 110)" stroke="#D9A441" strokeWidth="2.5" strokeDasharray="8 6" className="sector-spin-slow" />
              <circle cx="110" cy="110" r="64" fill="#082B66" fillOpacity="0.82" stroke={`url(#${blueGrad})`} strokeWidth="4" />
              <ellipse cx="110" cy="110" rx="28" ry="64" stroke="#38BDF8" strokeWidth="2" />
              <line x1="46" y1="110" x2="174" y2="110" stroke="#38BDF8" strokeWidth="2" />
              <path d="M56 80 Q110 92 164 80 M56 140 Q110 128 164 140" stroke="#7DD3FC" strokeWidth="1.8" />
              <circle cx="176" cy="70" r="8" fill="#FFE082" className="sector-glow-pulse" />
            </svg>
          </div>

          {/* Bottom-left UNESCO Classical Pillars & Gold Charter Seal */}
          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-48 h-40 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 200 160" fill="none" className="w-full h-full">
              <polygon points="100,18 22,58 178,58" fill={`url(#${blueGrad})`} stroke="#7DD3FC" strokeWidth="2.5" />
              <rect x="28" y="130" width="144" height="14" rx="4" fill={`url(#${blueGrad})`} />
              {[42, 74, 108, 140].map((x, idx) => (
                <rect key={x} x={x} y="62" width="16" height="66" rx="3" fill={idx % 2 === 0 ? '#E3F2FD' : '#B3E5FC'} stroke="#0288D1" strokeWidth="2" />
              ))}
              <circle cx="100" cy="42" r="9" fill="#FFE082" className="sector-glow-pulse" />
            </svg>
          </div>

          {/* Mid-left EU AI Act Tiered Risk Pyramid */}
          <div className="sector-soft-float hidden md:block absolute top-[44%] left-[10%] w-36 h-36 opacity-[0.42] dark:opacity-[0.48]" style={{ animationDelay: '1s' }}>
            <svg viewBox="0 0 160 150" fill="none" className="w-full h-full">
              <polygon points="80,18 58,50 102,50" fill="#D64545" className="sector-seq-pulse" />
              <polygon points="54,56 106,56 122,86 38,86" fill="#D9A441" className="sector-seq-pulse" style={{ animationDelay: '0.6s' }} />
              <polygon points="34,92 126,92 142,126 18,126" fill="#0288D1" className="sector-seq-pulse" style={{ animationDelay: '1.2s' }} />
            </svg>
          </div>

          {/* Bottom-right Signed Global Charter Scroll */}
          <div className="animate-robot-patrol-c hidden sm:block absolute bottom-20 right-[8%] w-40 h-40 opacity-[0.44] dark:opacity-[0.50]">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <rect x="34" y="20" width="92" height="120" rx="12" fill="#FFFFFF" stroke={`url(#${blueGrad})`} strokeWidth="3.5" />
              <line x1="50" y1="44" x2="110" y2="44" stroke="#0D47A1" strokeWidth="4" strokeLinecap="round" />
              <line x1="50" y1="64" x2="104" y2="64" stroke="#0288D1" strokeWidth="3" strokeLinecap="round" />
              <line x1="50" y1="82" x2="96" y2="82" stroke="#0288D1" strokeWidth="3" strokeLinecap="round" />
              <circle cx="96" cy="114" r="14" fill={`url(#${goldGrad})`} className="sector-glow-pulse" />
              <path d="M90 114 L95 119 L104 108" stroke="#082B66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </>
      )}

      {/* 5. SEARCH PAGE: Sweeping Semantic Radar, Inspecting Magnifier Lenses, Laser Index Scan */}
      {page === 'search' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-3 sm:right-10 w-52 h-52 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <circle cx="110" cy="110" r="88" fill="#082B66" fillOpacity="0.16" stroke="#0288D1" strokeWidth="2.5" />
              <circle cx="110" cy="110" r="60" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="110" cy="110" r="32" stroke="#D9A441" strokeWidth="2" />
              <g className="sector-spin-slow">
                <path d="M110 110 L110 22 A88 88 0 0 1 186 66 Z" fill="#38BDF8" fillOpacity="0.28" />
                <line x1="110" y1="110" x2="110" y2="22" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
              </g>
              <circle cx="146" cy="76" r="6" fill="#FFE082" className="sector-glow-pulse" />
              <circle cx="72" cy="142" r="5" fill="#38BDF8" className="sector-glow-pulse" style={{ animationDelay: '1.1s' }} />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-3 sm:left-10 w-44 h-44 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <g className="bg-magnifier-inspect">
                <circle cx="76" cy="76" r="44" fill="#38BDF8" fillOpacity="0.18" stroke={`url(#${blueGrad})`} strokeWidth="7" />
                <path d="M54 64 C62 52 78 48 92 54" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                <line x1="108" y1="108" x2="148" y2="148" stroke={`url(#${goldGrad})`} strokeWidth="12" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <div className="sector-soft-float hidden md:block absolute top-[46%] left-[10%] w-44 h-32 opacity-[0.42] dark:opacity-[0.48]">
            <svg viewBox="0 0 180 130" fill="none" className="w-full h-full">
              <rect x="16" y="18" width="148" height="94" rx="14" fill="#082B66" fillOpacity="0.82" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="34" y1="42" x2="138" y2="42" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
              <line x1="34" y1="64" x2="116" y2="64" stroke="#E3F2FD" strokeWidth="3" strokeLinecap="round" />
              <line x1="34" y1="86" x2="128" y2="86" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
              <line x1="20" y1="65" x2="160" y2="65" stroke="#38BDF8" strokeWidth="2.5" className="bg-face-scan" />
            </svg>
          </div>
        </>
      )}

      {/* 6. CHATBOT PAGE: Conversational Assistant Bot, Animated Speech Bubbles & Typing Spark Nodes */}
      {page === 'chatbot' && (
        <>
          <div className="animate-robot-patrol-b absolute top-[12%] right-3 sm:right-10 w-44 h-48 opacity-[0.48] dark:opacity-[0.54]">
            <svg className="w-full h-full" viewBox="0 0 240 260" fill="none">
              <g className="animate-robot-arm-left">
                <rect x="46" y="122" width="20" height="48" rx="10" fill={`url(#${skyGrad})`} />
              </g>
              <g className="animate-robot-arm-right">
                <rect x="174" y="110" width="20" height="48" rx="10" fill={`url(#${skyGrad})`} />
              </g>
              <rect x="78" y="116" width="84" height="78" rx="24" fill={`url(#${blueGrad})`} />
              <circle cx="120" cy="154" r="14" fill="#FFE082" fillOpacity="0.28" stroke="#FFE082" strokeWidth="2.5" />
              <g className="animate-robot-head">
                <line x1="120" y1="26" x2="120" y2="44" stroke="#0288D1" strokeWidth="4" strokeLinecap="round" />
                <circle cx="120" cy="20" r="7" fill="#FFE082" />
                <rect x="76" y="42" width="88" height="62" rx="22" fill={`url(#${blueGrad})`} />
                <rect x="86" y="54" width="68" height="34" rx="13" fill={`url(#${visorGrad})`} />
                <g className="animate-robot-eyes">
                  <circle cx="106" cy="71" r="6.5" fill="#38BDF8" />
                  <circle cx="134" cy="71" r="6.5" fill="#38BDF8" />
                </g>
              </g>
            </svg>
          </div>

          <div className="sector-soft-float absolute bottom-20 left-3 sm:left-10 w-52 h-40 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 165" fill="none" className="w-full h-full">
              {/* Reply Bubble */}
              <rect x="18" y="18" width="146" height="62" rx="18" fill={`url(#${blueGrad})`} />
              <polygon points="40,80 58,80 34,98" fill="#0288D1" />
              <circle cx="66" cy="49" r="7" fill="#FFFFFF" className="sector-seq-pulse" />
              <circle cx="92" cy="49" r="7" fill="#FFE082" className="sector-seq-pulse" style={{ animationDelay: '0.45s' }} />
              <circle cx="118" cy="49" r="7" fill="#B3E5FC" className="sector-seq-pulse" style={{ animationDelay: '0.9s' }} />
              {/* User Question Bubble */}
              <rect x="64" y="94" width="138" height="48" rx="16" fill="#082B66" fillOpacity="0.86" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="84" y1="114" x2="178" y2="114" stroke="#7DD3FC" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="84" y1="127" x2="152" y2="127" stroke="#E3F2FD" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          <div className="sector-soft-float hidden md:block absolute top-[45%] left-[12%] w-32 h-32 opacity-[0.40] dark:opacity-[0.46]" style={{ animationDelay: '1.3s' }}>
            <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
              <circle cx="70" cy="70" r="46" stroke="#0288D1" strokeWidth="2.5" className="bg-sound-ripple" />
              <circle cx="70" cy="70" r="24" fill={`url(#${goldGrad})`} />
              <path d="M56 70 H84 M70 56 V84" stroke="#082B66" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}

      {/* 7. SMART SCALE PAGE: Golden Tilting Ethics Balance Scale, 5-Point Governance Shield & Check Arc */}
      {page === 'smart-scale' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-56 h-48 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 230 200" fill="none" className="w-full h-full">
              <rect x="109" y="34" width="12" height="134" rx="6" fill={`url(#${blueGrad})`} />
              <rect x="64" y="164" width="102" height="16" rx="8" fill={`url(#${blueGrad})`} />
              <g className="bg-scale-tilt">
                <rect x="34" y="54" width="162" height="10" rx="5" fill={`url(#${goldGrad})`} />
                {/* Left Pan (Benefits) */}
                <line x1="48" y1="64" x2="30" y2="112" stroke="#38BDF8" strokeWidth="2.5" />
                <line x1="48" y1="64" x2="66" y2="112" stroke="#38BDF8" strokeWidth="2.5" />
                <path d="M24 112 Q48 134 72 112 Z" fill="#22A06B" fillOpacity="0.88" />
                {/* Right Pan (Controls) */}
                <line x1="182" y1="64" x2="164" y2="112" stroke="#D9A441" strokeWidth="2.5" />
                <line x1="182" y1="64" x2="200" y2="112" stroke="#D9A441" strokeWidth="2.5" />
                <path d="M158 112 Q182 134 206 112 Z" fill="#0288D1" fillOpacity="0.88" />
              </g>
              <circle cx="115" cy="58" r="11" fill="#082B66" stroke="#FFE082" strokeWidth="3" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-44 h-44 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <circle cx="90" cy="90" r="76" stroke="#D9A441" strokeWidth="2" strokeDasharray="8 6" className="sector-spin-slow" />
              <path d="M90 28 L138 48 V92 C138 124 116 144 90 156 C64 144 42 124 42 92 V48 Z" fill={`url(#${blueGrad})`} />
              <path d="M72 90 L85 104 L112 72" stroke="#FFE082" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </>
      )}

      {/* 8. LEARNING JOURNEY PAGE: Transformer Multi-Head Rings, Token Cubes & Stepping Trail */}
      {page === 'journey' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-52 h-52 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <circle cx="110" cy="110" r="88" stroke="#38BDF8" strokeWidth="2" strokeDasharray="8 6" className="sector-spin-slow" />
              <circle cx="110" cy="110" r="62" stroke="#D9A441" strokeWidth="2.2" strokeDasharray="5 5" className="sector-spin-reverse" />
              {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                const x = 110 + Math.cos(rad) * 62;
                const y = 110 + Math.sin(rad) * 62;
                return (
                  <g key={deg}>
                    <line x1="110" y1="110" x2={x} y2={y} stroke="#7DD3FC" strokeWidth="1.8" />
                    <circle cx={x} cy={y} r="7" fill={idx % 2 === 0 ? '#0288D1' : '#FFE082'} className="sector-seq-pulse" style={{ animationDelay: `${idx * 0.35}s` }} />
                  </g>
                );
              })}
              <circle cx="110" cy="110" r="18" fill={`url(#${blueGrad})`} />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-48 h-36 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 200 140" fill="none" className="w-full h-full">
              {/* Token vector progression */}
              <rect x="18" y="42" width="38" height="38" rx="10" fill={`url(#${blueGrad})`} className="sector-seq-pulse" />
              <rect x="80" y="34" width="38" height="54" rx="10" fill={`url(#${goldGrad})`} className="sector-seq-pulse" style={{ animationDelay: '0.5s' }} />
              <rect x="142" y="26" width="38" height="70" rx="10" fill={`url(#${skyGrad})`} className="sector-seq-pulse" style={{ animationDelay: '1s' }} />
              <path d="M56 61 H80 M118 61 H142" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="4 3" />
            </svg>
          </div>

          <div className="animate-robot-patrol-c hidden sm:block absolute bottom-20 right-[8%] w-40 h-40 opacity-[0.40] dark:opacity-[0.46]">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              <path d="M24 126 C44 64, 114 96, 136 30" stroke="#0288D1" strokeWidth="4" strokeDasharray="8 6" fill="none" />
              <circle cx="24" cy="126" r="10" fill="#0288D1" />
              <circle cx="80" cy="80" r="11" fill="#D9A441" className="sector-glow-pulse" />
              <circle cx="136" cy="30" r="12" fill="#22A06B" />
            </svg>
          </div>
        </>
      )}

      {/* 9. INTERACTIVE QUIZ: Moral Decision Compass & Verification Scenario Cards */}
      {page === 'quiz' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-52 h-52 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <circle cx="110" cy="110" r="88" fill="#082B66" fillOpacity="0.16" stroke={`url(#${blueGrad})`} strokeWidth="4" />
              <circle cx="110" cy="110" r="70" stroke="#D9A441" strokeWidth="2" strokeDasharray="6 6" className="sector-spin-slow" />
              <g className="bg-needle-swing">
                <polygon points="110,36 124,110 110,122 96,110" fill="#D9A441" />
                <polygon points="110,184 124,110 110,98 96,110" fill="#0288D1" />
              </g>
              <circle cx="110" cy="110" r="10" fill="#FFFFFF" stroke="#0D47A1" strokeWidth="3" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-44 h-44 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <rect x="26" y="24" width="128" height="132" rx="18" fill="#082B66" fillOpacity="0.86" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="56" cy="62" r="12" fill="#22A06B" />
              <path d="M50 62 L54 66 L63 57" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="78" y1="62" x2="132" y2="62" stroke="#E3F2FD" strokeWidth="4" strokeLinecap="round" />
              <circle cx="56" cy="102" r="12" fill="#0288D1" className="sector-glow-pulse" />
              <line x1="78" y1="102" x2="124" y2="102" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
              <circle cx="56" cy="136" r="10" fill="#D9A441" />
              <line x1="78" y1="136" x2="116" y2="136" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}

      {/* 10. ABOUT PAGE: Academic Knowledge Dome, Open Charter Book & Community Network */}
      {page === 'about' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-52 h-44 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 180" fill="none" className="w-full h-full">
              <path d="M36 112 A74 74 0 0 1 184 112 Z" fill={`url(#${blueGrad})`} fillOpacity="0.28" stroke={`url(#${blueGrad})`} strokeWidth="3.5" />
              <circle cx="110" cy="40" r="14" fill={`url(#${goldGrad})`} className="sector-glow-pulse" />
              <rect x="44" y="112" width="132" height="14" rx="4" fill={`url(#${blueGrad})`} />
              <line x1="68" y1="126" x2="68" y2="162" stroke="#0288D1" strokeWidth="6" strokeLinecap="round" />
              <line x1="110" y1="126" x2="110" y2="162" stroke="#0288D1" strokeWidth="6" strokeLinecap="round" />
              <line x1="152" y1="126" x2="152" y2="162" stroke="#0288D1" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-48 h-36 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 200 150" fill="none" className="w-full h-full">
              <path d="M22 106 Q100 124 178 106 L172 118 Q100 134 28 118 Z" fill={`url(#${blueGrad})`} />
              <g className="bg-book-left">
                <path d="M100 108 C75 98 46 102 26 106 L30 42 C52 38 78 40 100 54 Z" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
                <line x1="42" y1="62" x2="86" y2="66" stroke="#0288D1" strokeWidth="2.8" strokeLinecap="round" />
              </g>
              <g className="bg-book-right">
                <path d="M100 108 C125 98 154 102 174 106 L170 42 C148 38 122 40 100 54 Z" fill="#E3F2FD" stroke="#0288D1" strokeWidth="3" />
                <line x1="114" y1="66" x2="158" y2="62" stroke="#D9A441" strokeWidth="2.8" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </>
      )}

      {/* 11. CONTACT & SUPPORT PAGES: Gliding Signal Envelopes, Paper Planes, Support Lifebuoy & Sound Ripples */}
      {(page === 'contact' || page === 'support') && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-52 h-44 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 220 180" fill="none" className="w-full h-full">
              {page === 'support' ? (
                <>
                  <circle cx="110" cy="90" r="62" stroke={`url(#${blueGrad})`} strokeWidth="18" />
                  <circle cx="110" cy="90" r="62" stroke="#FFE082" strokeWidth="18" strokeDasharray="24 72" className="sector-spin-slow" />
                  <circle cx="110" cy="90" r="34" fill="#082B66" fillOpacity="0.82" />
                  <circle cx="110" cy="90" r="14" fill="#38BDF8" className="bg-sound-ripple" />
                </>
              ) : (
                <g className="bg-envelope-glide">
                  <rect x="28" y="42" width="164" height="104" rx="16" fill="#082B66" fillOpacity="0.88" stroke={`url(#${blueGrad})`} strokeWidth="4" />
                  <path d="M32 50 L110 104 L188 50" stroke="#FFE082" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="176" cy="48" r="14" fill="#22A06B" className="sector-glow-pulse" />
                </g>
              )}
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-44 h-40 opacity-[0.46] dark:opacity-[0.52]">
            <svg viewBox="0 0 180 160" fill="none" className="w-full h-full">
              <circle cx="90" cy="80" r="56" stroke="#38BDF8" strokeWidth="2.5" className="bg-sound-ripple" />
              <polygon points="34,88 148,36 108,128 84,96" fill={`url(#${blueGrad})`} stroke="#FFE082" strokeWidth="2.5" />
              <line x1="84" y1="96" x2="148" y2="36" stroke="#FFFFFF" strokeWidth="2.5" />
            </svg>
          </div>
        </>
      )}

      {/* 12. AUTH PAGE: Cryptographic Vault Lock, Rotating Cipher Ring & Biometric Verification Beam */}
      {page === 'auth' && (
        <>
          <div className="sector-soft-float absolute top-[12%] right-2 sm:right-10 w-52 h-52 opacity-[0.48] dark:opacity-[0.54]">
            <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
              <circle cx="110" cy="110" r="88" stroke="#0288D1" strokeWidth="2.5" strokeDasharray="10 6" className="sector-spin-slow" />
              <circle cx="110" cy="110" r="64" stroke="#D9A441" strokeWidth="2" strokeDasharray="5 5" className="sector-spin-reverse" />
              <path d="M84 96 V76 A26 26 0 0 1 136 76 V96" stroke={`url(#${goldGrad})`} strokeWidth="8" strokeLinecap="round" />
              <rect x="68" y="96" width="84" height="68" rx="14" fill={`url(#${blueGrad})`} />
              <circle cx="110" cy="126" r="10" fill="#FFE082" />
              <line x1="110" y1="134" x2="110" y2="148" stroke="#FFE082" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="animate-robot-patrol-a absolute bottom-16 left-2 sm:left-10 w-44 h-44 opacity-[0.44] dark:opacity-[0.50]">
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              <rect x="34" y="28" width="112" height="124" rx="18" fill="#082B66" fillOpacity="0.86" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="90" cy="76" r="22" stroke="#7DD3FC" strokeWidth="3" />
              <path d="M58 130 C58 112 122 112 122 130" stroke="#7DD3FC" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="42" y1="90" x2="138" y2="90" stroke="#FFE082" strokeWidth="3" className="bg-face-scan" />
            </svg>
          </div>
        </>
      )}
    </>
  );
};
