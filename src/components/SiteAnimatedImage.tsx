import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export type SiteVisualTheme =
  | 'smart-scale'
  | 'journey'
  | 'library'
  | 'docs'
  | 'quiz'
  | 'support'
  | 'chatbot'
  | 'search'
  | 'about'
  | 'contact'
  | 'auth'
  | 'pres-integrity'
  | 'pres-privacy'
  | 'pres-deepfake'
  | 'info-privacy'
  | 'info-deepfake'
  | 'info-factcheck';

export const SITE_VISUAL_ASSETS: Record<SiteVisualTheme, string> = {
  'smart-scale': '/src/assets/images/smart_scale_ethics_1796427102390.jpg',
  journey: '/src/assets/images/learning_journey_ai_1796427103811.jpg',
  library: '/src/assets/images/library_media_studio_1796427104364.jpg',
  docs: '/src/assets/images/global_docs_governance_1796427104220.jpg',
  quiz: '/src/assets/images/ethics_quiz_compass_1796427104447.jpg',
  about: '/src/assets/images/ethics_quiz_compass_1796427104447.jpg',
  support: '/src/assets/images/smart_support_assistant_1796427105931.jpg',
  chatbot: '/src/assets/images/smart_support_assistant_1796427105931.jpg',
  search: '/src/assets/images/smart_support_assistant_1796427105931.jpg',
  contact: '/src/assets/images/global_docs_governance_1796427104220.jpg',
  auth: '/src/assets/images/smart_scale_ethics_1796427102390.jpg',
  'pres-integrity': '/src/assets/images/pres_academic_integrity_1796428643671.jpg',
  'pres-privacy': '/src/assets/images/pres_privacy_shield_1796428642413.jpg',
  'pres-deepfake': '/src/assets/images/pres_deepfake_media_1796428643222.jpg',
  'info-privacy': '/src/assets/images/info_privacy_safety_1796428644209.jpg',
  'info-deepfake': '/src/assets/images/info_deepfake_check_1796428643630.jpg',
  'info-factcheck': '/src/assets/images/info_fact_check_1796428644654.jpg',
};

interface SiteAnimatedImageProps {
  theme: SiteVisualTheme;
  alt: string;
  className?: string;
  caption?: string;
  tagLabel?: string;
}

const SmartScaleOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ssGoldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0" />
        <stop offset="50%" stopColor="#FEF9C3" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="585" cy="180" r="84" fill="none" stroke="#FFE082" strokeWidth="2" strokeDasharray="18 14" className="sector-spin-slow" opacity="0.65" />
      <circle cx="385" cy="365" r="52" fill="#38BDF8" className="sector-glow-pulse" opacity="0.24" />
      <circle cx="785" cy="405" r="48" fill="#D9A441" className="sector-glow-pulse" style={{ animationDelay: '1.5s' }} opacity="0.22" />
      <rect x="160" y="490" width="90" height="290" transform="rotate(18 240 620)" fill="url(#ssGoldSheen)" className="sector-sheen-diag" opacity="0.5" />
      {[
        { x: 350, y: 310, d: '0s' },
        { x: 425, y: 280, d: '1.2s' },
        { x: 585, y: 120, d: '2.1s' },
        { x: 895, y: 540, d: '0.8s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="4.5" fill="#FEF08A" className="sector-spark-rise" style={{ animationDelay: m.d }} />
      ))}
    </g>
  </svg>
);

const JourneyOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1280 720"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      <ellipse cx="835" cy="245" rx="190" ry="72" fill="none" stroke="#FFE082" strokeWidth="2" strokeDasharray="24 16" className="sector-spin-slow" opacity="0.65" />
      <ellipse cx="835" cy="245" rx="135" ry="48" fill="none" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="14 10" className="sector-spin-reverse" opacity="0.7" />
      <circle r="6" fill="#E0F7FA">
        <animateMotion dur="5s" repeatCount="indefinite" path="M210,630 Q430,510 610,415 T835,280" />
      </circle>
      <circle r="5" fill="#FFE082">
        <animateMotion dur="5.8s" begin="1.8s" repeatCount="indefinite" path="M260,645 Q475,525 655,425 T845,270" />
      </circle>
      {[
        { x: 650, y: 185, d: '0s' },
        { x: 1015, y: 165, d: '1.1s' },
        { x: 1045, y: 315, d: '2.2s' },
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="6" fill="#7DD3FC" className="sector-seq-pulse" style={{ animationDelay: p.d }} />
      ))}
    </g>
  </svg>
);

const LibraryOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="libScanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#E0F7FA" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="596" cy="446" r="142" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="34 18 10 18" className="sector-spin-slow" opacity="0.8" />
      <circle cx="596" cy="446" r="108" fill="none" stroke="#FFE082" strokeWidth="2" strokeDasharray="18 14" className="sector-spin-reverse" opacity="0.7" />
      <rect x="205" y="210" width="90" height="220" fill="url(#libScanBeam)" className="sector-scan-x" opacity="0.5" />
      {[
        { x: 895, y: 585, d: '0s' },
        { x: 965, y: 560, d: '1.3s' },
        { x: 1030, y: 585, d: '2.2s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="4.5" fill="#FFE082" className="sector-spark-rise" style={{ animationDelay: m.d }} />
      ))}
    </g>
  </svg>
);

const DocsOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      <ellipse cx="600" cy="448" rx="285" ry="118" fill="none" stroke="#FFE082" strokeWidth="2" strokeDasharray="28 18" className="sector-spin-slow" opacity="0.65" />
      <ellipse cx="600" cy="448" rx="235" ry="185" fill="none" stroke="#7DD3FC" strokeWidth="1.8" strokeDasharray="18 14" className="sector-spin-reverse" opacity="0.55" />
      <circle r="6" fill="#FFE082">
        <animateMotion dur="7s" repeatCount="indefinite" path="M315,448 A285,118 0 1,0 885,448 A285,118 0 1,0 315,448" />
      </circle>
      <circle r="5" fill="#38BDF8">
        <animateMotion dur="8.5s" begin="2s" repeatCount="indefinite" path="M885,448 A285,118 0 1,0 315,448 A285,118 0 1,0 885,448" />
      </circle>
    </g>
  </svg>
);

const QuizOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="600" cy="456" r="245" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="32 16 8 16" className="sector-spin-slow" opacity="0.72" />
      <circle cx="600" cy="456" r="288" fill="none" stroke="#FFE082" strokeWidth="1.6" strokeDasharray="14 14" className="sector-spin-reverse" opacity="0.55" />
      {[
        { x: 260, y: 295, d: '0s' },
        { x: 430, y: 175, d: '0.9s' },
        { x: 765, y: 175, d: '1.8s' },
        { x: 940, y: 315, d: '2.7s' },
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="6.5" fill="#7DD3FC" className="sector-seq-pulse" style={{ animationDelay: p.d }} />
      ))}
    </g>
  </svg>
);

const SupportAssistantOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="290" cy="272" r="95" fill="none" stroke="#7DD3FC" strokeWidth="2.2" strokeDasharray="20 12" className="sector-spin-slow" opacity="0.75" />
      <circle cx="912" cy="340" r="102" fill="none" stroke="#FFE082" strokeWidth="2.2" strokeDasharray="24 14" className="sector-spin-reverse" opacity="0.72" />
      <ellipse cx="600" cy="705" rx="230" ry="38" fill="none" stroke="#38BDF8" strokeWidth="2" className="sector-glow-pulse" opacity="0.65" />
      {[
        { x: 525, y: 610, d: '0s' },
        { x: 600, y: 585, d: '1.1s' },
        { x: 675, y: 615, d: '2.2s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="4.2" fill="#BAE6FD" className="sector-spark-rise" style={{ animationDelay: m.d }} />
      ))}
    </g>
  </svg>
);

/* 1. Presentation: Academic Integrity (traveling citation signals along glass desk circuits + nib spark) */
const PresIntegrityOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="782" cy="692" r="46" fill="#FFE082" className="sector-glow-pulse" opacity="0.32" />
      <circle cx="782" cy="692" r="78" fill="none" stroke="#FFE082" strokeWidth="1.8" strokeDasharray="16 12" className="sector-spin-slow" opacity="0.6" />
      {/* Citation verification particles flowing along circuit pathways */}
      <circle r="6" fill="#7DD3FC">
        <animateMotion dur="4.6s" repeatCount="indefinite" path="M90,715 L360,680 L550,790 L860,650 L1120,560" />
      </circle>
      <circle r="5.5" fill="#FFE082">
        <animateMotion dur="5.2s" begin="1.4s" repeatCount="indefinite" path="M160,515 L320,445 L720,380 L1050,350" />
      </circle>
      {[
        { x: 245, y: 580, d: '0s' },
        { x: 650, y: 745, d: '1.1s' },
        { x: 1055, y: 615, d: '2.2s' },
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="8" fill="#38BDF8" className="sector-seq-pulse" style={{ animationDelay: p.d }} />
      ))}
    </g>
  </svg>
);

