import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { Lang } from '../types';

export type ShowcaseSceneKind =
  | 'smart-scale-rules'
  | 'journey-roadmap'
  | 'library-presentation'
  | 'library-infographic'
  | 'library-video'
  | 'vid-mit-101'
  | 'vid-3b1b-nn'
  | 'vid-mit-deep'
  | 'vid-mit-6034'
  | 'vid-detect-fakes'
  | 'doc-unesco'
  | 'doc-unesco-genai'
  | 'doc-un'
  | 'doc-eu'
  | 'doc-eu-code'
  | 'quiz-ethics'
  | 'support-diagnostics'
  | 'about-pillars'
  | 'search-radar'
  | 'contact-bridge'
  | 'home-walkthrough';

interface SectionVisualShowcaseProps {
  kind: ShowcaseSceneKind;
  lang: Lang;
  caption?: string;
  compact?: boolean;
}

const DEFAULT_CAPTIONS: Record<ShowcaseSceneKind, { ar: string; en: string }> = {
  'smart-scale-rules': {
    ar: 'بصمة القرار المسؤول: مراجعة وتدقيق قبل النشر',
    en: 'Responsible Decision Blueprint: Verify Before Publishing',
  },
  'journey-roadmap': {
    ar: 'تدفق المعرفة العصبية عبر محطات الرحلة التعليمية التسع',
    en: 'Neural Knowledge Flow Across the 9 Interactive Modules',
  },
  'library-presentation': {
    ar: 'منصة العروض التوعوية التفاعلية',
    en: 'Interactive Awareness Presentation Stage',
  },
  'library-infographic': {
    ar: 'تصميم البيانات والمفاهيم البصرية',
    en: 'Visual Infographic Architecture',
  },
  'library-video': {
    ar: 'بوابة المحاضرات والمصادر المرئية الموثقة',
    en: 'Verified Video Lecture Portal',
  },
  'vid-mit-101': {
    ar: 'الذكاء البشري مقابل الأنظمة المتخصصة — MIT AI 101',
    en: 'Human Intelligence vs Narrow AI Systems — MIT 101',
  },
  'vid-3b1b-nn': {
    ar: 'طبقات الشبكة العصبية وآلية الانتباه — 3Blue1Brown',
    en: 'Layered Neural Weights & Attention Arcs — 3Blue1Brown',
  },
  'vid-mit-deep': {
    ar: 'التعلم العميق ومنحنى التحسين التدرجي — MIT 6.S191',
    en: 'Deep Representation & Gradient Descent — MIT 6.S191',
  },
  'vid-mit-6034': {
    ar: 'شجرة البحث والاستدلال الرمزي والحديث — MIT 6.034',
    en: 'Symbolic Search Trees & Reasoning Evolution — MIT 6.034',
  },
  'vid-detect-fakes': {
    ar: 'فحص الفروق البصرية بين الوجوه الحقيقية والمولدة — Detect Fakes',
    en: 'Real vs Synthetic Biometric Inspection Lab — Detect Fakes',
  },
  'doc-unesco': {
    ar: 'ميثاق اليونسكو 2021: كرامة الإنسان والمساءلة البشرية',
    en: 'UNESCO 2021 Ethics Charter: Human Dignity & Oversight',
  },
  'doc-unesco-genai': {
    ar: 'إرشادات اليونسكو 2023: التعليم وخصوصية المتعلمين',
    en: 'UNESCO 2023 GenAI Guide: Education & Learner Privacy',
  },
  'doc-un': {
    ar: 'قرار الأمم المتحدة 2024: سد الفجوة الرقمية والتنمية المستدامة',
    en: 'UN Resolution A/RES/78/265: Bridging Global Digital Divides',
  },
  'doc-eu': {
    ar: 'قانون الذكاء الاصطناعي الأوروبي 2024: هرم مستويات المخاطر الأربعة',
    en: 'EU AI Act 2024: 4-Tier Risk Classification Pyramid',
  },
  'doc-eu-code': {
    ar: 'مدونة الشفافية وتوسيم المحتوى المولّد',
    en: 'Transparency & Synthetic Provenance Code',
  },
  'quiz-ethics': {
    ar: 'مختبر اختبار المواقف واتخاذ القرار الأخلاقي',
    en: 'Scenario Judgment & Ethical Assessment Lab',
  },
  'support-diagnostics': {
    ar: 'مركز الفحص التقني والاستجابة السريعة',
    en: 'Technical Diagnostics & Rapid Support Radar',
  },
  'about-pillars': {
    ar: 'ركائز المشروع: العلم، النزاهة الأكاديمية، والوعي العملي',
    en: 'Project Pillars: Literacy, Integrity, and Practical Safeguards',
  },
  'search-radar': {
    ar: 'محرك الفهرسة الدلالية في جميع القطاعات والمصادر',
    en: 'Cross-Sector Knowledge Indexing Radar',
  },
  'contact-bridge': {
    ar: 'قناة التواصل الأكاديمي والمقترحات التطويرية',
    en: 'Academic Collaboration & Direct Feedback Bridge',
  },
  'home-walkthrough': {
    ar: 'دليل استكشاف أقسام المنصة المتكاملة',
    en: 'Unified Platform Experience Blueprint',
  },
};

