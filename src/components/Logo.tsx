import React, { useId } from 'react';
import type { Lang } from '../types';
import { UI_STRINGS } from '../data/uiStrings';

interface LogoProps {
  lang: Lang;
  showSubtitle?: boolean;
  darkText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  lang,
  showSubtitle = false,
  darkText = true,
  size = 'md',
}) => {
  const uid = useId().replace(/:/g, '');
  const dim = size === 'sm' ? 38 : size === 'lg' ? 54 : 44;
  const gradShield = `waaiShield-${uid}`;
  const gradBook = `waaiBook-${uid}`;
  const gradGold = `waaiGold-${uid}`;

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id={gradShield} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D47A1" />
            <stop offset="52%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id={gradBook} x1="16" y1="30" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E3F2FD" />
          </linearGradient>
          <linearGradient id={gradGold} x1="26" y1="12" x2="38" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="100%" stopColor="#D9A441" />
          </linearGradient>
        </defs>

        {/* Hexagonal Protection Shield (Responsibility & Safety) */}
        <path
          d="M32 3.5L55 13.5V31.2C55 45.2 44.8 55.6 32 60.5C19.2 55.6 9 45.2 9 31.2V13.5L32 3.5Z"
          fill={`url(#${gradShield})`}
        />
        <path
          d="M32 6.8L51.8 15.4V31.1C51.8 43.1 42.9 52.3 32 56.8C21.1 52.3 12.2 43.1 12.2 31.1V15.4L32 6.8Z"
          stroke="#B3E5FC"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          fill="none"
        />

        {/* AI Neural Circuit Constellation Rising Above Book */}
        <path
          d="M32 33V20.5M32 27.5L22.5 22M32 27.5L41.5 22"
          stroke="#B3E5FC"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="21.5" cy="21.5" r="2.7" fill="#FFFFFF" stroke="#0288D1" strokeWidth="1.2" />
        <circle cx="42.5" cy="21.5" r="2.7" fill="#FFFFFF" stroke="#0288D1" strokeWidth="1.2" />

        {/* Central Golden AI Wisdom Core */}
        <path
          d="M32 12.5L35.2 17.8L32 23.1L28.8 17.8L32 12.5Z"
          fill={`url(#${gradGold})`}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="animate-logo-core"
        />

        {/* Open Academic Book (Knowledge) */}
        <path
          d="M17 34.5C21.5 32.8 27.2 33.4 31.5 36.2V48.5C27.2 46 21.5 45.4 17 47V34.5Z"
          fill={`url(#${gradBook})`}
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M47 34.5C42.5 32.8 36.8 33.4 32.5 36.2V48.5C36.8 46 42.5 45.4 47 47V34.5Z"
          fill={`url(#${gradBook})`}
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Book Page Lines & Spine Highlight */}
        <path
          d="M20.5 38.5H27.5M20.5 42H26.5M36.5 38.5H43.5M37.5 42H43.5"
          stroke="#0288D1"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <line x1="32" y1="36.2" x2="32" y2="49.2" stroke="#D9A441" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
            size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl'
          } ${darkText ? 'text-[#0D47A1] dark:text-white' : 'text-white'}`}
        >
          {UI_STRINGS.brandName[lang]}
        </span>
        {showSubtitle && (
          <span
            className={`text-xs font-medium mt-0.5 ${
              darkText ? 'text-[#0288D1] dark:text-[#7DD3FC]' : 'text-[#E3F2FD]'
            }`}
          >
            {UI_STRINGS.brandSubtitle[lang]}
          </span>
        )}
      </div>
    </div>
  );
};
