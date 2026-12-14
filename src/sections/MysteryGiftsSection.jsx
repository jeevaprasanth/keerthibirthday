import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Lock, Sparkles, CheckCircle2, Crown } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import birthdayConfig from '../config/birthdayConfig';
import GiftContentModal from '../components/GiftContentModal';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti, sideCannonsConfetti } from '../utils/celebrationEffects';

const GIFT_VARIANTS = {
  1: { rotate: [0, -6, 6, 0], scale: [1, 1.08, 1] },
  2: { y: [0, -14, 0], scale: [1, 1.07, 1] },
  3: { rotateY: [0, 180, 360] },
  4: { scale: [1, 0.9, 1.12, 1] },
  5: { rotateZ: [0, 8, -8, 0], y: [0, -10, 0] },
  6: { scale: [1, 1.12, 0.96, 1.04, 1] },
};

const MysteryGiftsSection = ({ openedGiftIds, onOpenGift }) => {
  const { eyebrow, heading, subheading, items, bonusGift } = birthdayConfig.gifts;
  const [activeGift, setActiveGift] = useState(null);
  const [animatingId, setAnimatingId] = useState(null);
  const [bonusRevealed, setBonusRevealed] = useState(false);

  const allSixOpened = openedGiftIds.length >= items.length;

  const handleGiftClick = (gift) => {
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    setAnimatingId(gift.id);

    setTimeout(() => {
      setAnimatingId(null);
      onOpenGift(gift.id);
      setActiveGift(gift);
      burstNazarConfetti();
    }, 460);
  };

  const handleRevealBonus = () => {
    if (!allSixOpened) return;
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    setBonusRevealed(true);
    sideCannonsConfetti();
  };

  return (
    <section
      id="gifts"
      className="surprise-section"
      style={{
        background: 'linear-gradient(180deg, #172166 0%, #10123C 100%)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.78} patternOpacity={0.36} />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-4"
        >
          <div className="section-eyebrow justify-content-center">
            <Gift size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-3">{heading}</h2>
          <p className="section-subtitle mx-auto mb-4">{subheading}</p>

          {/* Progress Pill */}
          <div
            className="d-inline-flex align-items-center gap-2 px-4 py-2"
            style={{
              borderRadius: '999px',
              background: 'rgba(38, 60, 186, 0.35)',
              border: '1px solid rgba(233, 189, 84, 0.55)',
              color: '#E9BD54',
              fontWeight: 600,
              fontSize: '0.92rem',
            }}
          >
            <Sparkles size={16} />
            <span>
              {openedGiftIds.length} of {items.length} surprises unlocked
            </span>
          </div>
        </motion.div>

        <div className="row g-4 mt-2">
          {items.map((gift, index) => {
            const isOpened = openedGiftIds.includes(gift.id);
            const isAnimating = animatingId === gift.id;

            return (
              <div key={gift.id} className="col-12 col-sm-6 col-lg-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  animate={isAnimating ? GIFT_VARIANTS[gift.id] : {}}
                  onClick={() => handleGiftClick(gift)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleGiftClick(gift);
                  }}
                  aria-label={`${gift.label}: ${isOpened ? gift.title : 'Mystery Surprise (Tap to open)'}`}
                  className="h-100 p-4 text-center position-relative overflow-hidden d-flex flex-column align-items-center justify-content-between"
                  style={{
                    borderRadius: '24px',
                    background: gift.boxGradient,
                    border: isOpened
                      ? `1.5px solid ${gift.ribbonColor}`
                      : '1.5px solid rgba(169, 232, 241, 0.3)',
                    boxShadow: isOpened
                      ? `0 18px 45px rgba(5, 7, 26, 0.55), 0 0 24px ${gift.ribbonColor}44`
                      : '0 18px 40px rgba(5, 7, 26, 0.5)',
                    cursor: 'pointer',
                    minHeight: 240,
                  }}
                >
                  {/* Decorative Ribbon */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: '50%',
                      width: 14,
                      transform: 'translateX(-50%)',
                      background: `${gift.ribbonColor}28`,
                      pointerEvents: 'none',
                    }}
                  />

                  <div className="d-flex justify-content-between align-items-center w-100 position-relative">
                    <span
                      style={{
                        fontSize: '0.75rem',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#E9BD54',
                        fontWeight: 600,
                      }}
                    >
                      {gift.label}
                    </span>
                    {isOpened ? (
                      <CheckCircle2 size={18} color="#53D7DF" />
                    ) : (
                      <Lock size={16} color="rgba(255,255,255,0.7)" />
                    )}
                  </div>

                  <motion.div
                    animate={!isOpened ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="my-3 d-inline-flex align-items-center justify-content-center position-relative"
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: '22px',
                      background: `linear-gradient(135deg, ${gift.ribbonColor}, #FFFFFF)`,
                      color: '#10123C',
                      boxShadow: `0 0 28px ${gift.ribbonColor}66`,
                    }}
                  >
                    <Gift size={34} />
                  </motion.div>

                  <div className="position-relative">
                    <h3 className="font-display mb-1" style={{ fontSize: '1.45rem', fontWeight: 600, color: '#FFFFFF' }}>
                      {isOpened ? gift.title : 'Mystery Keepsake'}
                    </h3>
                    <span style={{ fontSize: '0.84rem', color: '#A9E8F1' }}>
                      {isOpened ? 'Opened · Tap to view again' : 'Tap to unwrap this surprise'}
                    </span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Seventh Secret Gift */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5"
        >
          <div
            className="glass-card-nazar p-4 p-md-5 text-center mx-auto"
            style={{
              maxWidth: 740,
              border: allSixOpened
                ? '1.5px solid rgba(233, 189, 84, 0.8)'
                : '1px dashed rgba(83, 215, 223, 0.38)',
              boxShadow: allSixOpened ? '0 0 42px rgba(233, 189, 84, 0.28)' : undefined,
            }}
          >
            <div
              className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: allSixOpened
                  ? 'linear-gradient(135deg, #E9BD54, #53D7DF)'
                  : 'rgba(255, 255, 255, 0.08)',
                color: allSixOpened ? '#10123C' : '#E9BD54',
              }}
            >
              {allSixOpened ? <Crown size={28} /> : <Lock size={24} />}
            </div>

            <h3 className="font-display mb-2" style={{ fontSize: '1.85rem', color: '#FFFFFF' }}>
              {allSixOpened ? bonusGift.title : 'Secret Seventh Gift Locked'}
            </h3>

            {!allSixOpened ? (
              <p className="mb-0" style={{ color: '#A9E8F1' }}>
                Open all 6 mystery gifts above ({items.length - openedGiftIds.length} remaining) to
                reveal the hidden seventh surprise.
              </p>
            ) : !bonusRevealed ? (
              <div>
                <p className="mb-3" style={{ color: '#FFF9E8' }}>
                  You unlocked every single box! Your seventh secret awaits.
                </p>
                <button type="button" onClick={handleRevealBonus} className="btn-nazar">
                  <Sparkles size={17} />
                  <span>Unlock The 7th Secret</span>
                </button>
              </div>
            ) : (
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pt-2"
                >
                  <p className="mb-2" style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#FFFFFF' }}>
                    {bonusGift.message}
                  </p>
                  <p className="font-script mb-0" style={{ fontSize: '1.6rem', color: '#E9BD54' }}>
                    {bonusGift.affirmation}
                  </p>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </motion.div>
      </div>

      <GiftContentModal gift={activeGift} onClose={() => setActiveGift(null)} />
    </section>
  );
};

export default MysteryGiftsSection;
