import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Gift, PartyPopper } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import EvilEyeMotif from '../components/EvilEyeMotif';
import AtmosphereLayer from '../components/AtmosphereLayer';
import birthdayConfig, { finalSurprisePhoto } from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import {
  burstNazarConfetti,
  launchFireworks,
  sideCannonsConfetti,
} from '../utils/celebrationEffects';

const FinalSurpriseSection = ({ onFinalSurpriseRevealed, onReplay }) => {
  const {
    eyebrow,
    heading,
    lines,
    closing,
    signature,
    preRevealPrompt,
    lastSurpriseButton,
    lastSurpriseReveal,
    replayLabel,
  } = birthdayConfig.finale;

  // 'sealed' -> 'opening' -> 'revealed'
  const [revealStage, setRevealStage] = useState('sealed');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleLastSurprise = () => {
    if (revealStage !== 'sealed') return;

    soundEngine.playSfx('envelope', birthdayConfig.media.sfx.envelopeOpen);
    setRevealStage('opening');

    const t1 = setTimeout(() => {
      soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
      burstNazarConfetti();
      sideCannonsConfetti();
      launchFireworks(3600);
      setRevealStage('revealed');
      if (onFinalSurpriseRevealed) onFinalSurpriseRevealed();
    }, 1250);

    timersRef.current.push(t1);
  };

  const handleFireworks = () => {
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    launchFireworks(2600);
  };

  const isDimmed = revealStage === 'opening' || revealStage === 'revealed';

  return (
    <section
      id="finale"
      className="surprise-section d-flex align-items-center"
      style={{
        minHeight: '100vh',
        background: isDimmed ? '#10123C' : 'var(--grad-finale)',
        color: '#FFFFFF',
        transition: 'background 1.1s ease',
      }}
    >
      <EvilEyeBackground
        overlayOpacity={isDimmed ? 0.88 : 0.68}
        patternOpacity={isDimmed ? 0.28 : 0.44}
      />
      <AtmosphereLayer showStars showParticles showEvilEyes density="rich" />

      <div className="container position-relative text-center" style={{ zIndex: 3, maxWidth: 880 }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <div className="section-eyebrow justify-content-center" style={{ color: '#E9BD54' }}>
            <Sparkles size={14} />
            <span>{eyebrow}</span>
          </div>

          <h2
            className="font-display mb-4"
            style={{
              fontSize: 'clamp(2.3rem, 5.5vw, 4.1rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              color: '#FFFFFF',
              textShadow: '0 10px 35px rgba(5, 7, 26, 0.65)',
            }}
          >
            {heading}
          </h2>

          {/* Warm Wishes Summary Card */}
          {revealStage === 'sealed' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card-nazar p-4 p-md-5 mx-auto mb-5"
              style={{
                maxWidth: 700,
                borderColor: 'rgba(83, 215, 223, 0.4)',
              }}
            >
              {lines.map((line, idx) => (
                <p
                  key={idx}
                  className="mb-3"
                  style={{
                    fontSize: 'clamp(1.04rem, 2vw, 1.22rem)',
                    lineHeight: 1.8,
                    color: '#FFF9E8',
                  }}
                >
                  {line}
                </p>
              ))}

              <div className="pt-2">
                <p className="font-script mb-1" style={{ fontSize: '1.5rem', color: '#A9E8F1' }}>
                  {closing}
                </p>
                <p className="font-script mb-0" style={{ fontSize: '2.1rem', color: '#E9BD54' }}>
                  {signature}
                </p>
              </div>
            </motion.div>
          )}

          {/* Secret Final Photo Reveal Stage */}
          <AnimatePresence mode="wait">
            {revealStage !== 'revealed' ? (
              <motion.div
                key="secret-gift-box"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.45 } }}
                className="glass-card-nazar p-4 p-md-5 mx-auto mb-4 position-relative overflow-hidden"
                style={{
                  maxWidth: 660,
                  borderColor: 'rgba(233, 189, 84, 0.55)',
                  boxShadow:
                    '0 26px 70px rgba(5, 7, 26, 0.72), 0 0 42px rgba(83, 215, 223, 0.25)',
                }}
              >
                <p
                  className="font-display mb-4"
                  style={{
                    fontSize: 'clamp(1.55rem, 3.2vw, 2.2rem)',
                    fontWeight: 600,
                    color: '#53D7DF',
                  }}
                >
                  {preRevealPrompt}
                </p>

                {/* Animated Glowing Gift Box */}
                <div className="position-relative mx-auto mb-4" style={{ width: 170, height: 155 }}>
                  {/* Golden & Turquoise Light Burst when opening */}
                  <motion.div
                    animate={
                      revealStage === 'opening'
                        ? { scale: [1, 2.4], opacity: [0.5, 1, 0] }
                        : { scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.65, 0.35] }
                    }
                    transition={
                      revealStage === 'opening'
                        ? { duration: 1.15, ease: 'easeOut' }
                        : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                    }
                    style={{
                      position: 'absolute',
                      inset: 10,
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle, rgba(233,189,84,0.75) 0%, rgba(83,215,223,0.45) 55%, transparent 75%)',
                      filter: 'blur(16px)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Gift Box Lid */}
                  <motion.div
                    animate={
                      revealStage === 'opening'
                        ? { y: -48, rotate: -14, opacity: 0 }
                        : { y: [0, -4, 0] }
                    }
                    transition={
                      revealStage === 'opening'
                        ? { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                    }
                    style={{
                      position: 'relative',
                      width: 156,
                      height: 36,
                      margin: '0 auto',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #425BE8 0%, #263CBA 100%)',
                      border: '2px solid #E9BD54',
                      boxShadow: '0 8px 20px rgba(5, 7, 26, 0.45)',
                      zIndex: 3,
                    }}
                  >
                    {/* Ribbon Bow */}
                    <div
                      style={{
                        position: 'absolute',
                        top: -16,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 44,
                        height: 20,
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #E9BD54, #53D7DF)',
                        border: '1.5px solid #FFFFFF',
                      }}
                    />
                  </motion.div>

                  {/* Gift Box Base */}
                  <motion.div
                    animate={revealStage === 'opening' ? { scale: [1, 1.06, 0.96] } : {}}
                    transition={{ duration: 0.9 }}
                    onClick={handleLastSurprise}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleLastSurprise();
                    }}
                    aria-label="Glowing final surprise gift box"
                    style={{
                      position: 'relative',
                      width: 140,
                      height: 105,
                      margin: '-4px auto 0',
                      borderRadius: '0 0 18px 18px',
                      background: 'linear-gradient(155deg, #263CBA 0%, #10123C 100%)',
                      border: '2px solid rgba(83, 215, 223, 0.75)',
                      boxShadow: '0 18px 40px rgba(5, 7, 26, 0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 2,
                    }}
                  >
                    {/* Vertical Gold Ribbon */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        width: 18,
                        background: 'linear-gradient(180deg, #E9BD54, rgba(83,215,223,0.8))',
                        opacity: 0.85,
                      }}
                    />
                    <div style={{ position: 'relative', zIndex: 2 }}>
                      <EvilEyeMotif size={44} glow />
                    </div>
                  </motion.div>
                </div>

                {revealStage === 'sealed' ? (
                  <button type="button" onClick={handleLastSurprise} className="btn-nazar">
                    <Gift size={18} />
                    <span>{lastSurpriseButton}</span>
                  </button>
                ) : (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-0 font-display"
                    style={{ fontSize: '1.4rem', color: '#E9BD54' }}
                  >
                    Unwrapping your final secret... ✨
                  </motion.p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="revealed-final-photo"
                initial={{ opacity: 0, scale: 0.86, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto p-3 p-md-5 text-center mb-4"
                style={{
                  maxWidth: 740,
                  borderRadius: '28px',
                  background:
                    'linear-gradient(160deg, rgba(16, 18, 60, 0.94) 0%, rgba(28, 43, 128, 0.88) 100%)',
                  color: '#FFFFFF',
                  border: '2px solid rgba(233, 189, 84, 0.78)',
                  boxShadow:
                    '0 32px 85px rgba(5, 7, 26, 0.82), 0 0 48px rgba(83, 215, 223, 0.32)',
                }}
              >
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.7 }}
                  className="font-display mb-4"
                  style={{ fontSize: 'clamp(1.45rem, 3vw, 2.05rem)', color: '#53D7DF' }}
                >
                  {lastSurpriseReveal.quote}
                </motion.p>

                {/* Full Uncropped Final Photo Reveal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden mx-auto mb-4"
                  style={{
                    borderRadius: '20px',
                    border: '2px solid rgba(83, 215, 223, 0.65)',
                    boxShadow: '0 22px 55px rgba(5, 7, 26, 0.75)',
                    background: '#090B26',
                  }}
                >
                  <img
                    src={finalSurprisePhoto}
                    alt="Special Birthday Final Keepsake"
                    style={{
                      width: '100%',
                      maxHeight: '72vh',
                      objectFit: 'contain',
                      display: 'block',
                      margin: '0 auto',
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.7 }}
                >
                  <h3
                    className="font-display mb-2"
                    style={{ fontSize: 'clamp(1.85rem, 4vw, 2.6rem)', color: '#FFFFFF' }}
                  >
                    {lastSurpriseReveal.birthdayTitle}
                  </h3>
                  <p className="font-script mb-1" style={{ fontSize: '1.55rem', color: '#A9E8F1' }}>
                    {lastSurpriseReveal.closingLine}
                  </p>
                  <p className="font-script mb-4" style={{ fontSize: '2.1rem', color: '#E9BD54' }}>
                    {lastSurpriseReveal.signatureLine}
                  </p>

                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <button type="button" onClick={handleFireworks} className="btn-nazar">
                      <PartyPopper size={17} />
                      <span>Celebrate With Fireworks</span>
                    </button>

                    <button
                      type="button"
                      onClick={onReplay}
                      className="btn-nazar-outline"
                      style={{
                        borderColor: 'rgba(233, 189, 84, 0.65)',
                        color: '#E9BD54',
                      }}
                    >
                      <RotateCcw size={17} />
                      <span>{replayLabel}</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {revealStage !== 'revealed' && (
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button
                type="button"
                onClick={handleFireworks}
                className="btn-nazar-outline"
                style={{ padding: '11px 22px', fontSize: '0.92rem' }}
              >
                <PartyPopper size={17} />
                <span>Launch Fireworks</span>
              </button>

              <button
                type="button"
                onClick={onReplay}
                className="btn btn-lg d-inline-flex align-items-center gap-2"
                style={{
                  borderRadius: '999px',
                  padding: '11px 22px',
                  background: 'rgba(16, 18, 60, 0.72)',
                  border: '1px solid rgba(233, 189, 84, 0.55)',
                  color: '#E9BD54',
                  fontSize: '0.92rem',
                }}
              >
                <RotateCcw size={17} />
                <span>{replayLabel}</span>
              </button>
            </div>
          )}
        </motion.div>

        <footer className="mt-5 pt-3" style={{ fontSize: '0.84rem', color: '#A9E8F1' }}>
          Crafted with care for {birthdayConfig.recipientName} by {birthdayConfig.senderName} ❤️
        </footer>
      </div>
    </section>
  );
};

export default FinalSurpriseSection;
