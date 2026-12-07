import React from 'react';
import type { SectorId } from '../types';

interface SectorAnimatedImageProps {
  sectorId: SectorId;
  src: string;
  alt: string;
  className?: string;
}

const EducationOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="eduOrbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E0F7FA" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="eduPageShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
        <stop offset="60%" stopColor="#BAE6FD" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Holographic Orbital Rings above Astrophysics Book */}
    <g style={{ mixBlendMode: 'screen' }}>
      <ellipse
        cx="362"
        cy="322"
        rx="126"
        ry="44"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="2.2"
        strokeDasharray="24 14 8 14"
        className="sector-spin-slow"
        opacity="0.72"
      />
      <ellipse
        cx="362"
        cy="322"
        rx="88"
        ry="28"
        fill="none"
        stroke="#BAE6FD"
        strokeWidth="1.8"
        strokeDasharray="16 10"
        className="sector-spin-reverse"
        opacity="0.75"
      />
      {/* Central Hologram Atom Spheres */}
      <circle cx="349" cy="321" r="14" fill="url(#eduOrbGlow)" className="sector-glow-pulse" />
      <circle
        cx="372"
        cy="318"
        r="13"
        fill="url(#eduOrbGlow)"
        className="sector-glow-pulse"
        style={{ animationDelay: '1.1s' }}
      />
      <circle
        cx="362"
        cy="335"
        r="12"
        fill="url(#eduOrbGlow)"
        className="sector-glow-pulse"
        style={{ animationDelay: '2.2s' }}
      />

      {/* Lower Tilted Orbit Ring */}
      <g transform="translate(322 486) rotate(-32)">
        <ellipse
          cx="0"
          cy="0"
          rx="105"
          ry="34"
          fill="none"
          stroke="#7DD3FC"
          strokeWidth="1.8"
          strokeDasharray="18 16"
          className="sector-spin-slow"
          opacity="0.65"
        />
      </g>

      {/* Holographic Pyramid & Sphere gently hovering */}
      <g className="sector-soft-float">
        <polygon
          points="552,418 518,486 588,494"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="1.8"
          opacity="0.6"
        />
        <circle cx="552" cy="418" r="4" fill="#E0F7FA" opacity="0.85" />
      </g>
      <g className="sector-soft-float" style={{ animationDelay: '1.8s' }}>
        <circle
          cx="644"
          cy="474"
          r="28"
          fill="none"
          stroke="#7DD3FC"
          strokeWidth="1.6"
          strokeDasharray="8 6"
          opacity="0.6"
        />
      </g>

      {/* Luminous Hologram Motes Rising from Book */}
      {[
        { x: 438, y: 602, d: '0s' },
        { x: 468, y: 590, d: '1.3s' },
        { x: 496, y: 606, d: '2.4s' },
        { x: 522, y: 594, d: '3.6s' },
        { x: 454, y: 574, d: '4.5s' },
      ].map((m, idx) => (
        <circle
          key={idx}
          cx={m.x}
          cy={m.y}
          r="3.2"
          fill="#E0F7FA"
          className="sector-spark-rise"
          style={{ animationDelay: m.d }}
        />
      ))}

      {/* Subtle Tablet Reading Glow */}
      <polygon
        points="526,536 618,518 628,588 538,608"
        fill="#7DD3FC"
        className="sector-glow-pulse"
        opacity="0.14"
      />

      {/* Library Ceiling Lamps Soft Glow */}
      <ellipse
        cx="220"
        cy="130"
        rx="72"
        ry="18"
        fill="#FEF9C3"
        className="sector-glow-pulse"
        opacity="0.2"
      />
      <ellipse
        cx="580"
        cy="42"
        rx="95"
        ry="22"
        fill="#FFFFFF"
        className="sector-glow-pulse"
        style={{ animationDelay: '2.1s' }}
        opacity="0.18"
      />
    </g>

    {/* Open Textbook Gentle Page Open & Close Highlight */}
    <path
      d="M712,638 Q776,626 832,658 L810,715 Q756,692 695,702 Z"
      fill="url(#eduPageShimmer)"
      className="sector-book-lift"
    />
    <path
      d="M602,652 Q656,635 708,644 L694,700 Q644,688 594,698 Z"
      fill="url(#eduPageShimmer)"
      className="sector-book-lift"
      style={{ animationDelay: '2.6s' }}
    />

    {/* Gentle Coffee Mug Steam Wisps */}
    <path
      d="M668,522 Q662,506 672,494 Q680,482 670,468"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="sector-steam-rise"
    />
    <path
      d="M681,520 Q688,504 678,490 Q670,478 680,464"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      className="sector-steam-rise"
      style={{ animationDelay: '2.4s' }}
    />
  </svg>
);

const ResearchOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="resScreenClip">
        <polygon points="198,258 624,274 622,520 205,576" />
      </clipPath>
      <clipPath id="resLensClip">
        <circle cx="942" cy="565" r="36" />
      </clipPath>
      <linearGradient id="resScanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="resLensSheen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="resPageLift" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Clipped Monitor Chart & Molecular Animations */}
    <g clipPath="url(#resScreenClip)" style={{ mixBlendMode: 'screen' }}>
      {/* Calm Horizontal Analytics Scan Beam */}
      <rect
        x="240"
        y="250"
        width="110"
        height="340"
        fill="url(#resScanBeam)"
        className="sector-scan-x"
      />

      {/* Twinkling Scatter Plot Points */}
      {[
        { x: 282, y: 344, d: '0s' },
        { x: 312, y: 325, d: '0.9s' },
        { x: 296, y: 365, d: '1.8s' },
        { x: 334, y: 316, d: '2.6s' },
        { x: 454, y: 502, d: '0.6s' },
        { x: 486, y: 472, d: '1.6s' },
        { x: 515, y: 446, d: '2.5s' },
      ].map((pt, idx) => (
        <circle
          key={idx}
          cx={pt.x}
          cy={pt.y}
          r="4.2"
          fill="#BAE6FD"
          className="sector-seq-pulse"
          style={{ animationDelay: pt.d }}
        />
      ))}

      {/* Subtle Molecular Structure Glows */}
      <circle
        cx="486"
        cy="342"
        r="26"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.6"
        strokeDasharray="10 8"
        className="sector-spin-slow"
        opacity="0.6"
      />
      <circle
        cx="562"
        cy="346"
        r="22"
        fill="none"
        stroke="#BAE6FD"
        strokeWidth="1.6"
        strokeDasharray="8 8"
        className="sector-spin-reverse"
        opacity="0.6"
      />
    </g>

    {/* Brass Magnifying Glass Specular Glint */}
    <g clipPath="url(#resLensClip)">
      <rect
        x="895"
        y="520"
        width="34"
        height="110"
        transform="rotate(28 942 565)"
        fill="url(#resLensSheen)"
        className="sector-sheen-diag"
      />
    </g>

    {/* Open Lab Notebook Corner Gentle Flutter */}
    <path
      d="M1035,695 Q1110,682 1178,708 L1158,765 Q1090,745 1020,750 Z"
      fill="url(#resPageLift)"
      className="sector-book-lift"
    />

    {/* Background Biosafety Hood & Lab Ceiling Lamp Calm Light */}
    <rect
      x="925"
      y="282"
      width="250"
      height="138"
      rx="8"
      fill="#E0F7FA"
      className="sector-glow-pulse"
      opacity="0.14"
      style={{ mixBlendMode: 'screen' }}
    />
    <polygon
      points="688,12 965,52 955,78 680,32"
      fill="#FFFFFF"
      className="sector-glow-pulse"
      style={{ animationDelay: '1.9s', mixBlendMode: 'screen' }}
      opacity="0.18"
    />
  </svg>
);

const MediaOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="mediaScreenClip">
        <polygon points="498,348 1012,324 1008,602 495,580" />
      </clipPath>
      <linearGradient id="mediaPlayheadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#E0F7FA" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Clipped Ultrawide Monitor Animations */}
    <g clipPath="url(#mediaScreenClip)" style={{ mixBlendMode: 'screen' }}>
      {/* Live Playhead Sweeping Across Dual Audio Waveforms */}
      <rect
        x="675"
        y="340"
        width="72"
        height="132"
        fill="url(#mediaPlayheadGrad)"
        className="sector-scan-x"
      />

      {/* Subtle Equalizer Accent Bars on Upper & Lower Waveforms */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 562 + i * 26;
        const h1 = 16 + ((i * 11) % 24);
        const h2 = 14 + ((i * 7) % 22);
        return (
          <g key={i}>
            <rect
              x={x}
              y={386 - h1 / 2}
              width="4"
              height={h1}
              rx="2"
              fill="#7DD3FC"
              className="sector-wave-bar"
              style={{ animationDelay: `${(i % 6) * 0.28}s` }}
            />
            <rect
              x={x}
              y={438 - h2 / 2}
              width="4"
              height={h2}
              rx="2"
              fill="#38BDF8"
              className="sector-wave-bar"
              style={{ animationDelay: `${((i + 3) % 6) * 0.28}s` }}
            />
          </g>
        );
      })}

      {/* Verified Editorial Fact-Check Grid Sequential Checkmark Glows */}
      {[520, 537, 554, 571].map((rowY, idx) => (
        <g key={rowY}>
          <circle
            cx="810"
            cy={rowY}
            r="8"
            fill="#4ADE80"
            className="sector-seq-pulse"
            style={{ animationDelay: `${idx * 1.1}s` }}
          />
          <circle
            cx="860"
            cy={rowY}
            r="8"
            fill="#4ADE80"
            className="sector-seq-pulse"
            style={{ animationDelay: `${idx * 1.1 + 0.35}s` }}
          />
        </g>
      ))}
    </g>

    {/* Audio Mixer Console Glowing LED Pads */}
    <g style={{ mixBlendMode: 'screen' }}>
      {[
        { x: 894, y: 652, c: '#EF4444', d: '0s' },
        { x: 916, y: 654, c: '#4ADE80', d: '0.8s' },
        { x: 938, y: 656, c: '#38BDF8', d: '1.6s' },
        { x: 960, y: 652, c: '#38BDF8', d: '2.4s' },
        { x: 984, y: 642, c: '#7DD3FC', d: '1.2s' },
      ].map((led, idx) => (
        <circle
          key={idx}
          cx={led.x}
          cy={led.y}
          r="5"
          fill={led.c}
          className="sector-glow-pulse"
          style={{ animationDelay: led.d }}
        />
      ))}

      {/* Studio Softbox Light & Desk Edge Calm Pulse */}
      <polygon
        points="36,120 156,112 152,174 32,180"
        fill="#FFFFFF"
        className="sector-glow-pulse"
        opacity="0.16"
      />
      <circle
        cx="460"
        cy="668"
        r="34"
        fill="#E0F7FA"
        className="sector-scan-x"
        opacity="0.22"
      />
    </g>
  </svg>
);

const DeepfakeOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="dfViewportClip">
        <polygon points="216,252 788,266 788,638 216,646" />
      </clipPath>
      <linearGradient id="dfLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
        <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Forensic Grid Laser Sweep inside Glass Tablet Viewport */}
    <g clipPath="url(#dfViewportClip)" style={{ mixBlendMode: 'screen' }}>
      <rect
        x="530"
        y="248"
        width="76"
        height="402"
        fill="url(#dfLaserGrad)"
        className="sector-scan-x"
      />

      {/* Twinkling Forensic Grid Target Nodes */}
      {[
        { x: 520, y: 345, d: '0s' },
        { x: 642, y: 405, d: '1.1s' },
        { x: 582, y: 495, d: '2.2s' },
        { x: 705, y: 465, d: '3.1s' },
        { x: 465, y: 430, d: '1.7s' },
      ].map((node, idx) => (
        <g
          key={idx}
          className="sector-seq-pulse"
          style={{ animationDelay: node.d }}
        >
          <circle cx={node.x} cy={node.y} r="7" fill="none" stroke="#67E8F9" strokeWidth="1.6" />
          <circle cx={node.x} cy={node.y} r="2.5" fill="#E0F7FA" />
        </g>
      ))}
    </g>

    {/* Circular Biometric Scanner Reticles */}
    <g style={{ mixBlendMode: 'screen' }}>
      <circle
        cx="924"
        cy="488"
        r="82"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2.2"
        strokeDasharray="28 18 10 18"
        className="sector-spin-slow"
        opacity="0.82"
      />
      <circle
        cx="924"
        cy="488"
        r="62"
        fill="none"
        stroke="#34D399"
        strokeWidth="2"
        strokeDasharray="16 14"
        className="sector-spin-reverse"
        opacity="0.78"
      />

      {/* Projecting Laser Beams Leftward from Lens */}
      <g className="sector-glow-pulse">
        <line x1="848" y1="488" x2="645" y2="395" stroke="#67E8F9" strokeWidth="1.5" opacity="0.55" />
        <line x1="848" y1="488" x2="625" y2="488" stroke="#67E8F9" strokeWidth="1.8" opacity="0.65" />
        <line x1="848" y1="488" x2="645" y2="578" stroke="#67E8F9" strokeWidth="1.5" opacity="0.55" />
      </g>

      {/* Voice Verification Waveform Bars */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 852 + i * 11.5;
        const h = 14 + Math.round(Math.abs(Math.sin((i + 1) * 0.65)) * 34);
        return (
          <rect
            key={i}
            x={x}
            y={695 - h / 2}
            width="3.6"
            height={h}
            rx="1.8"
            fill="#67E8F9"
            className="sector-wave-bar"
            style={{ animationDelay: `${(i % 5) * 0.25}s` }}
          />
        );
      })}

      {/* Glass Frame Circuit Light Pulses */}
      <circle cx="515" cy="128" r="4" fill="#A5F3FC" className="sector-scan-x" />
      <circle
        cx="515"
        cy="768"
        r="4"
        fill="#A5F3FC"
        className="sector-scan-x"
        style={{ animationDelay: '3s' }}
      />
    </g>
  </svg>
);

const CybersecurityOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="cyberShieldClip">
        <path d="M362,366 Q466,326 570,366 L562,486 Q496,576 456,602 Q402,556 372,482 Z" />
      </clipPath>
      <linearGradient id="cyberShieldWave" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
        <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
      </linearGradient>
    </defs>

    <g style={{ mixBlendMode: 'screen' }}>
      {/* Rotating Geodesic Dome Energy Arcs */}
      <ellipse
        cx="600"
        cy="452"
        rx="340"
        ry="258"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2"
        strokeDasharray="36 28 12 28"
        className="sector-spin-slow"
        opacity="0.52"
      />
      <ellipse
        cx="600"
        cy="452"
        rx="288"
        ry="215"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.6"
        strokeDasharray="22 24"
        className="sector-spin-reverse"
        opacity="0.45"
      />

      {/* Upward Shield Defense Scan */}
      <g clipPath="url(#cyberShieldClip)">
        <rect
          x="355"
          y="420"
          width="220"
          height="95"
          fill="url(#cyberShieldWave)"
          className="sector-scan-y"
        />
      </g>

      {/* Keyhole Cyber Pulse */}
      <circle
        cx="584"
        cy="474"
        r="46"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="2.4"
        className="sector-glow-pulse"
      />

      {/* Perimeter Defense Nodes */}
      {[
        { x: 325, y: 315, d: '0s' },
        { x: 598, y: 185, d: '1.1s' },
        { x: 865, y: 315, d: '2.2s' },
        { x: 915, y: 515, d: '3.3s' },
        { x: 605, y: 695, d: '1.6s' },
        { x: 295, y: 525, d: '2.7s' },
      ].map((n, idx) => (
        <circle
          key={idx}
          cx={n.x}
          cy={n.y}
          r="5"
          fill="#BAE6FD"
          className="sector-seq-pulse"
          style={{ animationDelay: n.d }}
        />
      ))}

      {/* Luminous Data Packets Gliding Along Diagonal Circuit Traces */}
      <circle r="5" fill="#E0F7FA">
        <animateMotion dur="5.5s" repeatCount="indefinite" path="M65,805 L405,605" />
      </circle>
      <circle r="4.5" fill="#7DD3FC">
        <animateMotion dur="6.4s" begin="1.4s" repeatCount="indefinite" path="M135,845 L465,650" />
      </circle>
      <circle r="5" fill="#E0F7FA">
        <animateMotion dur="5.8s" begin="0.8s" repeatCount="indefinite" path="M775,388 L1135,178" />
      </circle>
      <circle r="4.5" fill="#7DD3FC">
        <animateMotion dur="6.8s" begin="2.5s" repeatCount="indefinite" path="M825,442 L1175,240" />
      </circle>
    </g>
  </svg>
);