const SceneSvg: React.FC<{ kind: ShowcaseSceneKind; compact?: boolean }> = ({ kind, compact }) => {
  const heightCls = compact ? 'w-full h-36 sm:h-40' : 'w-full h-44 sm:h-52';

  switch (kind) {
    /* ── VIDEO 1: MIT AI 101 — Human Holistic Mind vs. Precision Narrow AI Gears + Play Hub ── */
    case 'vid-mit-101':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          {/* Connecting Data Stream from Human Mind to Precision AI */}
          <motion.path
            d="M115 90 Q210 38 305 90"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            animate={{ strokeDashoffset: [36, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M115 90 Q210 142 305 90"
            stroke="#FFE082"
            strokeWidth="2.5"
            strokeDasharray="10 8"
            animate={{ strokeDashoffset: [0, 36] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
          />

          {/* Left Node: Radiating Human Intelligence Mind */}
          <motion.circle
            cx="96"
            cy="90"
            r="38"
            stroke="#FFE082"
            strokeWidth="2"
            strokeDasharray="8 6"
            animate={{ scale: [0.95, 1.07, 0.95] }}
            transition={{ duration: 3.2, repeat: Infinity }}
            style={{ originX: '96px', originY: '90px' }}
          />
          <circle cx="96" cy="90" r="28" fill="#0D47A1" stroke="#FFE082" strokeWidth="2.5" />
          <path
            d="M84 92 C82 78, 96 72, 102 78 C110 76, 114 90, 106 98 C102 104, 86 104, 84 92 Z"
            fill="#FFE082"
            fillOpacity="0.9"
          />

          {/* Right Node: Interlocking Narrow AI Precision Gears */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '324px', originY: '76px' }}
          >
            <circle cx="324" cy="76" r="24" stroke="#38BDF8" strokeWidth="6" strokeDasharray="7 5" />
            <circle cx="324" cy="76" r="14" fill="#0288D1" stroke="#E0F7FA" strokeWidth="2" />
          </motion.g>
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '352px', originY: '112px' }}
          >
            <circle cx="352" cy="112" r="16" stroke="#FFE082" strokeWidth="4.5" strokeDasharray="5 4" />
            <circle cx="352" cy="112" r="8" fill="#0D47A1" stroke="#FFE082" strokeWidth="1.5" />
          </motion.g>

          {/* Center MIT Lecture Play Hub */}
          <motion.circle
            cx="210"
            cy="90"
            r="30"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="3"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '210px', originY: '90px' }}
          />
          <polygon points="202,77 227,90 202,103" fill="#FFFFFF" />
        </svg>
      );

    /* ── VIDEO 2: 3Blue1Brown — Multi-Layer Neural Network + Curved Transformer Attention Arcs ── */
    case 'vid-3b1b-nn':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          {/* Transformer Attention Arcs Above Nodes */}
          <motion.path
            d="M84 44 Q190 8 296 44"
            stroke="#D9A441"
            strokeWidth="2.4"
            strokeDasharray="12 8"
            animate={{ strokeDashoffset: [40, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M155 44 Q245 14 336 44"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="10 8"
            animate={{ strokeDashoffset: [0, 36] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />

          {/* Weighted Synapses Connecting 3 Layers */}
          {[56, 94, 132].map((y1) =>
            [48, 86, 124, 152].slice(0, 3).map((y2, j) => (
              <motion.line
                key={`s1-${y1}-${y2}`}
                x1="92"
                y1={y1}
                x2="210"
                y2={y2 + 6}
                stroke={j % 2 === 0 ? '#38BDF8' : '#7DD3FC'}
                strokeWidth="1.6"
                animate={{ opacity: [0.25, 0.85, 0.25] }}
                transition={{ duration: 2.2, delay: (y1 + y2) * 0.004, repeat: Infinity }}
              />
            ))
          )}
          {[54, 92, 130].map((y2) =>
            [68, 114].map((y3) => (
              <motion.line
                key={`s2-${y2}-${y3}`}
                x1="210"
                y1={y2}
                x2="328"
                y2={y3}
                stroke="#FFE082"
                strokeWidth="1.8"
                animate={{ opacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 2.4, delay: y2 * 0.006, repeat: Infinity }}
              />
            ))
          )}

          {/* Layer 1 Input Nodes */}
          {[56, 94, 132].map((cy, i) => (
            <motion.circle
              key={`l1-${cy}`}
              cx="92"
              cy={cy}
              r="11"
              fill="#0288D1"
              stroke="#BAE6FD"
              strokeWidth="2.5"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity }}
              style={{ originX: '92px', originY: `${cy}px` }}
            />
          ))}

          {/* Layer 2 Hidden Neurons */}
          {[54, 92, 130].map((cy, i) => (
            <motion.circle
              key={`l2-${cy}`}
              cx="210"
              cy={cy}
              r="13"
              fill="#0D47A1"
              stroke="#FFE082"
              strokeWidth="2.5"
              animate={{ scale: [1, 1.16, 1] }}
              transition={{ duration: 2.4, delay: 0.4 + i * 0.3, repeat: Infinity }}
              style={{ originX: '210px', originY: `${cy}px` }}
            />
          ))}

          {/* Layer 3 Output Vector */}
          {[68, 114].map((cy, i) => (
            <motion.circle
              key={`l3-${cy}`}
              cx="328"
              cy={cy}
              r="14"
              fill="#D9A441"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              animate={{ scale: [1, 1.14, 1] }}
              transition={{ duration: 2.4, delay: 0.8 + i * 0.35, repeat: Infinity }}
              style={{ originX: '328px', originY: `${cy}px` }}
            />
          ))}

          {/* Compact Play Corner Accent */}
          <circle cx="378" cy="146" r="16" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="374,139 386,146 374,153" fill="#FFFFFF" />
        </svg>
      );

    /* ── VIDEO 3: MIT 6.S191 — Deep Learning Tensor Stack + Live Gradient Descent Curve ── */
    case 'vid-mit-deep':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          {/* Left: Stacked Deep Tensor Layers */}
          {[
            { y: 124, w: 120, c: '#0288D1', d: 0 },
            { y: 98, w: 102, c: '#0091EA', d: 0.3 },
            { y: 72, w: 84, c: '#38BDF8', d: 0.6 },
            { y: 46, w: 66, c: '#D9A441', d: 0.9 },
          ].map((layer, idx) => (
            <motion.rect
              key={idx}
              x={116 - layer.w / 2}
              y={layer.y}
              width={layer.w}
              height="18"
              rx="6"
              fill={layer.c}
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.8"
              animate={{ y: [layer.y, layer.y - 4, layer.y] }}
              transition={{ duration: 2.8, delay: layer.d, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          {/* Right: Coordinate Axes + Gradient Descent Optimization Curve */}
          <line x1="226" y1="34" x2="226" y2="144" stroke="#7DD3FC" strokeWidth="2" />
          <line x1="226" y1="144" x2="386" y2="144" stroke="#7DD3FC" strokeWidth="2" />
          <path
            d="M238 44 Q276 136 318 126 T380 56"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Descending Optimizer Ball */}
          <circle r="7.5" fill="#FFE082" stroke="#FFFFFF" strokeWidth="2">
            <animateMotion
              dur="4.2s"
              repeatCount="indefinite"
              path="M238,44 Q276,136 318,126 Q334,122 318,126 Q296,131 312,127"
            />
          </circle>
          {/* Minimum Loss Highlight Star */}
          <motion.circle
            cx="312"
            cy="128"
            r="15"
            stroke="#22A06B"
            strokeWidth="2"
            strokeDasharray="6 4"
            animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.4, 0.95, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ originX: '312px', originY: '128px' }}
          />
        </svg>
      );

    /* ── VIDEO 4: MIT 6.034 — Classical AI Symbolic Search Tree & Path Traversal ── */
    case 'vid-mit-6034':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          {/* Branch Edges */}
          <line x1="210" y1="36" x2="120" y2="88" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="210" y1="36" x2="300" y2="88" stroke="#D9A441" strokeWidth="3" />
          <line x1="120" y1="88" x2="72" y2="142" stroke="#7DD3FC" strokeWidth="2" />
          <line x1="120" y1="88" x2="168" y2="142" stroke="#7DD3FC" strokeWidth="2" />
          <line x1="300" y1="88" x2="252" y2="142" stroke="#D9A441" strokeWidth="3" />
          <line x1="300" y1="88" x2="348" y2="142" stroke="#7DD3FC" strokeWidth="2" />

          {/* Traveling Heuristic Search Explorer Token */}
          <circle r="7" fill="#FFE082">
            <animateMotion dur="4.5s" repeatCount="indefinite" path="M210,36 L120,88 L168,142 L120,88 L210,36 L300,88 L252,142" />
          </circle>

          {/* Root Node */}
          <rect x="192" y="20" width="36" height="32" rx="8" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="210" cy="36" r="5" fill="#FFE082" />

          {/* Depth-1 Nodes */}
          <circle cx="120" cy="88" r="15" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="300" cy="88" r="15" fill="#0D47A1" stroke="#FFE082" strokeWidth="2.5" />

          {/* Leaf Nodes (Goal Node Highlighted in Emerald) */}
          {[72, 168, 348].map((lx) => (
            <circle key={lx} cx={lx} cy="142" r="12" fill="#061F4D" stroke="#7DD3FC" strokeWidth="2" />
          ))}
          <motion.circle
            cx="252"
            cy="142"
            r="15"
            fill="#22A06B"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ originX: '252px', originY: '142px' }}
          />
          <path d="M246 142 L250 146 L259 137" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ── VIDEO 5: Detect Fakes Lab — Split Real Portrait vs Synthetic Mesh + Laser Comparison ── */
    case 'vid-detect-fakes':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          {/* Left Panel: Verified Authentic Portrait */}
          <rect x="44" y="24" width="144" height="132" rx="14" fill="#061F4D" stroke="#22A06B" strokeWidth="2.5" />
          <circle cx="116" cy="70" r="22" fill="#E0F7FA" fillOpacity="0.9" />
          <path d="M80 134 C84 106, 148 106, 152 134" fill="#38BDF8" fillOpacity="0.8" />
          <circle cx="164" cy="46" r="13" fill="#22A06B" />
          <path d="M158 46 L162 50 L171 41" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Right Panel: Synthetic Wireframe Mesh Portrait */}
          <rect x="232" y="24" width="144" height="132" rx="14" fill="#061F4D" stroke="#D9A441" strokeWidth="2.5" />
          <circle cx="304" cy="70" r="22" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Polygonal Facial Wireframe Triangulation */}
          <polygon points="304,48 286,74 322,74" stroke="#7DD3FC" strokeWidth="1.4" />
          <polygon points="286,74 304,92 322,74" stroke="#FFE082" strokeWidth="1.4" />
          <path d="M268 134 C272 106, 336 106, 340 134" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          {/* Sweeping Anomaly Scan Line */}
          <motion.line
            x1="244"
            y1="36"
            x2="364"
            y2="36"
            stroke="#D9A441"
            strokeWidth="3"
            animate={{ y: [0, 108, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Center Versus Inspection Reticle */}
          <motion.circle
            cx="210"
            cy="90"
            r="16"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ originX: '210px', originY: '90px' }}
          />
          <line x1="210" y1="22" x2="210" y2="70" stroke="#7DD3FC" strokeWidth="1.8" strokeDasharray="4 4" />
          <line x1="210" y1="110" x2="210" y2="158" stroke="#7DD3FC" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="210" cy="90" r="5" fill="#FFE082" />
        </svg>
      );

    /* ── DOC 1: UNESCO 2021 Ethics — Classical Colonnade Temple + Balanced Human Rights Scale ── */
    case 'doc-unesco':
      return (
        <svg viewBox="0 0 420 170" className={heightCls} fill="none">
          {/* Classical Architectural Pediment Roof */}
          <polygon points="210,22 92,56 328,56" fill="#0D47A1" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="92" y="132" width="236" height="12" rx="4" fill="#0288D1" stroke="#BAE6FD" strokeWidth="1.5" />
          {/* 4 Temple Pillars */}
          {[116, 152, 268, 304].map((px) => (
            <rect key={px} x={px - 6} y="58" width="12" height="72" rx="2" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="1.8" />
          ))}
          {/* Central Animated Ethics Balance Scale */}
          <line x1="210" y1="62" x2="210" y2="128" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" />
          <motion.g
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '210px', originY: '74px' }}
          >
            <line x1="162" y1="74" x2="258" y2="74" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
            <path d="M150 102 Q162 114 174 102 Z" fill="#38BDF8" />
            <line x1="162" y1="74" x2="154" y2="102" stroke="#BAE6FD" strokeWidth="1.4" />
            <line x1="162" y1="74" x2="170" y2="102" stroke="#BAE6FD" strokeWidth="1.4" />
            <path d="M246 102 Q258 114 270 102 Z" fill="#D9A441" />
            <line x1="258" y1="74" x2="250" y2="102" stroke="#FFE082" strokeWidth="1.4" />
            <line x1="258" y1="74" x2="266" y2="102" stroke="#FFE082" strokeWidth="1.4" />
          </motion.g>
          <circle cx="210" cy="74" r="5.5" fill="#FFFFFF" />
        </svg>
      );

    /* ── DOC 2: UNESCO 2023 GenAI in Education & Research — Graduation Cap + Open Textbook + Privacy Ring ── */
    case 'doc-unesco-genai':
      return (
        <svg viewBox="0 0 420 170" className={heightCls} fill="none">
          {/* Protective Learner-Privacy Orbital Shield Ring */}
          <motion.circle
            cx="210"
            cy="88"
            r="64"
            stroke="#22A06B"
            strokeWidth="2.2"
            strokeDasharray="16 10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '210px', originY: '88px' }}
          />
          {/* Open Textbook */}
          <path d="M126 112 Q168 96 210 112 Q252 96 294 112 L294 136 Q252 122 210 136 Q168 122 126 136 Z" fill="#FFFFFF" fillOpacity="0.95" stroke="#38BDF8" strokeWidth="2.5" />
          <line x1="210" y1="112" x2="210" y2="136" stroke="#0288D1" strokeWidth="2.5" />
          {/* Academic Graduation Mortarboard Cap */}
          <motion.g
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="210,32 270,56 210,80 150,56" fill="#0D47A1" stroke="#FFE082" strokeWidth="2.5" />
            <path d="M174 68 V86 Q210 100 246 86 V68" fill="#0288D1" stroke="#FFE082" strokeWidth="2" />
            <line x1="262" y1="60" x2="262" y2="90" stroke="#D9A441" strokeWidth="3" />
            <circle cx="262" cy="92" r="4.5" fill="#FFE082" />
          </motion.g>
          {/* Rising Knowledge Sparks */}
          <motion.circle cx="136" cy="56" r="5" fill="#7DD3FC" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.2, repeat: Infinity }} />
          <motion.circle cx="292" cy="54" r="5" fill="#FFE082" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.2, delay: 0.9, repeat: Infinity }} />
        </svg>
      );

    /* ── DOC 3: UN Resolution A/RES/78/265 — UN Globe + Olive Wreaths + Digital Divide Bridge ── */
    case 'doc-un':
      return (
        <svg viewBox="0 0 420 170" className={heightCls} fill="none">
          {/* Symmetrical Olive Wreath Arcs */}
          <path d="M148 134 C116 112, 114 60, 146 38" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="8 6" />
          <path d="M272 134 C304 112, 306 60, 274 38" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="8 6" />

          {/* UN Globe */}
          <circle cx="210" cy="84" r="46" fill="#0D47A1" stroke="#FFFFFF" strokeWidth="2.5" />
          <ellipse cx="210" cy="84" rx="22" ry="46" stroke="#7DD3FC" strokeWidth="1.6" />
          <line x1="164" y1="84" x2="256" y2="84" stroke="#7DD3FC" strokeWidth="1.6" />
          <path d="M174 62 Q210 70 246 62" stroke="#7DD3FC" strokeWidth="1.4" />
          <path d="M174 106 Q210 98 246 106" stroke="#7DD3FC" strokeWidth="1.4" />

          {/* Digital Divide Connecting Arc Bridge Across Globe */}
          <motion.path
            d="M72 104 Q210 18 348 104"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeDasharray="14 8"
            animate={{ strokeDashoffset: [44, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
          <circle r="6" fill="#FFE082">
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M72,104 Q210,18 348,104" />
          </circle>
          <circle cx="72" cy="104" r="10" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="348" cy="104" r="10" fill="#22A06B" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    /* ── DOC 4: EU AI Act 2024 — 4-Tier Risk Classification Pyramid + 12 Golden Stars Ring ── */
    case 'doc-eu':
      return (
        <svg viewBox="0 0 420 170" className={heightCls} fill="none">
          {/* Circle of European Gold Stars Around Left Summit */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '104px', originY: '85px' }}
          >
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 12;
              const sx = 104 + Math.cos(angle) * 40;
              const sy = 85 + Math.sin(angle) * 40;
              return <circle key={i} cx={sx} cy={sy} r="3.2" fill="#FFE082" />;
            })}
          </motion.g>
          <circle cx="104" cy="85" r="24" fill="#0D47A1" stroke="#38BDF8" strokeWidth="2" />
          <path d="M96 85 L102 91 L114 79" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* 4-Tier EU AI Act Risk Classification Pyramid */}
          {/* Tier 1: Unacceptable Risk (Top Red Apex) */}
          <motion.polygon
            points="272,22 248,50 296,50"
            fill="#D64545"
            stroke="#FFFFFF"
            strokeWidth="2"
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Tier 2: High Risk (Amber Gold) */}
          <polygon points="244,54 300,54 316,78 228,78" fill="#D9A441" stroke="#FFFFFF" strokeWidth="2" />
          {/* Tier 3: Transparency / Limited Risk (Electric Blue) */}
          <polygon points="224,82 320,82 336,108 208,108" fill="#0288D1" stroke="#FFFFFF" strokeWidth="2" />
          {/* Tier 4: Minimal Risk (Emerald Base) */}
          <polygon points="204,112 340,112 356,140 188,140" fill="#22A06B" stroke="#FFFFFF" strokeWidth="2" />

          {/* Sweeping Classification Laser Beam */}
          <motion.line
            x1="184"
            y1="26"
            x2="360"
            y2="26"
            stroke="#FFE082"
            strokeWidth="2.5"
            animate={{ y: [0, 112, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'doc-eu-code':
      return (
        <svg viewBox="0 0 420 170" className={heightCls} fill="none">
          <rect x="130" y="34" width="160" height="102" rx="14" fill="#0D47A1" stroke="#22A06B" strokeWidth="2.5" />
          <motion.circle
            cx="210"
            cy="85"
            r="34"
            stroke="#FFE082"
            strokeWidth="2.5"
            strokeDasharray="12 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '210px', originY: '85px' }}
          />
          <path d="M196 85 L206 95 L226 75" stroke="#4ADE80" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'library-presentation':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          <rect x="65" y="24" width="290" height="128" rx="16" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
          <rect x="82" y="40" width="256" height="96" rx="10" fill="#061F4D" />
          <motion.rect
            x="104"
            y="58"
            width="95"
            height="12"
            rx="6"
            fill="#FFE082"
            animate={{ width: [75, 115, 75] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="104" y="80" width="135" height="8" rx="4" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="104" y="96" width="110" height="8" rx="4" fill="#BAE6FD" fillOpacity="0.5" />
          {[
            { x: 262, h: 36, c: '#38BDF8', d: 0 },
            { x: 280, h: 52, c: '#D9A441', d: 0.4 },
            { x: 298, h: 42, c: '#22A06B', d: 0.8 },
          ].map((b, i) => (
            <motion.rect
              key={i}
              x={b.x}
              y={116 - b.h}
              width="12"
              height={b.h}
              rx="4"
              fill={b.c}
              animate={{ scaleY: [0.7, 1.05, 0.7] }}
              transition={{ duration: 2.6, delay: b.d, repeat: Infinity }}
              style={{ originY: '116px' }}
            />
          ))}
        </svg>
      );

    case 'library-infographic':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          <motion.path
            d="M48 125 Q130 35 210 92 T372 58"
            stroke="#38BDF8"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="16 10"
            animate={{ strokeDashoffset: [52, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          {[
            { cx: 70, cy: 112, c: '#0D47A1', d: 0 },
            { cx: 165, cy: 62, c: '#0288D1', d: 0.6 },
            { cx: 265, cy: 108, c: '#D9A441', d: 1.2 },
            { cx: 356, cy: 64, c: '#22A06B', d: 1.8 },
          ].map((n, i) => (
            <motion.g
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, delay: n.d, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx={n.cx} cy={n.cy} r="22" fill={n.c} stroke="#FFFFFF" strokeWidth="3" />
              <circle cx={n.cx} cy={n.cy} r="8" fill="#FFFFFF" fillOpacity="0.9" />
            </motion.g>
          ))}
        </svg>
      );

    case 'library-video':
      return (
        <svg viewBox="0 0 420 180" className={heightCls} fill="none">
          <circle cx="210" cy="90" r="64" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="12 8" />
          <motion.circle
            cx="210"
            cy="90"
            r="52"
            stroke="#FFE082"
            strokeWidth="2.5"
            strokeDasharray="24 14"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '210px', originY: '90px' }}
          />
          <motion.circle
            cx="210"
            cy="90"
            r="36"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="3"
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '210px', originY: '90px' }}
          />
          <polygon points="199,74 231,90 199,106" fill="#FFFFFF" />
        </svg>
      );

    case 'smart-scale-rules':
      return (
        <svg viewBox="0 0 640 200" className={heightCls} fill="none">
          <motion.path
            d="M80 100 L560 100"
            stroke="#D9A441"
            strokeWidth="4"
            strokeDasharray="16 10"
            animate={{ strokeDashoffset: [52, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          />
          {[100, 210, 320, 430, 540].map((cx, i) => (
            <motion.g
              key={cx}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx={cx} cy="100" r="28" fill="#0D47A1" stroke="#D9A441" strokeWidth="3" />
              <motion.circle
                cx={cx}
                cy="100"
                r="36"
                stroke="#38BDF8"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.2, 0.7, 0.2] }}
                transition={{ duration: 2.5, delay: i * 0.4, repeat: Infinity }}
                style={{ originX: `${cx}px`, originY: '100px' }}
              />
              <path
                d={`M${cx - 9} 100 L${cx - 2} 107 L${cx + 11} 93`}
                stroke="#FFE082"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          ))}
        </svg>
      );

    case 'journey-roadmap':
      return (
        <svg viewBox="0 0 640 200" className={heightCls} fill="none">
          <motion.path
            d="M65 138 C160 40, 260 160, 355 72 S510 138, 575 64"
            stroke="#38BDF8"
            strokeWidth="4"
            strokeDasharray="18 10"
            animate={{ strokeDashoffset: [56, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <circle r="7" fill="#FFE082">
            <animateMotion dur="5s" repeatCount="indefinite" path="M65 138 C160 40, 260 160, 355 72 S510 138, 575 64" />
          </circle>
          {[
            { cx: 70, cy: 132 },
            { cx: 195, cy: 86 },
            { cx: 320, cy: 96 },
            { cx: 455, cy: 94 },
            { cx: 572, cy: 66 },
          ].map((pt, i) => (
            <motion.circle
              key={i}
              cx={pt.cx}
              cy={pt.cy}
              r="14"
              fill={i === 4 ? '#D9A441' : '#0288D1'}
              stroke="#FFFFFF"
              strokeWidth="3"
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity }}
              style={{ originX: `${pt.cx}px`, originY: `${pt.cy}px` }}
            />
          ))}
        </svg>
      );

    case 'quiz-ethics':
      return (
        <svg viewBox="0 0 640 200" className={heightCls} fill="none">
          <motion.circle
            cx="320"
            cy="100"
            r="68"
            stroke="#D9A441"
            strokeWidth="3"
            strokeDasharray="14 10"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '320px', originY: '100px' }}
          />
          <circle cx="320" cy="100" r="52" fill="#0D47A1" stroke="#7DD3FC" strokeWidth="2.5" />
          <motion.polygon
            points="320,56 334,100 320,144 306,100"
            fill="#D9A441"
            animate={{ rotate: [-22, 24, -12, 22] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '320px', originY: '100px' }}
          />
          <circle cx="320" cy="100" r="8" fill="#FFFFFF" />
          <motion.rect
            x="88"
            y="62"
            width="124"
            height="76"
            rx="16"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#22A06B"
            strokeWidth="2.5"
            animate={{ y: [62, 54, 62] }}
            transition={{ duration: 3.4, repeat: Infinity }}
          />
          <path d="M132 100 L144 112 L168 86" stroke="#22A06B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <motion.rect
            x="428"
            y="62"
            width="124"
            height="76"
            rx="16"
            fill="#FFFFFF"
            fillOpacity="0.92"
            stroke="#0288D1"
            strokeWidth="2.5"
            animate={{ y: [62, 70, 62] }}
            transition={{ duration: 3.4, delay: 0.6, repeat: Infinity }}
          />
          <circle cx="490" cy="100" r="18" fill="#0288D1" fillOpacity="0.2" stroke="#0288D1" strokeWidth="2.5" />
        </svg>
      );

    case 'support-diagnostics':
      return (
        <svg viewBox="0 0 640 200" className={heightCls} fill="none">
          {[40, 68, 96].map((r, i) => (
            <motion.circle
              key={r}
              cx="320"
              cy="100"
              r={r}
              stroke="#38BDF8"
              strokeWidth="2"
              animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.25, 0.75, 0.25] }}
              transition={{ duration: 2.8, delay: i * 0.55, repeat: Infinity }}
              style={{ originX: '320px', originY: '100px' }}
            />
          ))}
          <circle cx="320" cy="100" r="28" fill="#D9A441" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M308 100 H332 M320 88 V112" stroke="#061F4D" strokeWidth="4" strokeLinecap="round" />
          <motion.rect
            x="92"
            y="65"
            width="110"
            height="70"
            rx="14"
            fill="#0D47A1"
            stroke="#7DD3FC"
            strokeWidth="2"
            animate={{ x: [92, 102, 92] }}
            transition={{ duration: 3.6, repeat: Infinity }}
          />
          <rect x="114" y="88" width="66" height="8" rx="4" fill="#38BDF8" />
          <rect x="114" y="106" width="46" height="8" rx="4" fill="#FFE082" />
          <motion.rect
            x="438"
            y="65"
            width="110"
            height="70"
            rx="14"
            fill="#0D47A1"
            stroke="#7DD3FC"
            strokeWidth="2"
            animate={{ x: [438, 428, 438] }}
            transition={{ duration: 3.6, repeat: Infinity }}
          />
          <circle cx="493" cy="100" r="18" fill="#22A06B" />
          <path d="M485 100 L491 106 L502 94" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'about-pillars':
    case 'home-walkthrough':
    case 'search-radar':
    case 'contact-bridge':
    default:
      return (
        <svg viewBox="0 0 640 200" className={heightCls} fill="none">
          <motion.circle
            cx="320"
            cy="100"
            r="68"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="22 14"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '320px', originY: '100px' }}
          />
          <motion.polygon
            points="320,38 386,144 254,144"
            fill="#0D47A1"
            fillOpacity="0.7"
            stroke="#D9A441"
            strokeWidth="3"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3.2, repeat: Infinity }}
            style={{ originX: '320px', originY: '106px' }}
          />
          <circle cx="320" cy="106" r="18" fill="#38BDF8" />
          <circle cx="320" cy="106" r="8" fill="#FFE082" />
          <motion.circle
            cx="165"
            cy="100"
            r="16"
            fill="#0288D1"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.circle
            cx="475"
            cy="100"
            r="16"
            fill="#D9A441"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <line x1="181" y1="100" x2="275" y2="100" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="6 6" />
          <line x1="365" y1="100" x2="459" y2="100" stroke="#FFE082" strokeWidth="2" strokeDasharray="6 6" />
        </svg>
      );
  }
};

