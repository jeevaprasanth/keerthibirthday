import React from 'react';

/**
 * Seamless repeating Evil Eye / Nazar background with subtle
 * Deep Navy translucent overlay for crisp text readability.
 */
const EvilEyeBackground = ({
  overlayOpacity = 0.72,
  patternOpacity = 0.42,
  accentGlow = true,
}) => {
  return (
    <div
      aria-hidden="true"
      className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden"
      style={{ pointerEvents: 'none', zIndex: 0 }}
    >
      {/* Seamless Repeating SVG Tile */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url('/assets/evil-eye-pattern.svg')",
          backgroundRepeat: 'repeat',
          backgroundSize: '320px 320px',
          opacity: patternOpacity,
        }}
      />

      {/* Ambient Royal Blue & Turquoise Light Blooms */}
      {accentGlow && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '-12%',
              left: '12%',
              width: 420,
              height: 420,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(66, 91, 232, 0.34), transparent 70%)',
              filter: 'blur(42px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-10%',
              right: '10%',
              width: 380,
              height: 380,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(83, 215, 223, 0.24), transparent 70%)',
              filter: 'blur(46px)',
            }}
          />
        </>
      )}

      {/* Translucent Deep Navy Readability Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 40%, rgba(16, 18, 60, ${Math.max(
            0.35,
            overlayOpacity - 0.16
          )}) 0%, rgba(16, 18, 60, ${overlayOpacity}) 100%)`,
        }}
      />
    </div>
  );
};

export default EvilEyeBackground;
