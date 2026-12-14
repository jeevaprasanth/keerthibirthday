import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shuffle } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import EvilEyeMotif from '../components/EvilEyeMotif';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti } from '../utils/celebrationEffects';

const CHARM_POSITIONS = [
  { top: '12%', left: '8%' },
  { top: '18%', right: '9%' },
  { bottom: '16%', left: '10%' },
  { bottom: '14%', right: '8%' },
];

const HappinessBoxSection = () => {
  const { eyebrow, heading, subheading, surprises, hiddenHearts } = birthdayConfig.happinessBox;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [drawCount, setDrawCount] = useState(1);
  const [foundHearts, setFoundHearts] = useState([]);
  const [activeSecretNote, setActiveSecretNote] = useState('');

  const drawNewSurprise = () => {
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    let next = Math.floor(Math.random() * surprises.length);
    if (surprises.length > 1 && next === currentIndex) {
      next = (next + 1) % surprises.length;
    }
    setCurrentIndex(next);
    setDrawCount((prev) => prev + 1);
  };

  const revealHiddenCharm = (charm) => {
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    setActiveSecretNote(charm.note);
    if (!foundHearts.includes(charm.id)) {
      const updated = [...foundHearts, charm.id];
      setFoundHearts(updated);
      if (updated.length === hiddenHearts.length) {
        burstNazarConfetti();
      }
    }
  };

  const currentSurprise = surprises[currentIndex];

  return (
    <section
      id="happiness"
      className="surprise-section position-relative"
      style={{
        background: 'linear-gradient(180deg, #10123C 0%, #161F5E 50%, #10123C 100%)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.78} patternOpacity={0.36} />

      {/* Hidden Clickable Evil Eye Charms tucked in corners */}
      {hiddenHearts.map((charm, idx) => {
        const pos = CHARM_POSITIONS[idx % CHARM_POSITIONS.length];
        const isFound = foundHearts.includes(charm.id);
        return (
          <motion.button
            key={charm.id}
            type="button"
            onClick={() => revealHiddenCharm(charm)}
            aria-label={charm.label}
            title="A hidden Evil Eye charm! Click to reveal"
            whileHover={{ scale: 1.25 }}
            animate={{ opacity: isFound ? 1 : [0.55, 0.95, 0.55], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="d-none d-md-inline-flex align-items-center justify-content-center"
            style={{
              position: 'absolute',
              ...pos,
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: isFound
                ? '1.5px solid #E9BD54'
                : '1px solid rgba(83, 215, 223, 0.55)',
              background: isFound ? 'rgba(38, 60, 186, 0.65)' : 'rgba(16, 18, 60, 0.72)',
              cursor: 'pointer',
              zIndex: 3,
            }}
          >
            <EvilEyeMotif size={24} glow={isFound} />
          </motion.button>
        );
      })}

      <div className="container position-relative" style={{ zIndex: 2, maxWidth: 780 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-5"
        >
          <div className="section-eyebrow justify-content-center">
            <Sparkles size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-3">{heading}</h2>
          <p className="section-subtitle mx-auto">{subheading}</p>
        </motion.div>

        <div className="glass-card-nazar p-4 p-md-5 text-center">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <span
              className="px-3 py-1"
              style={{
                borderRadius: '999px',
                background: 'rgba(233, 189, 84, 0.18)',
                border: '1px solid rgba(233, 189, 84, 0.45)',
                color: '#E9BD54',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              Notes Drawn: {drawCount}
            </span>
            <span style={{ fontSize: '0.84rem', color: '#A9E8F1', fontWeight: 500 }}>
              Hidden Charms Found: {foundHearts.length}/{hiddenHearts.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentIndex}-${drawCount}`}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="p-4 my-3"
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(38, 60, 186, 0.38) 0%, rgba(16, 18, 60, 0.85) 100%)',
                border: '1px solid rgba(83, 215, 223, 0.42)',
                minHeight: 145,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span
                className="text-uppercase mb-2"
                style={{ fontSize: '0.75rem', letterSpacing: '0.16em', color: '#E9BD54', fontWeight: 700 }}
              >
                {currentSurprise.category}
              </span>
              <p className="font-display mb-0" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', color: '#FFFFFF' }}>
                {currentSurprise.text}
              </p>
            </motion.div>
          </AnimatePresence>

          <button type="button" onClick={drawNewSurprise} className="btn-nazar mt-2">
            <Shuffle size={17} />
            <span>Draw Another Happy Note</span>
          </button>

          {/* Mobile-accessible hidden charms strip + secret note display */}
          <div className="mt-4 pt-3 border-top border-light border-opacity-10">
            <p className="mb-2" style={{ fontSize: '0.84rem', color: '#A9E8F1' }}>
              Tap a glowing Nazar charm to uncover a bonus secret note:
            </p>
            <div className="d-flex justify-content-center gap-2 mb-3">
              {hiddenHearts.map((charm) => {
                const isFound = foundHearts.includes(charm.id);
                return (
                  <button
                    key={charm.id}
                    type="button"
                    onClick={() => revealHiddenCharm(charm)}
                    aria-label={charm.label}
                    className="btn btn-sm d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: isFound ? 'rgba(38, 60, 186, 0.65)' : 'rgba(255,255,255,0.08)',
                      border: isFound
                        ? '1.5px solid #E9BD54'
                        : '1px solid rgba(83, 215, 223, 0.45)',
                    }}
                  >
                    <EvilEyeMotif size={22} glow={isFound} />
                  </button>
                );
              })}
            </div>

            {activeSecretNote && (
              <motion.p
                key={activeSecretNote}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-0 fw-medium"
                style={{ color: '#53D7DF', fontSize: '0.96rem' }}
              >
                {activeSecretNote}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HappinessBoxSection;
