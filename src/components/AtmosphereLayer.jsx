import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import EvilEyeMotif from './EvilEyeMotif';

/**
 * Reusable Evil Eye / Nazar atmospheric backdrop:
 * - Twinkling golden & white stars
 * - Glowing electric blue, turquoise & gold particles
 * - Floating small Evil Eye motifs
 * - Soft drifting light orbs
 */
const AtmosphereLayer = ({
  showStars = true,
  showParticles = true,
  showEvilEyes = true,
  density = 'normal',
  className = '',
}) => {
  const counts = useMemo(() => {
    if (density === 'light') return { stars: 16, particles: 10, eyes: 4 };
    if (density === 'rich') return { stars: 32, particles: 18, eyes: 8 };
    return { stars: 24, particles: 14, eyes: 6 };
  }, [density]);

  const stars = useMemo(
    () =>
      Array.from({ length: counts.stars }, (_, i) => ({
        id: `star-${i}`,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: (i % 3) + 1.8,
        isGold: i % 3 === 0,
        duration: 2.5 + (i % 4) * 0.9,
        delay: (i % 5) * 0.5,
      })),
    [counts.stars]
  );

  const particles = useMemo(
    () =>
      Array.from({ length: counts.particles }, (_, i) => ({
        id: `part-${i}`,
        left: `${(i * 41 + 9) % 96}%`,
        top: `${(i * 29 + 17) % 90}%`,
        size: 6 + (i % 4) * 4,
        color:
          i % 3 === 0
            ? 'rgba(83, 215, 223, 0.55)'
            : i % 3 === 1
            ? 'rgba(66, 91, 232, 0.5)'
            : 'rgba(233, 189, 84, 0.48)',
        duration: 5 + (i % 5) * 1.4,
        delay: (i % 4) * 0.7,
      })),
    [counts.particles]
  );

  const eyes = useMemo(
    () =>
      Array.from({ length: counts.eyes }, (_, i) => ({
        id: `eye-${i}`,
        left: `${(i * 23 + 8) % 92}%`,
        size: 18 + (i % 3) * 6,
        duration: 11 + (i % 4) * 2.5,
        delay: (i % 5) * 1.4,
        sway: i % 2 === 0 ? 22 : -22,
      })),
    [counts.eyes]
  );

  return (
    <div
      className={`position-absolute top-0 start-0 w-100 h-100 overflow-hidden ${className}`}
      style={{ pointerEvents: 'none', zIndex: 1 }}
      aria-hidden="true"
    >
      {showStars &&
        stars.map((s) => (
          <motion.span
            key={s.id}
            style={{
              position: 'absolute',
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              borderRadius: '50%',
              backgroundColor: s.isGold ? '#E9BD54' : '#FFFFFF',
              boxShadow: s.isGold
                ? '0 0 10px rgba(233, 189, 84, 0.9)'
                : '0 0 8px rgba(169, 232, 241, 0.85)',
            }}
            animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.85, 1.35, 0.85] }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

      {showParticles &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.color,
              filter: 'blur(2px)',
              boxShadow: `0 0 18px ${p.color}`,
            }}
            animate={{
              y: [0, -28, 0],
              x: [0, 12, -10, 0],
              opacity: [0.32, 0.85, 0.32],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

      {showEvilEyes &&
        eyes.map((eye) => (
          <motion.div
            key={eye.id}
            style={{
              position: 'absolute',
              left: eye.left,
              bottom: '-38px',
            }}
            animate={{
              y: [0, -760],
              x: [0, eye.sway, -eye.sway * 0.6, eye.sway * 0.4],
              rotate: [-6, 8, -4],
              opacity: [0, 0.65, 0.55, 0],
            }}
            transition={{
              duration: eye.duration,
              delay: eye.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            <EvilEyeMotif size={eye.size} glow />
          </motion.div>
        ))}
    </div>
  );
};

export default AtmosphereLayer;
