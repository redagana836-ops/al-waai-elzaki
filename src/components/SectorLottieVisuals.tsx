import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { Lang, SectorId } from '../types';

interface SectorLottieVisualProps {
  sectorId: SectorId;
  variant: 0 | 1 | 2;
  lang: Lang;
}

const VISUAL_CAPTIONS: Record<SectorId, { ar: string; en: string }[]> = {
  education: [
    { ar: 'المساعد الذكي والكتب التفاعلية في التعلم الواعي', en: 'AI Study Mentor & Interactive Knowledge Books' },
    { ar: 'الصف الذكي والتفكير النقدي المتكامل', en: 'Smart Classroom & Active Critical Thinking' },
    { ar: 'درع النزاهة الأكاديمية والتحقق المرجعي', en: 'Academic Integrity & Source Verification Shield' },
  ],
  research: [
    { ar: 'المختبر العلمي وحلزون المعرفة المتجدد', en: 'Scientific Lab & Continuous Discovery Helix' },
    { ar: 'رسوم البيانات الحية وفحص معرفات DOI', en: 'Live Research Analytics & DOI Verification' },
    { ar: 'شبكة التحكيم العلمي وتبادل المعرفة', en: 'Peer-Review & Verified Knowledge Network' },
  ],
  media: [
    { ar: 'استوديو البث الإعلامي والكاميرا التفاعلية', en: 'Broadcast Studio & Active Camera Telemetry' },
    { ar: 'تفاعل المنصات الرقمية وشريط الأخبار المتحرك', en: 'Social Media Flow & Live News Verification' },
    { ar: 'موجات الصوت الصحفي وختم الأصالة C2PA', en: 'Audio Spectrum & C2PA Provenance Seal' },
  ],
  deepfake: [
    { ar: 'المسح البيومتري الذكي لاكتشاف التزييف البصري', en: 'AI Biometric Scan for Visual Deepfake Detection' },
    { ar: 'تحليل البصمة الصوتية ومقارنة الترددات', en: 'Voice Cloning Frequency & Waveform Analyzer' },
    { ar: 'العدسة الفاحصة لإطارات الفيديو والبيكسلات', en: 'Pixel & Frame Integrity Inspection Lens' },
  ],
  cybersecurity: [
    { ar: 'درع الدفاع السيبراني وجدار الحماية النشط', en: 'Active Cyber Defense Shield & Firewall Grid' },
    { ar: 'مؤشرات الأمان الصاعدة ومراقبة التهديدات', en: 'Rising Security Telemetry & Threat Monitor' },
    { ar: 'التحقق متعدد العوامل ومفاتيح التشفير', en: 'Multi-Factor Keys & Encrypted Access Core' },
  ],
  privacy: [
    { ar: 'ميزان الخصوصية والأخلاقيات في بيئة العمل', en: 'Workplace Privacy & Ethical Balance Scale' },
    { ar: 'إخفاء البيانات الشخصية قبل المعالجة الذكية', en: 'Personal Data Anonymization Pipeline' },
    { ar: 'الحوكمة المؤسسية والإشراف البشري المسؤول', en: 'Institutional Governance & Human Oversight' },
  ],
};

const EducationScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Background pulsing grid */}
        <motion.circle
          cx="180"
          cy="120"
          r="76"
          stroke="#38BDF8"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="8 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '180px', originY: '120px' }}
        />
        {/* AI Robot Mentor */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="138" y="106" width="84" height="72" rx="20" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="162" y="128" width="36" height="24" rx="6" fill="#0D47A1" />
          <motion.circle
            cx="180"
            cy="140"
            r="6"
            fill="#D9A441"
            animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ originX: '180px', originY: '140px' }}
          />
          {/* Robot Head */}
          <motion.g
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '180px', originY: '100px' }}
          >
            <line x1="180" y1="32" x2="180" y2="50" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
            <circle cx="180" cy="28" r="6" fill="#D9A441" />
            <rect x="142" y="48" width="76" height="52" rx="18" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
            <rect x="152" y="60" width="56" height="26" rx="10" fill="#041533" />
            <motion.rect
              x="162"
              y="68"
              width="12"
              height="10"
              rx="4"
              fill="#38BDF8"
              animate={{ scaleY: [1, 0.2, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.1, 0.2] }}
            />
            <motion.rect
              x="186"
              y="68"
              width="12"
              height="10"
              rx="4"
              fill="#38BDF8"
              animate={{ scaleY: [1, 0.2, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.1, 0.2] }}
            />
          </motion.g>
        </motion.g>

        {/* Floating Open Book */}
        <motion.g
          animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '410px', originY: '125px' }}
        >
          <path d="M332 95 C365 82 392 86 410 100 V172 C392 160 365 156 332 166 Z" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
          <path d="M488 95 C455 82 428 86 410 100 V172 C428 160 455 156 488 166 Z" fill="#E3F2FD" stroke="#0288D1" strokeWidth="3" />
          <motion.path
            d="M410 100 C435 76 462 76 480 86 V154 C460 144 434 146 410 164 Z"
            fill="#FFFFFF"
            fillOpacity="0.88"
            stroke="#38BDF8"
            strokeWidth="2"
            animate={{ skewY: [0, -6, 0], scaleX: [1, 0.85, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '410px', originY: '132px' }}
          />
          <line x1="410" y1="98" x2="410" y2="174" stroke="#D9A441" strokeWidth="3.5" strokeLinecap="round" />
        </motion.g>

        {/* Orbiting Knowledge Idea Sparks */}
        {[
          { cx: 300, cy: 62, delay: 0, fill: '#D9A441' },
          { cx: 525, cy: 64, delay: 0.9, fill: '#38BDF8' },
          { cx: 410, cy: 42, delay: 1.7, fill: '#FFFFFF' },
        ].map((s, idx) => (
          <motion.circle
            key={idx}
            cx={s.cx}
            cy={s.cy}
            r="7"
            fill={s.fill}
            animate={{ y: [0, -14, 0], opacity: [0.45, 1, 0.45], scale: [0.85, 1.2, 0.85] }}
            transition={{ duration: 2.8, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Smart Digital Board */}
        <rect x="140" y="36" width="360" height="168" rx="18" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="3" />
        <rect x="156" y="52" width="328" height="136" rx="12" fill="#061F4D" />
        {/* Animated Drawing Line & Equations */}
        <motion.path
          d="M188 148 Q245 78 308 128 T444 88"
          stroke="#38BDF8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="340"
          animate={{ strokeDashoffset: [340, 0, 0, 340] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="316"
          cy="118"
          r="28"
          stroke="#D9A441"
          strokeWidth="3"
          strokeDasharray="10 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '316px', originY: '118px' }}
        />
        {/* Floating Graduation Cap */}
        <motion.g
          animate={{ y: [0, -9, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '545px', originY: '90px' }}
        >
          <polygon points="545,62 595,84 545,106 495,84" fill="#D9A441" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M518 96 V120 C532 130 558 130 572 120 V96" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
        </motion.g>
        {/* Pulsing Student Idea Nodes */}
        {[200, 320, 440].map((cx, i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy="168"
            r="9"
            fill="#FFFFFF"
            stroke="#0288D1"
            strokeWidth="3"
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 2.2, delay: i * 0.55, repeat: Infinity }}
            style={{ originX: `${cx}px`, originY: '168px' }}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Verification Shield */}
      <motion.g
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '220px', originY: '120px' }}
      >
        <path d="M220 34 L290 62 V118 C290 162 260 192 220 208 C180 192 150 162 150 118 V62 Z" fill="#0288D1" stroke="#FFFFFF" strokeWidth="3" />
        <motion.path
          d="M192 120 L212 140 L252 96"
          stroke="#D9A441"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="110"
          animate={{ strokeDashoffset: [110, 0, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
      {/* Checklist Bars */}
      {[72, 114, 156].map((y, idx) => (
        <motion.g
          key={y}
          animate={{ x: [0, 8, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.8, delay: idx * 0.45, repeat: Infinity }}
        >
          <rect x="335" y={y} width="175" height="24" rx="12" fill="#FFFFFF" fillOpacity="0.92" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="354" cy={y + 12} r="6" fill="#22A06B" />
          <rect x="370" y={y + 8} width="120" height="8" rx="4" fill="#0D47A1" fillOpacity="0.7" />
        </motion.g>
      ))}
    </svg>
  );
};

const ResearchScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Rotating DNA Helix Bars */}
        {Array.from({ length: 9 }).map((_, idx) => {
          const x = 120 + idx * 28;
          return (
            <motion.g key={idx}>
              <motion.line
                x1={x}
                y1="62"
                x2={x}
                y2="178"
                stroke="#7DD3FC"
                strokeWidth="2.5"
                animate={{ scaleY: [0.35, 1, 0.35] }}
                transition={{ duration: 2.4, delay: idx * 0.22, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: `${x}px`, originY: '120px' }}
              />
              <motion.circle
                cx={x}
                cy="68"
                r="6.5"
                fill="#0288D1"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                animate={{ cy: [68, 172, 68] }}
                transition={{ duration: 2.8, delay: idx * 0.22, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx={x}
                cy="172"
                r="6.5"
                fill="#D9A441"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                animate={{ cy: [172, 68, 172] }}
                transition={{ duration: 2.8, delay: idx * 0.22, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.g>
          );
        })}

        {/* Bubbling Research Flask */}
        <motion.g
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M465 56 H495 V92 L530 164 C534 174 526 184 514 184 H446 C434 184 426 174 430 164 L465 92 Z" fill="#0D47A1" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M446 140 H514 L524 166 C526 172 522 178 514 178 H446 C438 178 434 172 436 166 Z" fill="#38BDF8" fillOpacity="0.85" />
          {[0, 1, 2].map((b) => (
            <motion.circle
              key={b}
              cx={468 + b * 12}
              cy="155"
              r="5"
              fill="#FFE082"
              animate={{ y: [0, -68], opacity: [0, 1, 0], scale: [0.6, 1.2, 0.5] }}
              transition={{ duration: 2.4, delay: b * 0.7, repeat: Infinity }}
            />
          ))}
        </motion.g>
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Moving Data Charts */}
        <rect x="115" y="34" width="410" height="172" rx="18" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
        {[
          { x: 155, baseH: 70, color: '#38BDF8', d: 0 },
          { x: 205, baseH: 105, color: '#0091EA', d: 0.3 },
          { x: 255, baseH: 85, color: '#D9A441', d: 0.6 },
          { x: 305, baseH: 122, color: '#7DD3FC', d: 0.9 },
        ].map((bar, idx) => (
          <motion.rect
            key={idx}
            x={bar.x}
            y={180 - bar.baseH}
            width="30"
            height={bar.baseH}
            rx="8"
            fill={bar.color}
            animate={{ scaleY: [0.55, 1.08, 0.75, 1] }}
            transition={{ duration: 3, delay: bar.d, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: `${bar.x + 15}px`, originY: '180px' }}
          />
        ))}
        {/* Scanning DOI Verification Lens */}
        <motion.g
          animate={{ x: [0, 26, -14, 0], y: [0, -14, 10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="430" cy="110" r="34" fill="#38BDF8" fillOpacity="0.22" stroke="#D9A441" strokeWidth="4" />
          <line x1="454" y1="134" x2="484" y2="164" stroke="#D9A441" strokeWidth="7" strokeLinecap="round" />
          <path d="M416 110 L426 120 L446 98" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Peer-Review Constellation */}
      <motion.circle
        cx="320"
        cy="120"
        r="76"
        stroke="#7DD3FC"
        strokeWidth="2"
        strokeDasharray="10 8"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '320px', originY: '120px' }}
      />
      {[
        { x: 185, y: 74 },
        { x: 455, y: 74 },
        { x: 185, y: 166 },
        { x: 455, y: 166 },
      ].map((n, i) => (
        <g key={i}>
          <line x1="320" y1="120" x2={n.x} y2={n.y} stroke="#0288D1" strokeWidth="3" strokeDasharray="6 4" />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="16"
            fill="#FFFFFF"
            stroke="#0288D1"
            strokeWidth="3"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2.6, delay: i * 0.4, repeat: Infinity }}
            style={{ originX: `${n.x}px`, originY: `${n.y}px` }}
          />
        </g>
      ))}
      <motion.circle
        cx="320"
        cy="120"
        r="34"
        fill="#0D47A1"
        stroke="#D9A441"
        strokeWidth="4"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ originX: '320px', originY: '120px' }}
      />
      <path d="M306 120 L316 130 L336 108" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const MediaScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Studio Broadcast Waves */}
        {[46, 74, 102].map((r, i) => (
          <motion.circle
            key={r}
            cx="420"
            cy="112"
            r={r}
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeDasharray="16 12"
            animate={{ scale: [0.88, 1.12, 0.88], opacity: [0.85, 0.25, 0.85] }}
            transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
            style={{ originX: '420px', originY: '112px' }}
          />
        ))}
        {/* Panning Studio Camera */}
        <motion.g
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '240px', originY: '150px' }}
        >
          <rect x="150" y="82" width="134" height="74" rx="16" fill="#0D47A1" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="284,98 332,76 332,162 284,140" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2.5" />
          <motion.circle
            cx="188"
            cy="64"
            r="16"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '188px', originY: '64px' }}
          />
          <motion.circle
            cx="236"
            cy="64"
            r="16"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ rotate: 360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '236px', originY: '64px' }}
          />
          {/* Live Tally Light */}
          <motion.circle
            cx="262"
            cy="98"
            r="7"
            fill="#D9A441"
            animate={{ opacity: [1, 0.2, 1], scale: [1, 1.35, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ originX: '262px', originY: '98px' }}
          />
        </motion.g>
        <line x1="220" y1="156" x2="185" y2="206" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <line x1="220" y1="156" x2="255" y2="206" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Flying Social Media Icons */}
        {[
          { x: 145, y: 74, c: '#0288D1', d: 0 },
          { x: 265, y: 58, c: '#D9A441', d: 0.6 },
          { x: 390, y: 66, c: '#0D47A1', d: 1.2 },
          { x: 500, y: 78, c: '#0091EA', d: 1.8 },
        ].map((card, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -16, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 3.4, delay: card.d, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: `${card.x + 26}px`, originY: `${card.y + 26}px` }}
          >
            <rect x={card.x} y={card.y} width="52" height="52" rx="16" fill={card.c} stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points={`${card.x + 21},${card.y + 16} ${card.x + 37},${card.y + 26} ${card.x + 21},${card.y + 36}`} fill="#FFFFFF" />
          </motion.g>
        ))}

        {/* Moving News Ticker Bar */}
        <rect x="90" y="156" width="460" height="44" rx="14" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
        <motion.g
          animate={{ x: [35, -35, 35] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="130" y="172" width="110" height="12" rx="6" fill="#D9A441" />
          <rect x="260" y="172" width="150" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="428" y="172" width="76" height="12" rx="6" fill="#7DD3FC" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Microphone & Equalizer Bars */}
      <rect x="170" y="54" width="44" height="78" rx="22" fill="#0D47A1" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M150 108 C150 138 170 152 192 152 C214 152 234 138 234 108" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
      <line x1="192" y1="152" x2="192" y2="188" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <line x1="164" y1="188" x2="220" y2="188" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 10 }).map((_, idx) => {
        const x = 276 + idx * 24;
        return (
          <motion.rect
            key={idx}
            x={x}
            y="84"
            width="12"
            height="72"
            rx="6"
            fill={idx % 3 === 0 ? '#D9A441' : '#0288D1'}
            animate={{ scaleY: [0.3, 1.15, 0.45, 0.95] }}
            transition={{ duration: 1.6, delay: idx * 0.14, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: `${x + 6}px`, originY: '120px' }}
          />
        );
      })}
    </svg>
  );
};

const DeepfakeScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Biometric Face & Body Scan Frame */}
        <path d="M210 62 H182 V90 M430 62 H458 V90 M210 186 H182 V158 M430 186 H458 V158" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
        <circle cx="320" cy="108" r="36" stroke="#7DD3FC" strokeWidth="3" fill="#0D47A1" fillOpacity="0.6" />
        <path d="M262 184 C272 152 294 142 320 142 C346 142 368 152 378 184" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
        {/* Moving Scan Laser */}
        <motion.line
          x1="196"
          y1="66"
          x2="444"
          y2="66"
          stroke="#38BDF8"
          strokeWidth="4"
          animate={{ y1: [66, 180, 66], y2: [66, 180, 66] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Beating Verification Pulse */}
        <motion.path
          d="M90 124 H140 L156 96 L172 154 L188 124 H220"
          stroke="#D9A441"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <motion.path
          d="M420 124 H456 L472 96 L488 154 L504 124 H550"
          stroke="#38BDF8"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, delay: 0.4, repeat: Infinity }}
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Dual Audio Waveform Comparator */}
        {Array.from({ length: 14 }).map((_, idx) => {
          const x = 135 + idx * 28;
          return (
            <motion.rect
              key={idx}
              x={x}
              y="72"
              width="14"
              height="96"
              rx="7"
              fill={idx > 8 ? '#D9A441' : '#0288D1'}
              animate={{ scaleY: [0.25, 1.1, 0.35] }}
              transition={{ duration: 1.7, delay: idx * 0.11, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: `${x + 7}px`, originY: '120px' }}
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Pixel Grid & Inspecting Magnifier */}
      {[180, 232, 284, 336, 388].map((x) =>
        [62, 114].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="42" height="42" rx="8" fill="#0D47A1" fillOpacity="0.45" stroke="#7DD3FC" strokeWidth="1.5" />
        ))
      )}
      <motion.g
        animate={{ x: [0, 75, -55, 0], y: [0, 18, -14, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="305" cy="116" r="38" fill="#38BDF8" fillOpacity="0.24" stroke="#D9A441" strokeWidth="5" />
        <line x1="333" y1="144" x2="368" y2="178" stroke="#D9A441" strokeWidth="8" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

const CybersecurityScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Rotating Radar & Shield */}
        <motion.circle
          cx="320"
          cy="120"
          r="84"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeDasharray="12 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '320px', originY: '120px' }}
        />
        <motion.path
          d="M320 46 L388 74 V124 C388 164 358 190 320 204 C282 190 252 164 252 124 V74 Z"
          fill="#0D47A1"
          stroke="#FFFFFF"
          strokeWidth="3"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
          style={{ originX: '320px', originY: '125px' }}
        />
        <rect x="298" y="114" width="44" height="36" rx="8" fill="#D9A441" />
        <path d="M306 114 V102 C306 94 312 88 320 88 C328 88 334 94 334 102 V114" stroke="#FFFFFF" strokeWidth="4" />
        {/* Flowing Firewall Packets */}
        <motion.circle
          cx="110"
          cy="120"
          r="8"
          fill="#38BDF8"
          animate={{ cx: [110, 238, 110], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        />
        <motion.circle
          cx="530"
          cy="120"
          r="8"
          fill="#D9A441"
          animate={{ cx: [530, 402, 530], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.6, delay: 0.8, repeat: Infinity }}
        />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Rising Threat & Defense Telemetry */}
        <rect x="130" y="38" width="380" height="164" rx="18" fill="#061F4D" stroke="#7DD3FC" strokeWidth="2.5" />
        <motion.path
          d="M165 164 L225 132 L280 144 L345 92 L405 110 L475 66"
          stroke="#D9A441"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="420"
          animate={{ strokeDashoffset: [420, 0, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {[165, 225, 280, 345, 405, 475].map((cx, i) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy={[164, 132, 144, 92, 110, 66][i]}
            r="6.5"
            fill="#FFFFFF"
            stroke="#0288D1"
            strokeWidth="3"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
            style={{ originX: `${cx}px`, originY: `${[164, 132, 144, 92, 110, 66][i]}px` }}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Multi-Factor Key Orbit */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        style={{ originX: '320px', originY: '120px' }}
      >
        <circle cx="320" cy="120" r="72" stroke="#7DD3FC" strokeWidth="2.5" strokeDasharray="8 6" />
        <circle cx="320" cy="48" r="12" fill="#D9A441" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="320" cy="192" r="12" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
      </motion.g>
      <motion.circle
        cx="320"
        cy="120"
        r="34"
        fill="#0D47A1"
        stroke="#FFFFFF"
        strokeWidth="3"
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ originX: '320px', originY: '120px' }}
      />
      <circle cx="320" cy="114" r="7" fill="#D9A441" />
      <path d="M316 121 H324 L326 136 H314 Z" fill="#D9A441" />
    </svg>
  );
};

const PrivacyScene: React.FC<{ variant: 0 | 1 | 2 }> = ({ variant }) => {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Balancing Golden Privacy & Ethics Scale */}
        <line x1="320" y1="54" x2="320" y2="188" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <rect x="272" y="186" width="96" height="14" rx="7" fill="#D9A441" />
        <motion.g
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '320px', originY: '72px' }}
        >
          <line x1="205" y1="72" x2="435" y2="72" stroke="#D9A441" strokeWidth="5" strokeLinecap="round" />
          {/* Left Pan */}
          <line x1="215" y1="72" x2="195" y2="132" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="215" y1="72" x2="235" y2="132" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d="M182 132 H248 C244 150 186 150 182 132 Z" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
          {/* Right Pan */}
          <line x1="425" y1="72" x2="405" y2="132" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="425" y1="72" x2="445" y2="132" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d="M392 132 H458 C454 150 396 150 392 132 Z" fill="#D9A441" stroke="#FFFFFF" strokeWidth="2" />
        </motion.g>
        <circle cx="320" cy="72" r="9" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
        {/* Anonymization Filter Pipeline */}
        <rect x="130" y="72" width="120" height="96" rx="14" fill="#FFFFFF" stroke="#0288D1" strokeWidth="3" />
        <rect x="148" y="92" width="84" height="12" rx="6" fill="#0D47A1" />
        <rect x="148" y="114" width="64" height="12" rx="6" fill="#D9A441" />
        <rect x="148" y="136" width="74" height="12" rx="6" fill="#0288D1" />

        <motion.path
          d="M262 120 H374"
          stroke="#38BDF8"
          strokeWidth="5"
          strokeDasharray="10 8"
          animate={{ strokeDashoffset: [36, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />

        <motion.g
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.6, repeat: Infinity }}
          style={{ originX: '445px', originY: '120px' }}
        >
          <path d="M445 54 L506 78 V124 C506 160 478 184 445 196 C412 184 384 160 384 124 V78 Z" fill="#0D47A1" stroke="#D9A441" strokeWidth="3.5" />
          <path d="M424 122 L438 136 L468 104" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 240" className="w-full h-44 sm:h-52" fill="none">
      {/* Governance Gavel & Oversight Seal */}
      <motion.g
        animate={{ rotate: [-14, 4, -14] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '340px', originY: '148px' }}
      >
        <rect x="235" y="64" width="88" height="36" rx="10" transform="rotate(-24 279 82)" fill="#D9A441" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="288" y1="92" x2="366" y2="162" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      </motion.g>
      <rect x="205" y="168" width="130" height="22" rx="10" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
      <motion.circle
        cx="450"
        cy="112"
        r="38"
        fill="#0288D1"
        stroke="#FFFFFF"
        strokeWidth="3"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ originX: '450px', originY: '112px' }}
      />
      <path d="M434 112 L444 122 L468 98" stroke="#D9A441" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const SectorLottieVisual: React.FC<SectorLottieVisualProps> = ({
  sectorId,
  variant,
  lang,
}) => {
  const caption = VISUAL_CAPTIONS[sectorId][variant][lang];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.018 }}
      className="relative my-5 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0D47A1] via-[#0288D1] to-[#0091EA] dark:from-[#071A3D] dark:via-[#0B2D64] dark:to-[#026AA7] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-xl transition-shadow hover:shadow-2xl"
    >
      {/* Subtle Top Specular Edge & Sweeping Ambient Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="relative p-3 sm:p-4">
        {sectorId === 'education' && <EducationScene variant={variant} />}
        {sectorId === 'research' && <ResearchScene variant={variant} />}
        {sectorId === 'media' && <MediaScene variant={variant} />}
        {sectorId === 'deepfake' && <DeepfakeScene variant={variant} />}
        {sectorId === 'cybersecurity' && <CybersecurityScene variant={variant} />}
        {sectorId === 'privacy' && <PrivacyScene variant={variant} />}

        <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-center gap-2 text-xs sm:text-sm font-display font-bold text-[#E3F2FD]">
          <Sparkles className="w-3.5 h-3.5 text-[#FFE082] animate-icon-pulse shrink-0" />
          <span>{caption}</span>
        </div>
      </div>
    </motion.div>
  );
};
