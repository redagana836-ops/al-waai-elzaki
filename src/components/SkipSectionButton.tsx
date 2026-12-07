import React, { useRef } from 'react';
import type { Lang } from '../types';

interface SkipSectionButtonProps {
  lang: Lang;
  sectionName: string;
}

export const SkipSectionButton: React.FC<SkipSectionButtonProps> = ({ lang, sectionName }) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent('waai:trigger-skip', {
        detail: { sourceEl: btnRef.current },
      })
    );
  };

  return (
    <button
      ref={btnRef}
      type="button"
      data-skip-section-btn="true"
      onClick={handleClick}
      aria-label={
        lang === 'ar'
          ? `تخطي قسم ${sectionName} (ALT + M)`
          : `Skip ${sectionName} (ALT + M)`
      }
      className="sr-only focus:not-sr-only focus:inline-flex focus:items-center focus:gap-1.5 focus:mb-3 focus:px-3 focus:py-1.5 focus:rounded-lg focus:bg-[#0D47A1] focus:text-white focus:border-2 focus:border-[#38BDF8] focus:text-xs focus:font-bold focus:shadow-lg focus:z-30 cursor-pointer"
    >
      <span>{lang === 'ar' ? 'تخطي هذا القسم ALT + M' : 'Skip this section ALT + M'}</span>
    </button>
  );
};