export const SectionVisualShowcase: React.FC<SectionVisualShowcaseProps> = ({
  kind,
  lang,
  caption,
  compact = false,
}) => {
  const resolvedCaption = caption ?? DEFAULT_CAPTIONS[kind][lang];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden ${
        compact ? 'rounded-xl' : 'rounded-2xl shadow-lg hover:shadow-2xl'
      } border-2 border-[#B3E5FC] dark:border-[#1E3A63] bg-gradient-to-br from-[#061F4D] via-[#0D47A1] to-[#0288D1] transition-all duration-500`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="animate-pro-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className={compact ? 'p-3 transition-transform duration-500 group-hover:scale-[1.03]' : 'p-4 sm:p-5 transition-transform duration-500 group-hover:scale-[1.02]'}>
        <SceneSvg kind={kind} compact={compact} />
      </div>

      <div className="px-4 py-2 bg-[#041432]/75 border-t border-white/15 backdrop-blur-xs flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold text-[#E3F2FD]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#D9A441] shrink-0 animate-icon-pulse" />
          <span className="truncate">{resolvedCaption}</span>
        </span>
        <span className="text-[#FFE082] shrink-0">
          {lang === 'ar' ? 'مشهد تفاعلي' : 'Motion Visual'}
        </span>
      </div>
    </motion.div>
  );
};
