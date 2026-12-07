import React, { useId } from 'react';
import type { PageRoute } from '../types';
import { PageBackgroundMotifs } from './PageBackgroundMotifs';

interface AnimatedBackgroundProps {
  page?: PageRoute['page'];
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ page = 'home' }) => {
  const uid = useId().replace(/:/g, '');
  const blueGrad = `bgBlue-${uid}`;
  const skyGrad = `bgSky-${uid}`;
  const goldGrad = `bgGold-${uid}`;
  const waveGradBack = `bgWaveBack-${uid}`;
  const waveGradMain = `bgWaveMain-${uid}`;

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none no-print bg-gradient-to-b from-[#FFFFFF] via-[#F4FAFF] to-[#E3F2FD] dark:from-[#040D1A] dark:via-[#08172E] dark:to-[#0C2142] transition-colors duration-300"
      aria-hidden="true"
    >
      {/* Shared Brand Gradient Defs */}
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
        </defs>
      </svg>

      {/* Subtle Architectural Circuit Grid Overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08] dark:opacity-[0.12]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M0 160 H260 L320 220 H760 L820 160 H1440 M0 620 H340 L400 560 H980 L1040 620 H1440"
          stroke="#0288D1"
          className="dark:stroke-[#38BDF8]"
          strokeWidth="1.5"
          strokeDasharray="10 8"
        />
        <circle cx="320" cy="220" r="5" fill="#0288D1" />
        <circle cx="820" cy="160" r="5" fill="#0288D1" />
        <circle cx="400" cy="560" r="5" fill="#0288D1" />
        <circle cx="1040" cy="620" r="5" fill="#0288D1" />
      </svg>

      {/* Translucent Electric Blue Floating Ambient Orbs */}
      <div
        className="animate-bubble-slow absolute -top-24 -right-24 w-[440px] h-[440px] rounded-full opacity-50 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(2,136,209,0.34) 0%, rgba(179,229,252,0.14) 60%, transparent 100%)',
        }}
      />
      <div
        className="animate-bubble-slower absolute top-[30%] -left-28 w-[410px] h-[410px] rounded-full opacity-45 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(13,71,161,0.28) 0%, rgba(2,136,209,0.12) 60%, transparent 100%)',
        }}
      />
      <div
        className="animate-bubble-mid absolute bottom-12 right-[16%] w-[300px] h-[300px] rounded-full opacity-42 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(0,176,255,0.3) 0%, rgba(227,242,253,0) 70%)',
        }}
      />

      {/* Global Moving Luminous Particles & Mini Bubbles */}
      {[
        { top: '14%', left: '8%', size: 10, color: 'rgba(2,136,209,0.42)', delay: '0s', dur: '8s' },
        { top: '26%', left: '78%', size: 14, color: 'rgba(56,189,248,0.45)', delay: '1.2s', dur: '10s' },
        { top: '42%', left: '22%', size: 8, color: 'rgba(217,164,65,0.42)', delay: '2.4s', dur: '9s' },
        { top: '55%', left: '64%', size: 12, color: 'rgba(2,136,209,0.38)', delay: '0.6s', dur: '11s' },
        { top: '68%', left: '36%', size: 16, color: 'rgba(179,229,252,0.55)', delay: '3.1s', dur: '9.5s' },
        { top: '76%', left: '86%', size: 9, color: 'rgba(217,164,65,0.4)', delay: '1.9s', dur: '8.5s' },
        { top: '84%', left: '14%', size: 13, color: 'rgba(0,145,234,0.42)', delay: '2.8s', dur: '10.5s' },
        { top: '32%', left: '48%', size: 7, color: 'rgba(56,189,248,0.45)', delay: '4.0s', dur: '7.5s' },
        { top: '62%', left: '91%', size: 11, color: 'rgba(2,136,209,0.36)', delay: '0.9s', dur: '9.2s' },
        { top: '19%', left: '61%', size: 12, color: 'rgba(217,164,65,0.35)', delay: '3.6s', dur: '11.5s' },
      ].map((p, idx) => (
        <span
          key={idx}
          className="animate-particle-rise absolute rounded-full blur-[0.5px]"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        />
      ))}

      {/* Page-Matched Animated Background Scene */}
      <PageBackgroundMotifs
        page={page}
        blueGrad={blueGrad}
        skyGrad={skyGrad}
        goldGrad={goldGrad}
      />

      {/* Secondary Counter-Gliding Translucent Blue Wave */}
      <svg
        className="animate-wave-drift-reverse absolute bottom-0 left-0 w-[122%] max-w-none h-72 opacity-20 dark:opacity-15"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={waveGradBack} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D47A1" />
            <stop offset="50%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#B3E5FC" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${waveGradBack})`}
          d="M0,160L80,176C160,192,320,224,480,213.3C640,203,800,149,960,138.7C1120,128,1280,160,1360,176L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
        />
      </svg>

      {/* Primary Translucent Flowing Blue Wave */}
      <svg
        className="animate-wave-drift absolute bottom-0 left-0 w-[120%] max-w-none h-64 opacity-30 dark:opacity-20"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={waveGradMain} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B3E5FC" />
            <stop offset="50%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#0D47A1" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${waveGradMain})`}
          d="M0,192L60,181.3C120,171,240,149,360,154.7C480,160,600,192,720,213.3C840,235,960,245,1080,224C1200,203,1320,149,1380,122.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>
    </div>
  );
};
