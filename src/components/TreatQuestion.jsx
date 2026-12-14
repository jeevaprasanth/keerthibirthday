import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import EvilEyeBackground from './EvilEyeBackground';
import EvilEyeMotif from './EvilEyeMotif';
import AtmosphereLayer from './AtmosphereLayer';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import {
  burstNazarConfetti,
  prefersReducedMotion,
  sideCannonsConfetti,
} from '../utils/celebrationEffects';

const TreatQuestion = ({ onUnlocked }) => {
  const {
    eyebrow,
    heading,
    question,
    supportingText,
    yesLabel,
    noLabel,
    yesCelebrationHeading,
    yesUnlockMessage,
    escapeMessages,
  } = birthdayConfig.treatQuestion;

  const [accepted, setAccepted] = useState(false);
  const [showUnlockLine, setShowUnlockLine] = useState(false);

  const [hasEscaped, setHasEscaped] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0, rotate: 0 });
  const [escapeCount, setEscapeCount] = useState(0);
  const [funnyMsg, setFunnyMsg] = useState('');

  const arenaRef = useRef(null);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const lastEscapeAtRef = useRef(0);
  const timersRef = useRef([]);

  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const pickRandomMessage = useCallback(
    (currentMsg) => {
      if (!escapeMessages.length) return '';
      if (escapeMessages.length === 1) return escapeMessages[0];
      let candidate = escapeMessages[Math.floor(Math.random() * escapeMessages.length)];
      if (candidate === currentMsg) {
        const idx = escapeMessages.indexOf(currentMsg);
        candidate = escapeMessages[(idx + 1) % escapeMessages.length];
      }
      return candidate;
    },
    [escapeMessages]
  );

  const escapeNoButton = useCallback(() => {
    if (accepted) return;

    const now = Date.now();
    if (now - lastEscapeAtRef.current < 90) return;
    lastEscapeAtRef.current = now;

    const arenaEl = arenaRef.current;
    const yesEl = yesBtnRef.current;
    const noEl = noBtnRef.current;

    if (!arenaEl || !noEl) return;

    const arenaRect = arenaEl.getBoundingClientRect();
    const noRect = noEl.getBoundingClientRect();
    const yesRect = yesEl ? yesEl.getBoundingClientRect() : null;

    const pad = 10;
    const btnW = Math.max(noRect.width, 110);
    const btnH = Math.max(noRect.height, 48);

    const maxX = Math.max(pad, arenaRect.width - btnW - pad);
    const maxY = Math.max(pad, arenaRect.height - btnH - pad);

    // Relative bounds of YES button inside arena so NO never overlaps YES
    const yesRel = yesRect
      ? {
          left: yesRect.left - arenaRect.left - 18,
          right: yesRect.right - arenaRect.left + 18,
          top: yesRect.top - arenaRect.top - 16,
          bottom: yesRect.bottom - arenaRect.top + 16,
        }
      : null;

    let chosenX = pad;
    let chosenY = pad;

    for (let attempt = 0; attempt < 28; attempt++) {
      const rx = pad + Math.random() * Math.max(1, maxX - pad);
      const ry = pad + Math.random() * Math.max(1, maxY - pad);

      const overlapsYes =
        yesRel &&
        rx < yesRel.right &&
        rx + btnW > yesRel.left &&
        ry < yesRel.bottom &&
        ry + btnH > yesRel.top;

      const distFromPrev = Math.hypot(rx - noPos.x, ry - noPos.y);

      if (!overlapsYes && (!hasEscaped || distFromPrev > 65 || attempt > 20)) {
        chosenX = rx;
        chosenY = ry;
        break;
      }
    }

    const randomRotate = reducedMotion ? 0 : Math.round((Math.random() - 0.5) * 32);

    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    setHasEscaped(true);
    setNoPos({ x: chosenX, y: chosenY, rotate: randomRotate });
    setEscapeCount((c) => c + 1);
    setFunnyMsg((prev) => pickRandomMessage(prev));
  }, [accepted, hasEscaped, noPos.x, noPos.y, pickRandomMessage, reducedMotion]);

  const handleArenaPointerMove = (e) => {
    if (accepted || e.pointerType !== 'mouse' || !noBtnRef.current) return;
    const rect = noBtnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    if (dist < Math.max(rect.width, rect.height) * 0.78 + 20) {
      escapeNoButton();
    }
  };

  const handleYesClick = () => {
    if (accepted) return;
    setAccepted(true);
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    burstNazarConfetti();
    sideCannonsConfetti();

    const t1 = setTimeout(() => {
      setShowUnlockLine(true);
    }, 1150);

    const t2 = setTimeout(() => {
      onUnlocked();
    }, 2900);

    timersRef.current.push(t1, t2);
  };

  return (
    <motion.section
      key="treat-question"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.65, ease: 'easeInOut' } }}
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: 'var(--grad-navy)',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 16px',
        overflow: 'hidden',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.72} patternOpacity={0.46} />
      <AtmosphereLayer showStars showParticles showEvilEyes density="rich" />

      <div className="container position-relative" style={{ zIndex: 3, maxWidth: 680 }}>
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card-nazar p-4 p-md-5 text-center position-relative overflow-hidden"
          style={{
            borderColor: 'rgba(83, 215, 223, 0.38)',
            boxShadow: '0 26px 70px rgba(5, 7, 26, 0.65), 0 0 36px rgba(38, 60, 186, 0.35)',
          }}
        >
          {/* Top Evil Eye Charm */}
          <motion.div
            animate={reducedMotion ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-3"
          >
            <EvilEyeMotif size={56} glow />
          </motion.div>

          <div className="section-eyebrow justify-content-center mb-2">
            <Sparkles size={14} />
            <span>{eyebrow}</span>
          </div>

          <h1
            className="font-display mb-2"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            {heading}
          </h1>

          <AnimatePresence mode="wait">
            {!accepted ? (
              <motion.div
                key="question-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
              >
                <p
                  className="font-display mb-1"
                  style={{
                    fontSize: 'clamp(1.65rem, 3.6vw, 2.45rem)',
                    fontWeight: 700,
                    color: '#53D7DF',
                    textShadow: '0 0 22px rgba(83, 215, 223, 0.35)',
                  }}
                >
                  {question}
                </p>

                <p className="mb-4" style={{ color: '#FFF9E8', fontSize: '1.05rem', opacity: 0.92 }}>
                  {supportingText}
                </p>

                {/* Funny Dynamic Escaping Message */}
                <div style={{ minHeight: 32 }} className="mb-2 d-flex align-items-center justify-content-center">
                  <AnimatePresence mode="wait">
                    {funnyMsg && (
                      <motion.span
                        key={`${funnyMsg}-${escapeCount}`}
                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="px-3 py-1"
                        style={{
                          borderRadius: '999px',
                          background: 'rgba(233, 189, 84, 0.16)',
                          border: '1px solid rgba(233, 189, 84, 0.45)',
                          color: '#E9BD54',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                        }}
                      >
                        {funnyMsg}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Safe Interactive Arena for Stationary YES + Runaway NO */}
                <div
                  ref={arenaRef}
                  onPointerMove={handleArenaPointerMove}
                  className="position-relative w-100 d-flex align-items-center justify-content-center gap-3 flex-wrap"
                  style={{
                    minHeight: 220,
                    padding: '16px',
                    borderRadius: '20px',
                    background: 'rgba(10, 12, 42, 0.45)',
                    border: '1px solid rgba(169, 232, 241, 0.16)',
                    overflow: 'hidden',
                    touchAction: 'manipulation',
                  }}
                >
                  {/* Stationary YES Button with Glow & Subtle Heartbeat */}
                  <motion.button
                    ref={yesBtnRef}
                    type="button"
                    onClick={handleYesClick}
                    animate={
                      reducedMotion
                        ? {}
                        : {
                            scale: [1, 1.045, 1, 1.03, 1],
                            boxShadow: [
                              '0 0 18px rgba(83, 215, 223, 0.45), 0 0 32px rgba(66, 91, 232, 0.35)',
                              '0 0 28px rgba(233, 189, 84, 0.65), 0 0 46px rgba(83, 215, 223, 0.55)',
                              '0 0 18px rgba(83, 215, 223, 0.45), 0 0 32px rgba(66, 91, 232, 0.35)',
                            ],
                          }
                    }
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn-nazar"
                    style={{
                      padding: '15px 38px',
                      fontSize: '1.08rem',
                      zIndex: 4,
                      position: 'relative',
                    }}
                  >
                    <span>{yesLabel}</span>
                  </motion.button>

                  {/* Runaway Non-Activatable NO Button */}
                  <motion.button
                    ref={noBtnRef}
                    type="button"
                    tabIndex={-1}
                    aria-label="No button (playfully runs away)"
                    onMouseEnter={escapeNoButton}
                    onPointerEnter={escapeNoButton}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      escapeNoButton();
                    }}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      escapeNoButton();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      escapeNoButton();
                    }}
                    animate={
                      hasEscaped
                        ? {
                            left: noPos.x,
                            top: noPos.y,
                            rotate: noPos.rotate,
                            scale: reducedMotion ? 1 : [1, 1.12, 0.96, 1],
                          }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 420, damping: 22, mass: 0.7 }
                    }
                    className="btn-nazar-outline"
                    style={{
                      position: hasEscaped ? 'absolute' : 'relative',
                      padding: '13px 30px',
                      fontSize: '1rem',
                      zIndex: 3,
                      userSelect: 'none',
                      WebkitUserSelect: 'none',
                      touchAction: 'none',
                    }}
                  >
                    <span>{noLabel}</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="yes-celebration"
                initial={{ opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="py-4"
              >
                <p
                  className="font-display mb-3"
                  style={{
                    fontSize: 'clamp(1.65rem, 3.6vw, 2.3rem)',
                    fontWeight: 700,
                    color: '#53D7DF',
                  }}
                >
                  {yesCelebrationHeading}
                </p>

                <AnimatePresence>
                  {showUnlockLine && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-0"
                      style={{ fontSize: '1.12rem', color: '#E9BD54', fontWeight: 600 }}
                    >
                      {yesUnlockMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TreatQuestion;
