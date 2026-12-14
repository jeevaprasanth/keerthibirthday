import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import EvilEyeBackground from './EvilEyeBackground';
import EvilEyeMotif from './EvilEyeMotif';
import AtmosphereLayer from './AtmosphereLayer';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti } from '../utils/celebrationEffects';

const InvitationScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState('sealed'); // 'sealed' | 'opening' | 'revealed'

  const handleOpenSurprise = () => {
    if (phase !== 'sealed') return;
    soundEngine.playSfx('envelope', birthdayConfig.media.sfx.envelopeOpen);
    setPhase('opening');

    setTimeout(() => {
      setPhase('revealed');
      soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
      burstNazarConfetti();
    }, 850);

    setTimeout(() => {
      onComplete();
    }, 2400);
  };

  return (
    <motion.section
      key="secret-invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.75, ease: 'easeInOut' } }}
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--grad-navy)',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        overflow: 'hidden',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.72} patternOpacity={0.44} />
      <AtmosphereLayer showStars showParticles showEvilEyes density="rich" />

      <div className="container position-relative" style={{ zIndex: 3, maxWidth: 680 }}>
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-eyebrow justify-content-center"
          >
            <Sparkles size={14} />
            <span>{birthdayConfig.invitation.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-display mb-3"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.4rem)',
              fontWeight: 600,
              letterSpacing: '0.01em',
              color: '#FFFFFF',
              textShadow: '0 8px 30px rgba(83, 215, 223, 0.28)',
            }}
          >
            {birthdayConfig.invitation.greeting}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mx-auto mb-5"
            style={{
              color: '#FFF9E8',
              fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
              maxWidth: 520,
              lineHeight: 1.7,
            }}
          >
            {birthdayConfig.invitation.subtitle}
          </motion.p>

          {/* Animated Evil Eye Envelope with Glowing Heart Seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mx-auto mb-5 position-relative"
            style={{ width: 'min(340px, 86vw)', height: 230, perspective: '1000px' }}
          >
            {/* Turquoise & Gold Aura */}
            <div
              style={{
                position: 'absolute',
                inset: '-16px',
                borderRadius: '30px',
                background:
                  'radial-gradient(circle, rgba(83,215,223,0.28), rgba(38,60,186,0.16), transparent 72%)',
                filter: 'blur(18px)',
                pointerEvents: 'none',
              }}
            />

            {/* Envelope Back */}
            <div
              onClick={handleOpenSurprise}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleOpenSurprise();
              }}
              aria-label="Animated invitation envelope with glowing heart seal"
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '18px',
                background: 'linear-gradient(155deg, #263CBA 0%, #10123C 100%)',
                border: '1.5px solid rgba(83, 215, 223, 0.45)',
                boxShadow: '0 26px 60px rgba(5, 7, 26, 0.65)',
                cursor: phase === 'sealed' ? 'pointer' : 'default',
                overflow: 'visible',
              }}
            >
              {/* Inner Glowing Note Rising */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={
                  phase === 'opening'
                    ? { y: -38, opacity: 1 }
                    : phase === 'revealed'
                    ? { y: -62, opacity: 1, scale: 1.03 }
                    : { y: 18, opacity: 0 }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  left: '8%',
                  right: '8%',
                  top: 22,
                  padding: '18px 16px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #FFF9E8 100%)',
                  color: '#10123C',
                  border: '1px solid rgba(233, 189, 84, 0.65)',
                  boxShadow: '0 14px 36px rgba(83, 215, 223, 0.45)',
                  zIndex: 2,
                }}
              >
                <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
                  <EvilEyeMotif size={20} />
                  <p className="font-script mb-0" style={{ fontSize: '1.35rem', color: '#263CBA' }}>
                    For {birthdayConfig.recipientName}
                  </p>
                </div>
                <p className="mb-0" style={{ fontSize: '0.82rem', lineHeight: 1.5, color: '#10123C' }}>
                  {birthdayConfig.invitation.revealedMessage}
                </p>
              </motion.div>

              {/* Envelope Top Flap */}
              <motion.div
                animate={
                  phase === 'sealed'
                    ? { rotateX: 0 }
                    : { rotateX: 180, zIndex: 1 }
                }
                transition={{ duration: 0.75, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '58%',
                  transformOrigin: 'top center',
                  background: 'linear-gradient(180deg, #425BE8 0%, #263CBA 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  borderTopLeftRadius: '18px',
                  borderTopRightRadius: '18px',
                  zIndex: 4,
                  backfaceVisibility: 'hidden',
                }}
              />

              {/* Envelope Front Pocket */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '18px',
                  background:
                    'linear-gradient(180deg, transparent 42%, rgba(16, 18, 60, 0.96) 42%)',
                  clipPath: 'polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)',
                  borderBottom: '1px solid rgba(233, 189, 84, 0.45)',
                  zIndex: 3,
                }}
              />

              {/* Glowing Heart Seal with Nazar Gold Ring */}
              <AnimatePresence>
                {phase === 'sealed' && (
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: [1, 1.09, 1] }}
                    exit={{ scale: 0, opacity: 0, transition: { duration: 0.3 } }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -40%)',
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #53D7DF 0%, #263CBA 55%, #E9BD54 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow:
                        '0 0 28px rgba(83, 215, 223, 0.8), 0 0 48px rgba(233, 189, 84, 0.48)',
                      zIndex: 5,
                      border: '2.5px solid #FFFFFF',
                    }}
                  >
                    <Heart size={26} color="#FFFFFF" fill="#FFFFFF" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* CTA Button or Transition State */}
          <AnimatePresence mode="wait">
            {phase === 'sealed' ? (
              <motion.div
                key="cta"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, delay: 0.65 }}
              >
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="btn-nazar"
                  style={{ fontSize: '1.05rem', padding: '16px 38px' }}
                >
                  <Sparkles size={18} />
                  <span>{birthdayConfig.invitation.ctaLabel}</span>
                </button>
                <p className="mt-3 mb-0" style={{ fontSize: '0.84rem', color: '#A9E8F1' }}>
                  {birthdayConfig.invitation.hint}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="opening-msg"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-2"
              >
                <p
                  className="font-display mb-1"
                  style={{ fontSize: '1.5rem', color: '#53D7DF', letterSpacing: '0.03em' }}
                >
                  Opening your birthday universe...
                </p>
                <span style={{ fontSize: '0.88rem', color: '#E9BD54' }}>
                  With warm wishes from {birthdayConfig.senderName} ✨
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};

export default InvitationScreen;
