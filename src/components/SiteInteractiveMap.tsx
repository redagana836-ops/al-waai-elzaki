import React, { useId, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Layers,
  MessagesSquare,
  Phone,
  Route,
  Scale,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { SkipSectionButton } from './SkipSectionButton';

interface SiteInteractiveMapProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

interface TreeBranchNode {
  id: string;
  label: { ar: string; en: string };
  route: PageRoute;
  icon: React.ElementType;
  /** Position in 1000x600 canvas (%) */
  xPct: number;
  yPct: number;
  /** Curved organic branch SVG path from center circle / main bough to node */
  branchPath: string;
  /** Stroke width of branch */
  strokeWidth: number;
  /** Leaf buds along the branch */
  leaves: { x: number; y: number; angle: number }[];
}

const CX = 500;
const CY = 300;

const TREE_BRANCHES: TreeBranchNode[] = [
  {
    id: 'sectors',
    label: { ar: 'القطاعات', en: 'Sectors' },
    route: { page: 'sectors' },
    icon: Layers,
    xPct: 50,
    yPct: 12,
    branchPath: 'M 500 190 C 490 148, 510 112, 500 72',
    strokeWidth: 6.5,
    leaves: [
      { x: 472, y: 144, angle: -42 },
      { x: 528, y: 138, angle: 42 },
    ],
  },
  {
    id: 'reports',
    label: { ar: 'الوثائق', en: 'Global Docs' },
    route: { page: 'reports' },
    icon: FileText,
    xPct: 79,
    yPct: 24,
    branchPath: 'M 652 298 C 686 248, 725 186, 790 144',
    strokeWidth: 5,
    leaves: [
      { x: 696, y: 218, angle: -38 },
      { x: 734, y: 194, angle: 12 },
    ],
  },
  {
    id: 'smart-scale',
    label: { ar: 'الميزان الذكي', en: 'Smart Scale' },
    route: { page: 'smart-scale' },
    icon: Scale,
    xPct: 84,
    yPct: 50,
    branchPath: 'M 665 300 C 718 290, 775 310, 840 300',
    strokeWidth: 5.5,
    leaves: [
      { x: 718, y: 282, angle: -24 },
      { x: 745, y: 318, angle: 26 },
    ],
  },
  {
    id: 'library',
    label: { ar: 'المكتبة', en: 'Library' },
    route: { page: 'library' },
    icon: BookOpen,
    xPct: 79,
    yPct: 76,
    branchPath: 'M 652 302 C 686 352, 725 414, 790 456',
    strokeWidth: 5,
    leaves: [
      { x: 696, y: 382, angle: 38 },
      { x: 734, y: 406, angle: -12 },
    ],
  },
  {
    id: 'quiz',
    label: { ar: 'اختبر وعيك', en: 'Test Your Awareness' },
    route: { page: 'quiz' },
    icon: ClipboardCheck,
    xPct: 50,
    yPct: 88,
    branchPath: 'M 500 410 C 510 452, 490 488, 500 528',
    strokeWidth: 6.5,
    leaves: [
      { x: 472, y: 456, angle: -138 },
      { x: 528, y: 462, angle: 138 },
    ],
  },
  {
    id: 'journey',
    label: { ar: 'رحلة الذكاء الاصطناعي', en: 'AI Journey' },
    route: { page: 'journey', lessonIndex: 0 },
    icon: Route,
    xPct: 21,
    yPct: 76,
    branchPath: 'M 348 302 C 314 352, 275 414, 210 456',
    strokeWidth: 5,
    leaves: [
      { x: 304, y: 382, angle: -38 },
      { x: 266, y: 406, angle: 12 },
    ],
  },
  {
    id: 'chatbot',
    label: { ar: 'الشات بوت', en: 'Chatbot' },
    route: { page: 'chatbot' },
    icon: MessagesSquare,
    xPct: 16,
    yPct: 50,
    branchPath: 'M 335 300 C 282 290, 225 310, 160 300',
    strokeWidth: 5.5,
    leaves: [
      { x: 282, y: 282, angle: 24 },
      { x: 255, y: 318, angle: -26 },
    ],
  },
  {
    id: 'contact',
    label: { ar: 'تواصل معنا', en: 'Contact Us' },
    route: { page: 'contact' },
    icon: Phone,
    xPct: 21,
    yPct: 24,
    branchPath: 'M 348 298 C 314 248, 275 186, 210 144',
    strokeWidth: 5,
    leaves: [
      { x: 304, y: 218, angle: 38 },
      { x: 266, y: 194, angle: -12 },
    ],
  },
];

export const SiteInteractiveMap: React.FC<SiteInteractiveMapProps> = ({ lang, onNavigate }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const uid = useId().replace(/:/g, '');
  const orbGradId = `treeOrbGrad-${uid}`;

  const isRightBoughActive =
    activeId === 'reports' || activeId === 'smart-scale' || activeId === 'library';
  const isLeftBoughActive =
    activeId === 'contact' || activeId === 'chatbot' || activeId === 'journey';

  return (
    <motion.section
      data-a11y-section={lang === 'ar' ? 'الخريطة التفاعلية للمنصة' : 'Interactive Platform Map'}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F4FAFF] via-[#FFFFFF] to-[#E3F2FD] dark:from-[#08152B] dark:via-[#0D1E38] dark:to-[#0A182E] border-2 border-[#B3E5FC] dark:border-[#1E3A63] shadow-xl p-4 sm:p-7 transition-colors">
        <SkipSectionButton
          lang={lang}
          sectionName={lang === 'ar' ? 'الخريطة التفاعلية' : 'Interactive Map'}
        />
        {/* Specular Top Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-[#0288D1]/50 to-transparent"
        />

        {/* DESKTOP & TABLET BRANCHING TREE FROM CENTER CIRCLE */}
        <div
          dir="ltr"
          className="hidden md:block relative w-full max-w-5xl mx-auto aspect-[1000/600] overflow-hidden rounded-2xl"
        >
          <svg
            viewBox="0 0 1000 600"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <radialGradient id={orbGradId} cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#0091EA" />
                <stop offset="55%" stopColor="#0288D1" />
                <stop offset="100%" stopColor="#0D47A1" />
              </radialGradient>
            </defs>

            {/* Subtle Corner Constellation Lines */}
            <g className="stroke-[#0288D1]/12 dark:stroke-[#38BDF8]/15" strokeWidth="1.2">
              <line x1="30" y1="65" x2="135" y2="28" />
              <line x1="135" y1="28" x2="210" y2="90" />
              <line x1="860" y1="36" x2="965" y2="82" />
              <line x1="965" y1="82" x2="910" y2="165" />
              <line x1="40" y1="510" x2="140" y2="565" />
              <line x1="870" y1="555" x2="965" y2="485" />
            </g>

            {/* Decorative Small Twigs Off Top & Bottom Main Branches */}
            <g
              fill="none"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="stroke-[#0288D1]/65 dark:stroke-[#38BDF8]/60"
            >
              <path d="M 500 156 Q 465 138 442 126" />
              <path d="M 500 152 Q 535 134 558 122" />
              <path d="M 500 444 Q 465 462 442 474" />
              <path d="M 500 448 Q 535 466 558 478" />
            </g>

            {/* Right & Left Primary Tree Boughs Emerging from Center Circle Ring */}
            <path
              d="M 606 300 C 632 296, 646 304, 666 300"
              fill="none"
              strokeWidth={isRightBoughActive ? 10 : 8.5}
              strokeLinecap="round"
              className={
                isRightBoughActive
                  ? 'stroke-[#0D47A1] dark:stroke-[#7DD3FC] transition-all duration-200'
                  : 'stroke-[#0288D1] dark:stroke-[#38BDF8] transition-all duration-200'
              }
            />
            <path
              d="M 394 300 C 368 296, 354 304, 334 300"
              fill="none"
              strokeWidth={isLeftBoughActive ? 10 : 8.5}
              strokeLinecap="round"
              className={
                isLeftBoughActive
                  ? 'stroke-[#0D47A1] dark:stroke-[#7DD3FC] transition-all duration-200'
                  : 'stroke-[#0288D1] dark:stroke-[#38BDF8] transition-all duration-200'
              }
            />

            {/* 8 Curved Organic Tree Branches, Energy Pulses & Leaf Buds */}
            {TREE_BRANCHES.map((branch, bIdx) => {
              const isActive = activeId === branch.id;
              return (
                <g key={`branch-${branch.id}`}>
                  <path
                    d={branch.branchPath}
                    fill="none"
                    strokeWidth={isActive ? branch.strokeWidth + 2 : branch.strokeWidth}
                    strokeLinecap="round"
                    className={
                      isActive
                        ? 'stroke-[#0D47A1] dark:stroke-[#7DD3FC] transition-all duration-200'
                        : 'stroke-[#0288D1] dark:stroke-[#38BDF8] transition-all duration-200'
                    }
                  />
                  {/* Traveling Golden/Sky Data Energy Pulse */}
                  <motion.path
                    d={branch.branchPath}
                    fill="none"
                    stroke={isActive ? '#D9A441' : '#7DD3FC'}
                    strokeWidth={isActive ? 3.5 : 2.5}
                    strokeLinecap="round"
                    strokeDasharray="16 140"
                    animate={{ strokeDashoffset: [156, 0] }}
                    transition={{
                      duration: 3.4,
                      delay: bIdx * 0.28,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    opacity={isActive ? 0.95 : 0.65}
                  />
                  {branch.leaves.map((leaf, idx) => (
                    <path
                      key={idx}
                      d="M 0 -9 C 5 -5, 5 5, 0 9 C -5 5, -5 -5, 0 -9 Z"
                      transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.angle}) scale(${
                        isActive ? 1.25 : 1
                      })`}
                      className={
                        isActive
                          ? 'fill-[#D9A441] dark:fill-[#FFE082] transition-all duration-200'
                          : 'fill-[#0288D1]/70 dark:fill-[#38BDF8]/70 transition-all duration-200'
                      }
                    />
                  ))}
                </g>
              );
            })}

            {/* Outer Animated Neural Orbital Dashed Ring */}
            <motion.circle
              cx={CX}
              cy={CY}
              r="124"
              fill="none"
              stroke="#D9A441"
              strokeWidth="1.6"
              strokeDasharray="10 10"
              strokeOpacity="0.65"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ originX: `${CX}px`, originY: `${CY}px` }}
            />

            {/* Concentric Ring Wrapping the Central Blue Circle */}
            <circle
              cx={CX}
              cy={CY}
              r="112"
              fill="none"
              strokeWidth="4.5"
              className="stroke-[#0288D1] dark:stroke-[#38BDF8]"
            />

            {/* Soft Halo Gap Inside Ring Around Center Circle */}
            <circle
              cx={CX}
              cy={CY}
              r="100"
              className="fill-[#F4FAFF] dark:fill-[#08152B]"
            />

            {/* Central Blue Sphere */}
            <motion.circle
              cx={CX}
              cy={CY}
              r="92"
              fill={`url(#${orbGradId})`}
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: `${CX}px`, originY: `${CY}px` }}
            />
          </svg>

          {/* Center Circle Clickable Label: الوعي الذكي */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            onMouseEnter={() => setActiveId(null)}
            aria-label={lang === 'ar' ? 'الوعي الذكي — الانتقال إلى صفحة من نحن' : 'Smart Awareness — Open About Us'}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            style={{ left: '50%', top: '50%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-36 h-36 lg:w-44 lg:h-44 rounded-full bg-transparent text-white hover:scale-105 transition-transform cursor-pointer flex items-center justify-center p-3 text-center"
          >
            <span className="text-xl lg:text-3xl font-display font-extrabold tracking-tight drop-shadow-sm">
              {lang === 'ar' ? 'الوعي الذكي' : 'Smart Awareness'}
            </span>
          </button>

          {/* 8 Surrounding Section Cards */}
          {TREE_BRANCHES.map((sec, idx) => {
            const Icon = sec.icon;
            const isActive = activeId === sec.id;

            return (
              <motion.button
                key={sec.id}
                type="button"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate(sec.route)}
                onMouseEnter={() => setActiveId(sec.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(sec.id)}
                onBlur={() => setActiveId(null)}
                style={{ left: `${sec.xPct}%`, top: `${sec.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-40 lg:w-52 px-3 lg:px-4 py-2.5 lg:py-3.5 rounded-xl border-2 transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 lg:gap-2.5 shadow-[0_6px_16px_rgba(13,71,161,0.12)] ${
                  isActive
                    ? 'bg-gradient-to-b from-[#FFFFFF] to-[#E3F2FD] dark:from-[#16345E] dark:to-[#102544] border-[#0D47A1] dark:border-[#7DD3FC] shadow-lg'
                    : 'bg-gradient-to-b from-[#E3F2FD] to-[#CFE7FC] dark:from-[#102544] dark:to-[#0D1E38] border-[#0288D1]/65 dark:border-[#38BDF8]/55 hover:border-[#0D47A1] dark:hover:border-[#7DD3FC]'
                }`}
              >
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                <span className="font-display font-extrabold text-xs lg:text-base text-[#0D47A1] dark:text-[#E3F2FD] leading-tight text-center">
                  {sec.label[lang]}
                </span>
              </motion.button>
            );
          })}

          {/* Subtle Bottom Caption */}
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="absolute bottom-1.5 inset-x-0 text-center text-xs font-semibold text-[#0D47A1]/50 dark:text-[#7DD3FC]/55 pointer-events-none"
          >
            {lang === 'ar' ? 'خريطة تفاعلية — موقع الوعي الذكي' : 'Interactive Map — Smart Awareness'}
          </div>
        </div>

        {/* MOBILE VIEW (< md): Center Circle + Branching Section Cards */}
        <div className="md:hidden space-y-5 py-2">
          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate({ page: 'about' })}
              className="w-36 h-36 rounded-full bg-gradient-to-br from-[#0091EA] via-[#0288D1] to-[#0D47A1] text-white shadow-xl ring-4 ring-[#0288D1] dark:ring-[#38BDF8] ring-offset-4 ring-offset-[#F4FAFF] dark:ring-offset-[#08152B] flex items-center justify-center p-3 text-center cursor-pointer"
            >
              <span className="text-xl font-display font-extrabold leading-tight">
                {lang === 'ar' ? 'الوعي الذكي' : 'Smart Awareness'}
              </span>
            </motion.button>
            <svg viewBox="0 0 220 26" className="w-48 h-6" aria-hidden="true">
              <path
                d="M 110 0 L 110 10 M 110 10 Q 65 14 25 24 M 110 10 Q 155 14 195 24"
                fill="none"
                stroke="#0288D1"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {TREE_BRANCHES.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate(sec.route)}
                  className="px-3 py-3.5 rounded-xl bg-gradient-to-b from-[#E3F2FD] to-[#CFE7FC] dark:from-[#102544] dark:to-[#0D1E38] border-2 border-[#0288D1]/65 dark:border-[#38BDF8]/55 hover:border-[#0D47A1] dark:hover:border-[#7DD3FC] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Icon className="w-5 h-5 text-[#0288D1] dark:text-[#38BDF8] shrink-0" />
                  <span className="font-display font-extrabold text-xs sm:text-sm text-[#0D47A1] dark:text-[#E3F2FD] text-center leading-tight">
                    {sec.label[lang]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="text-center text-xs font-semibold text-[#0D47A1]/50 dark:text-[#7DD3FC]/55">
            {lang === 'ar' ? 'خريطة تفاعلية — موقع الوعي الذكي' : 'Interactive Map — Smart Awareness'}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
