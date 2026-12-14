import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ChevronDown,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  PartyPopper,
} from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import AtmosphereLayer from '../components/AtmosphereLayer';
import birthdayConfig from '../config/birthdayConfig';
import { sideCannonsConfetti, prefersReducedMotion } from '../utils/celebrationEffects';
import { soundEngine } from '../utils/soundEngine';

const BALLOONS = [
  { id: 'b1', left: '6%', color: '#263CBA', delay: 0, size: 54 },
  { id: 'b2', left: '16%', color: '#53D7DF', delay: 1.2, size: 44 },
  { id: 'b3', left: '84%', color: '#425BE8', delay: 0.7, size: 52 },
  { id: 'b4', left: '92%', color: '#E9BD54', delay: 1.9, size: 42 },
];

const GrandRevealSection = ({
  isMusicPlaying,
  onToggleMusic,
  isMusicMuted,
  onToggleMusicMute,
}) => {
  const titleRef = useRef(null);

  useEffect(() => {
    sideCannonsConfetti();
    if (prefersReducedMotion() || !titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 36, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 1.15, ease: 'power3.out' }
      );
    }, titleRef);

    return () => ctx.revert();
  }, []);

  const decorativeCake = useMemo(
    () => (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="mx-auto my-4"
        style={{ width: 185 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 220 190" width="100%" height="auto">
          <defs>
            <linearGradient id="cakeTier1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263CBA" />
              <stop offset="100%" stopColor="#425BE8" />
            </linearGradient>
            <linearGradient id="cakeTier2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#A9E8F1" />
            </linearGradient>
          </defs>
          {/* Golden Cake Stand Plate */}
          <ellipse cx="110" cy="168" rx="88" ry="12" fill="rgba(233,189,84,0.48)" />
          {/* Bottom Royal Blue Tier */}
          <rect x="38" y="114" width="144" height="50" rx="14" fill="url(#cakeTier1)" stroke="#53D7DF" strokeWidth="1.5" />
          <path d="M38 125 Q58 137 78 125 T118 125 T158 125 T182 125" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          {/* Center Nazar Emblem on Cake */}
          <circle cx="110" cy="145" r="13" fill="#FFFFFF" />
          <circle cx="110" cy="145" r="8.5" fill="#53D7DF" />
          <circle cx="110" cy="145" r="4.2" fill="#10123C" />
          {/* Top White & Sky Blue Tier */}
          <rect x="62" y="72" width="96" height="44" rx="12" fill="url(#cakeTier2)" />
          <path d="M62 82 Q78 92 94 82 T126 82 T158 82" fill="none" stroke="#E9BD54" strokeWidth="3.5" strokeLinecap="round" />
          {/* Candles */}
          {[84, 110, 136].map((cx, idx) => (
            <g key={cx}>
              <rect x={cx - 4} y="42" width="8" height="30" rx="4" fill={idx === 1 ? '#E9BD54' : '#53D7DF'} />
              <ellipse cx={cx} cy="34" rx="6" ry="9" fill="#E9BD54" opacity="0.95" />
              <ellipse cx={cx} cy="35" rx="3" ry="5" fill="#FFF9E8" />
            </g>
          ))}
        </svg>
      </motion.div>
    ),
    []
  );

  const handleCelebrateMore = () => {
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    sideCannonsConfetti();
  };

  const scrollToNext = () => {
    const el = document.getElementById('appreciation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '106px',
        paddingBottom: '64px',
        background: 'var(--grad-navy)',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.74} patternOpacity={0.44} />
      <AtmosphereLayer showStars showParticles showEvilEyes density="rich" />

      {/* Floating Evil Eye Palette Balloons */}
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ pointerEvents: 'none', zIndex: 2 }}
      >
        {BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            style={{
              position: 'absolute',
              left: b.left,
              bottom: '12%',
              width: b.size,
              height: b.size * 1.22,
              borderRadius: '50% 50% 48% 48%',
              background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.68), ${b.color})`,
              boxShadow: `0 12px 30px ${b.color}55`,
              opacity: 0.88,
            }}
            animate={{
              y: [0, -28, 0],
              x: [0, 8, -6, 0],
              rotate: [-3, 3, -3],
            }}
            transition={{
              duration: 5.5 + b.delay,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: -36,
                width: 1.5,
                height: 36,
                background: 'rgba(169, 232, 241, 0.45)',
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="container position-relative text-center" style={{ zIndex: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="section-eyebrow justify-content-center"
        >
          <Sparkles size={14} />
          <span>{birthdayConfig.hero.eyebrow}</span>
        </motion.div>

        <h1
          ref={titleRef}
          className="font-display text-shimmer mb-3"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.2rem)',
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          {birthdayConfig.hero.heading}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mb-3"
          style={{
            color: '#FFF9E8',
            fontSize: 'clamp(1.08rem, 2.2vw, 1.38rem)',
            maxWidth: 620,
            lineHeight: 1.65,
          }}
        >
          {birthdayConfig.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="d-inline-flex align-items-center gap-2 px-3 py-1 mb-2"
          style={{
            borderRadius: '999px',
            background: 'rgba(83, 215, 223, 0.14)',
            border: '1px solid rgba(83, 215, 223, 0.38)',
            color: '#A9E8F1',
            fontSize: '0.88rem',
          }}
        >
          <span>{birthdayConfig.hero.badgeText}</span>
        </motion.div>

        {decorativeCake}

        {/* Interactive Music Player Card (No Autoplay) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55 }}
          className="glass-card-nazar mx-auto px-4 py-3 mb-4 d-inline-flex flex-wrap align-items-center justify-content-center gap-3"
          style={{ maxWidth: 520 }}
        >
          <div className="d-flex align-items-center gap-2 text-start">
            <span
              className="d-inline-flex align-items-center justify-content-center"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #263CBA, #53D7DF)',
                border: '1px solid #E9BD54',
                color: '#FFFFFF',
              }}
            >
              <Music size={18} />
            </span>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#E9BD54', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Birthday Soundtrack
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#FFFFFF' }}>
                {birthdayConfig.media.musicTitle}
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={onToggleMusic}
              className="btn-nazar"
              style={{ padding: '8px 18px', fontSize: '0.86rem' }}
            >
              {isMusicPlaying ? <Pause size={15} /> : <Play size={15} />}
              <span>{isMusicPlaying ? 'Pause' : 'Play Music'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusicMute}
              className="btn btn-sm d-inline-flex align-items-center gap-1"
              aria-label={isMusicMuted ? 'Unmute music' : 'Mute music'}
              style={{
                borderRadius: '999px',
                padding: '8px 14px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: '1px solid rgba(169, 232, 241, 0.32)',
                fontSize: '0.84rem',
              }}
            >
              {isMusicMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isMusicMuted ? 'Unmute' : 'Mute'}</span>
            </button>
          </div>
        </motion.div>

        <div className="d-flex flex-wrap justify-content-center gap-3 mt-2">
          <button type="button" onClick={handleCelebrateMore} className="btn-nazar">
            <PartyPopper size={18} />
            <span>Shower Confetti</span>
          </button>

          <button
            type="button"
            onClick={scrollToNext}
            className="btn-nazar-outline"
            style={{ padding: '12px 26px', fontSize: '0.96rem' }}
          >
            <span>{birthdayConfig.hero.scrollPrompt}</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default GrandRevealSection;