const PrivacyOverlay: React.FC = () => (
  <svg
    viewBox="0 0 1200 896"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="privPadlockClip">
        <rect x="515" y="242" width="198" height="358" rx="28" />
      </clipPath>
      <linearGradient id="privGoldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0" />
        <stop offset="50%" stopColor="#FEF9C3" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
      </linearGradient>
    </defs>

    <g style={{ mixBlendMode: 'screen' }}>
      {/* Metallic Gold Sheen Gliding Calmly Across the Padlock */}
      <g clipPath="url(#privPadlockClip)">
        <rect
          x="520"
          y="250"
          width="58"
          height="360"
          transform="rotate(24 600 420)"
          fill="url(#privGoldSheen)"
          className="sector-sheen-diag"
        />
      </g>

      {/* Dual Privacy Keyhole Seal Aura */}
      <circle
        cx="584"
        cy="474"
        r="40"
        fill="none"
        stroke="#FDE68A"
        strokeWidth="2.2"
        className="sector-glow-pulse"
      />
      <circle
        cx="584"
        cy="474"
        r="58"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.8"
        className="sector-glow-pulse"
        style={{ animationDelay: '1.6s' }}
      />

      {/* Gentle Breathing Privacy Shield Aura */}
      <path
        d="M372,374 Q466,338 560,374 L552,482 Q494,564 456,588 Q408,548 380,478 Z"
        fill="#38BDF8"
        className="sector-glow-pulse"
        opacity="0.14"
      />

      {/* Soft Floating Encryption Particles Inside Dome */}
      {[
        { x: 358, y: 420, c: '#BAE6FD', d: '0s' },
        { x: 432, y: 295, c: '#FDE68A', d: '1.2s' },
        { x: 742, y: 315, c: '#BAE6FD', d: '2.1s' },
        { x: 795, y: 465, c: '#FDE68A', d: '0.7s' },
        { x: 685, y: 615, c: '#BAE6FD', d: '2.9s' },
        { x: 465, y: 625, c: '#BAE6FD', d: '1.9s' },
      ].map((p, idx) => (
        <circle
          key={idx}
          cx={p.x}
          cy={p.y}
          r="4.2"
          fill={p.c}
          className="sector-soft-float"
          style={{ animationDelay: p.d }}
        />
      ))}
    </g>
  </svg>
);

export const SectorAnimatedImage: React.FC<SectorAnimatedImageProps> = ({
  sectorId,
  src,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  return (
    <div className="relative w-full h-full overflow-hidden group">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`${className} animate-sector-kenburns transition-transform duration-700 group-hover:scale-105`}
      />
      {sectorId === 'education' && <EducationOverlay />}
      {sectorId === 'research' && <ResearchOverlay />}
      {sectorId === 'media' && <MediaOverlay />}
      {sectorId === 'deepfake' && <DeepfakeOverlay />}
      {sectorId === 'cybersecurity' && <CybersecurityOverlay />}
      {sectorId === 'privacy' && <PrivacyOverlay />}
    </div>
  );
};
