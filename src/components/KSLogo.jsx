import React from 'react';

/**
 * Premium KS Monogram Logo Component
 * Evil Eye theme: Royal Blue #263CBA, Turquoise #53D7DF, Soft Gold #E9BD54, Deep Navy #10123C
 */
const KSLogo = ({ size = 36, className = '', style = {}, variant = 'default' }) => {
  // Gradient definitions for the KS monogram
  const gradientId = `ks-gradient-${variant}`;
  const goldAccentId = `ks-gold-${variant}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ display: 'inline-block', ...style }}
      aria-label="KS Birthday Surprise"
      role="img"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#263CBA" />
          <stop offset="40%" stopColor="#425BE8" />
          <stop offset="70%" stopColor="#53D7DF" />
          <stop offset="100%" stopColor="#A9E8F1" />
        </linearGradient>
        <linearGradient
          id={goldAccentId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#E9BD54" />
          <stop offset="50%" stopColor="#D4A03A" />
          <stop offset="100%" stopColor="#E9BD54" />
        </linearGradient>
        <filter id="ks-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Circular background - softly rounded luxury badge */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill={`url(#${gradientId})`}
        stroke={`url(#${goldAccentId})`}
        strokeWidth="2.5"
        opacity={variant === 'favicon' ? 1 : 0.92}
        filter={variant === 'favicon' ? undefined : 'url(#ks-glow)'}
      />

      {/* Inner subtle ring */}
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke="rgba(233, 189, 84, 0.35)"
        strokeWidth="1"
        strokeDasharray="8, 6"
      />

      {/* K letter - premium serif style */}
      <path
        d="M 28 22 Q 28 15 36 15 Q 44 15 44 22 L 44 30 Q 44 37 36 37 Q 28 37 28 30 L 28 22 Z"
        fill="#FFFFFF"
        filter="url(#ks-glow)"
      />
      <path
        d="M 44 30 L 30 50 L 44 70"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#ks-glow)"
      />

      {/* S letter - premium serif style */}
      <path
        d="M 62 22 Q 70 22 74 28 Q 78 34 78 42 Q 78 50 72 56 Q 66 62 60 66 Q 54 70 50 70 Q 44 70 42 64 Q 40 58 46 52 Q 52 46 60 42 Q 66 38 70 32 Q 74 26 70 22 Q 66 18 62 18 Z"
        fill="#FFFFFF"
        filter="url(#ks-glow)"
      />

      {/* Golden accent dots - luxury detail */}
      <circle cx="34" cy="50" r="2" fill={`url(#${goldAccentId})`} opacity="0.9" />
      <circle cx="66" cy="50" r="2" fill={`url(#${goldAccentId})`} opacity="0.9" />

      {/* Subtle sparkle accents */}
      <path
        d="M 18 18 L 22 18 L 20 22 L 22 26 L 18 26 L 20 22 Z"
        fill={`url(#${goldAccentId})`}
        opacity="0.8"
      />
      <path
        d="M 78 82 L 82 82 L 80 86 L 82 90 L 78 90 L 80 86 Z"
        fill={`url(#${goldAccentId})`}
        opacity="0.8"
      />
    </svg>
  );
};

export default KSLogo;