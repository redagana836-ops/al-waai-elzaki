import React from 'react';

export const HomeHeroRobotsBackground: React.FC = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {/* Animated Hero Backdrop Image harmonized with site Royal-Blue, Cyan & Gold palette */}
      <img
        src="/assets/aistudio/IMG-20261204-WA6635_a4daf0e0.jpg"
        alt=""
        className="animate-hero-bg-drift w-full h-full object-cover object-center opacity-70 dark:opacity-60 saturate-[1.15] contrast-[1.06] brightness-[1.08] dark:brightness-95"
      />

      {/* Brand Azure Moving Gradient Wash to unify tones with website light & dark themes */}
      <div className="absolute inset-0 bg-[#0288D1]/20 mix-blend-color" />
      <div className="animate-gradient-flow absolute inset-0 bg-gradient-to-br from-[#0D47A1]/74 via-[#0288D1]/46 to-[#0091EA]/68 dark:from-[#06152E]/84 dark:via-[#0B2D64]/56 dark:to-[#041226]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#061F4D]/75 via-transparent to-[#0D47A1]/40" />

      {/* Subtle Moving Light Sweep */}
      <div
        className="animate-hero-beam absolute -top-24 -bottom-24 w-1/3 opacity-25"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(179,229,252,0.45) 50%, transparent 100%)',
        }}
      />

      {/* Soft Atmospheric Cyan & Gold Depth Glows */}
      <div
        className="animate-bubble-slow absolute -top-24 start-[10%] w-80 h-80 rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.38) 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-bubble-slower absolute -bottom-24 end-[12%] w-96 h-96 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(217,164,65,0.28) 0%, transparent 70%)',
        }}
      />

      {/* Floating Hero Bubbles */}
      {[
        { top: '20%', start: '8%', size: 18, color: 'rgba(179,229,252,0.35)', delay: '0s' },
        { top: '65%', start: '18%', size: 12, color: 'rgba(217,164,65,0.45)', delay: '1.5s' },
        { top: '35%', start: '44%', size: 22, color: 'rgba(56,189,248,0.32)', delay: '0.8s' },
        { top: '72%', start: '56%', size: 14, color: 'rgba(255,255,255,0.38)', delay: '2.3s' },
        { top: '28%', start: '76%', size: 16, color: 'rgba(217,164,65,0.4)', delay: '1.1s' },
        { top: '58%', start: '88%', size: 20, color: 'rgba(179,229,252,0.34)', delay: '3.0s' },
      ].map((b, i) => (
        <span
          key={i}
          className="animate-particle-rise absolute rounded-full border border-white/30"
          style={{
            top: b.top,
            insetInlineStart: b.start,
            width: `${b.size}px`,
            height: `${b.size}px`,
            backgroundColor: b.color,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
};
