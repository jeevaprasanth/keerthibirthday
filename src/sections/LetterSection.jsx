import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Heart, Sparkles } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import EvilEyeMotif from '../components/EvilEyeMotif';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti } from '../utils/celebrationEffects';

const LetterSection = ({ onLetterOpened }) => {
  const { eyebrow, heading, envelopePrompt, salutation, paragraphs, closing, signature } =
    birthdayConfig.letter;

  const [isOpened, setIsOpened] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const handleOpenLetter = () => {
    if (isOpened) return;
    soundEngine.playSfx('envelope', birthdayConfig.media.sfx.envelopeOpen);
    setIsOpened(true);
    burstNazarConfetti();
    if (onLetterOpened) onLetterOpened();
  };

  useEffect(() => {
    if (!isOpened) return undefined;
    setVisibleLines(1);

    const totalSteps = paragraphs.length + 2;
    const timers = [];
    for (let i = 2; i <= totalSteps; i++) {
      const t = setTimeout(() => {
        setVisibleLines(i);
      }, (i - 1) * 520);
      timers.push(t);
    }

    return () => timers.forEach(clearTimeout);
  }, [isOpened, paragraphs.length]);

  return (
    <section
      id="letter"
      className="surprise-section"
      style={{
        background: isOpened
          ? 'radial-gradient(circle at 50% 35%, #1D2D80 0%, #10123C 72%)'
          : 'linear-gradient(180deg, #10123C 0%, #172166 100%)',
        color: '#FFFFFF',
        transition: 'background 1.2s ease',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.76} patternOpacity={0.38} />

      <div className="container position-relative" style={{ zIndex: 2, maxWidth: 820 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-5"
        >
          <div className="section-eyebrow justify-content-center">
            <Feather size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-2">{heading}</h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="nazar-envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96, transition: { duration: 0.45 } }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleOpenLetter}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleOpenLetter();
                }}
                aria-label="Open royal blue envelope from Jeevaprasanth"
                className="mx-auto position-relative mb-4"
                style={{
                  width: 'min(390px, 90vw)',
                  height: 255,
                  borderRadius: '22px',
                  background: 'linear-gradient(145deg, #263CBA 0%, #425BE8 55%, #16216B 100%)',
                  border: '2px solid rgba(83, 215, 223, 0.55)',
                  boxShadow: '0 24px 55px rgba(5, 7, 26, 0.65), 0 0 28px rgba(83, 215, 223, 0.25)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                {/* Envelope Flap Line */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(169,232,241,0.32) 0%, transparent 55%)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.18)',
                  }}
                />
                {/* Envelope Bottom Fold */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(16, 18, 60, 0.38)',
                    clipPath: 'polygon(0 100%, 50% 52%, 100% 100%)',
                  }}
                />

                {/* Wax Heart Seal in Gold & Turquoise */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '52%',
                    transform: 'translate(-50%, -50%)',
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 30%, #53D7DF, #263CBA)',
                    border: '3px solid #E9BD54',
                    boxShadow: '0 10px 28px rgba(5, 7, 26, 0.6), 0 0 24px rgba(233, 189, 84, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 3,
                  }}
                >
                  <Heart size={28} color="#FFFFFF" fill="#FFFFFF" />
                </motion.div>

                <div
                  style={{
                    position: 'absolute',
                    bottom: 18,
                    left: 0,
                    right: 0,
                    textAlign: 'center',
                    zIndex: 2,
                  }}
                >
                  <span className="font-script" style={{ fontSize: '1.45rem', color: '#FFF9E8' }}>
                    For {birthdayConfig.recipientName}
                  </span>
                </div>
              </motion.div>

              <button type="button" onClick={handleOpenLetter} className="btn-nazar">
                <Sparkles size={17} />
                <span>{envelopePrompt}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="unfolded-letter"
              initial={{ opacity: 0, y: 40, rotateX: -18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto p-4 p-md-5 position-relative"
              style={{
                background: 'linear-gradient(180deg, #FFF9E8 0%, #FFFFFF 100%)',
                borderRadius: '24px',
                border: '2px solid rgba(233, 189, 84, 0.72)',
                boxShadow: '0 28px 65px rgba(5, 7, 26, 0.55), 0 0 36px rgba(83, 215, 223, 0.25)',
                color: '#10123C',
              }}
            >
              {/* Decorative Blue & Gold Border Trim */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 14,
                  border: '1.5px dashed rgba(38, 60, 186, 0.32)',
                  borderRadius: '16px',
                  pointerEvents: 'none',
                }}
              />

              <div className="position-relative px-2 px-md-4 py-2">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <motion.p
                    initial={{ opacity: 0, x: -12 }}
                    animate={visibleLines >= 1 ? { opacity: 1, x: 0 } : { opacity: 0 }}
                    transition={{ duration: 0.65 }}
                    className="font-script mb-0"
                    style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.3rem)', color: '#263CBA' }}
                  >
                    {salutation}
                  </motion.p>
                  <EvilEyeMotif size={34} />
                </div>

                {paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={visibleLines >= idx + 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.7 }}
                    className="font-script mb-3"
                    style={{
                      fontSize: 'clamp(1.32rem, 2.3vw, 1.68rem)',
                      lineHeight: 1.65,
                      color: '#10123C',
                    }}
                  >
                    {para}
                  </motion.p>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={
                    visibleLines >= paragraphs.length + 2
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{ duration: 0.7 }}
                  className="mt-4 pt-2"
                >
                  <p className="font-script mb-1" style={{ fontSize: '1.45rem', color: '#425BE8' }}>
                    {closing}
                  </p>
                  <p className="font-script mb-0" style={{ fontSize: '2rem', color: '#263CBA' }}>
                    {signature}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LetterSection;