/* 2. Presentation: Privacy & Data Shield (golden padlock pulse + protective shield sweep blocking leakage) */
const PresPrivacyOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="presPrivSweep" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#E0F7FA" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g style={{ mixBlendMode: 'screen' }}>
      <circle cx="485" cy="485" r="92" fill="none" stroke="#FFE082" strokeWidth="2.4" strokeDasharray="24 14" className="sector-spin-reverse" opacity="0.7" />
      <circle cx="485" cy="485" r="56" fill="#FFE082" className="sector-glow-pulse" opacity="0.25" />
      <rect x="350" y="180" width="90" height="420" transform="rotate(14 520 390)" fill="url(#presPrivSweep)" className="sector-sheen-diag" opacity="0.55" />
      {[
        { x: 760, y: 265, d: '0s' },
        { x: 855, y: 310, d: '0.9s' },
        { x: 960, y: 245, d: '1.8s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="5" fill="#7DD3FC" className="sector-spark-rise" style={{ animationDelay: m.d }} />
      ))}
    </g>
  </svg>
);

/* 3. Presentation: Deepfake & Media Literacy (optical camera iris spin + portrait scan beam + audio sparks) */
const PresDeepfakeOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="presDfLaser" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g style={{ mixBlendMode: 'screen' }}>
      {/* Camera Lens Optical Ring */}
      <circle cx="206" cy="524" r="108" fill="none" stroke="#FFE082" strokeWidth="2.4" strokeDasharray="28 16 10 16" className="sector-spin-slow" opacity="0.75" />
      <circle cx="206" cy="524" r="72" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="16 12" className="sector-spin-reverse" opacity="0.75" />
      {/* Biometric Portrait Scanner Sweep */}
      <rect x="615" y="255" width="76" height="410" fill="url(#presDfLaser)" className="sector-scan-x" opacity="0.55" />
      {/* Audio Spectrum Peaks */}
      {[
        { x: 380, y: 175, d: '0s' },
        { x: 605, y: 145, d: '0.8s' },
        { x: 845, y: 165, d: '1.6s' },
        { x: 1020, y: 185, d: '2.3s' },
      ].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="6.5" fill="#38BDF8" className="sector-seq-pulse" style={{ animationDelay: p.d }} />
      ))}
    </g>
  </svg>
);

/* 4. Infographic: Privacy & Data Safety (vertical token flow descending from golden key to vault shield) */
const InfoPrivacyOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      {/* Top Golden Key Halo */}
      <circle cx="600" cy="145" r="95" fill="none" stroke="#FFE082" strokeWidth="2.2" strokeDasharray="22 14" className="sector-spin-slow" opacity="0.72" />
      {/* Middle Toggle Shield Aura */}
      <circle cx="600" cy="560" r="108" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="18 12" className="sector-spin-reverse" opacity="0.65" />
      {/* Descending Privacy Safeguard Flow */}
      <circle r="6" fill="#FFE082">
        <animateMotion dur="4.2s" repeatCount="indefinite" path="M600,145 C520,260 680,380 600,560 L600,760" />
      </circle>
      <circle r="5" fill="#7DD3FC">
        <animateMotion dur="4.2s" begin="2.1s" repeatCount="indefinite" path="M600,145 C680,260 520,380 600,560 L600,760" />
      </circle>
    </g>
  </svg>
);

