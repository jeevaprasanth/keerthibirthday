import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/celebrationEffects';

/**
 * Subtle desktop-only glowing turquoise & gold cursor aura.
 * Automatically disabled on touch devices or reduced-motion preference.
 */
const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: 26,
        height: 26,
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9998,
        background:
          'radial-gradient(circle, rgba(83,215,223,0.42) 0%, rgba(233,189,84,0.16) 55%, transparent 75%)',
        border: '1px solid rgba(169, 232, 241, 0.45)',
        transition: 'left 0.06s linear, top 0.06s linear',
      }}
    />
  );
};

export default CustomCursor;
