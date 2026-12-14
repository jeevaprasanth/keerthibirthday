import React from 'react';

/**
 * Reusable crisp Evil Eye / Nazar SVG motif.
 */
const EvilEyeMotif = ({ size = 36, glow = false, className = '', style = {} }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{
        display: 'inline-block',
        filter: glow ? 'drop-shadow(0 0 12px rgba(83, 215, 223, 0.7))' : undefined,
        ...style,
      }}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="#263CBA" stroke="#425BE8" strokeWidth="3" />
      <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="21" fill="#53D7DF" />
      <circle cx="50" cy="50" r="10.5" fill="#07091E" />
      <circle cx="45.5" cy="45.5" r="3.5" fill="#FFFFFF" opacity="0.95" />
    </svg>
  );
};

export default EvilEyeMotif;