/* 5. Infographic: Detecting Deepfakes (magnifying lens sweep over face mesh + audio check pulses) */
const InfoDeepfakeOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      {/* Crystal Magnifier Reticle */}
      <circle cx="615" cy="340" r="118" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="30 16" className="sector-spin-slow" opacity="0.8" />
      <circle cx="615" cy="340" r="82" fill="none" stroke="#FFE082" strokeWidth="1.8" strokeDasharray="14 10" className="sector-spin-reverse" opacity="0.7" />
      {/* Audio Waveform Pulse Markers */}
      {[
        { x: 685, y: 540, d: '0s' },
        { x: 765, y: 490, d: '0.7s' },
        { x: 915, y: 455, d: '1.4s' },
        { x: 1035, y: 430, d: '2.1s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="7.5" fill="#FFE082" className="sector-seq-pulse" style={{ animationDelay: m.d }} />
      ))}
      <circle r="5.5" fill="#7DD3FC">
        <animateMotion dur="3.8s" repeatCount="indefinite" path="M580,715 L770,615 L960,515 L1120,430" />
      </circle>
    </g>
  </svg>
);

/* 6. Infographic: Fact-Checking AI Outputs (golden citation bridge particles + verification lens glint) */
const InfoFactCheckOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <g style={{ mixBlendMode: 'screen' }}>
      {/* Magnifier Lens Telemetry Ring */}
      <circle cx="520" cy="340" r="126" fill="none" stroke="#FFE082" strokeWidth="2.2" strokeDasharray="24 14" className="sector-spin-slow" opacity="0.72" />
      {/* Particles crossing the golden verification bridge between Book A and Book B */}
      <circle r="7" fill="#FFE082">
        <animateMotion dur="3.6s" repeatCount="indefinite" path="M290,565 Q530,360 805,405" />
      </circle>
      <circle r="6" fill="#4ADE80">
        <animateMotion dur="4.2s" begin="1.5s" repeatCount="indefinite" path="M805,405 Q530,360 290,565" />
      </circle>
      {/* Green Verification Check Sparks */}
      {[
        { x: 350, y: 310, d: '0s' },
        { x: 730, y: 205, d: '1.0s' },
        { x: 965, y: 355, d: '2.0s' },
        { x: 1010, y: 550, d: '2.6s' },
      ].map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r="6" fill="#4ADE80" className="sector-spark-rise" style={{ animationDelay: m.d }} />
      ))}
    </g>
  </svg>
);

export const SiteAnimatedImage: React.FC<SiteAnimatedImageProps> = ({
  theme,
  alt,
  className = 'w-full h-full object-cover',
  caption,
  tagLabel,
}) => {
  const [imgError, setImgError] = useState(false);
  const src = SITE_VISUAL_ASSETS[theme];

  return (
    <div className="relative w-full h-full overflow-hidden group bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA]">
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${className} animate-sector-kenburns transition-transform duration-700 group-hover:scale-105`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white/90 text-center">
          <Sparkles className="w-10 h-10 text-[#FFE082] mb-2 animate-icon-pulse" />
          <span className="font-display font-bold text-sm">{alt}</span>
        </div>
      )}

      {(theme === 'smart-scale' || theme === 'auth') && <SmartScaleOverlay />}
      {theme === 'journey' && <JourneyOverlay />}
      {theme === 'library' && <LibraryOverlay />}
      {(theme === 'docs' || theme === 'contact') && <DocsOverlay />}
      {(theme === 'quiz' || theme === 'about') && <QuizOverlay />}
      {(theme === 'support' || theme === 'chatbot' || theme === 'search') && (
        <SupportAssistantOverlay />
      )}
      {theme === 'pres-integrity' && <PresIntegrityOverlay />}
      {theme === 'pres-privacy' && <PresPrivacyOverlay />}
      {theme === 'pres-deepfake' && <PresDeepfakeOverlay />}
      {theme === 'info-privacy' && <InfoPrivacyOverlay />}
      {theme === 'info-deepfake' && <InfoDeepfakeOverlay />}
      {theme === 'info-factcheck' && <InfoFactCheckOverlay />}

      {caption && (
        <div className="absolute inset-x-0 bottom-0 z-10 px-3.5 py-2 bg-[#041432]/82 border-t border-white/15 backdrop-blur-xs flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold text-[#E3F2FD]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Sparkles className="w-3.5 h-3.5 text-[#D9A441] shrink-0 animate-icon-pulse" />
            <span className="truncate">{caption}</span>
          </span>
          {tagLabel && <span className="text-[#FFE082] shrink-0">{tagLabel}</span>}
        </div>
      )}
    </div>
  );
};
