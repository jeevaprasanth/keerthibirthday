import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Play, Film } from 'lucide-react';
import CatchHeartsGame from './CatchHeartsGame';
import EvilEyeMotif from './EvilEyeMotif';
import SpecialPhotoReveal from './SpecialPhotoReveal';
import VideoPlayerModal from './VideoPlayerModal';
import birthdayConfig from '../config/birthdayConfig';

const GiftContentModal = ({ gift, onClose }) => {
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);

  useEffect(() => {
    if (!gift) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gift, onClose]);

  if (!gift) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={gift.title}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2050,
          background: 'rgba(9, 11, 38, 0.88)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '18px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 18 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          onClick={(e) => e.stopPropagation()}
          className="p-4 p-md-5 position-relative"
          style={{
            width: '100%',
            maxWidth: 620,
            maxHeight: '90vh',
            overflowY: 'auto',
            borderRadius: '26px',
            background: 'linear-gradient(155deg, #161D59 0%, #10123C 100%)',
            color: '#FFFFFF',
            border: '2px solid rgba(83, 215, 223, 0.5)',
            boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65), 0 0 36px rgba(38, 60, 186, 0.45)',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gift surprise"
            className="btn position-absolute top-0 end-0 m-3 d-inline-flex align-items-center justify-content-center"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(169, 232, 241, 0.3)',
              color: '#FFFFFF',
            }}
          >
            <X size={18} />
          </button>

          <div className="section-eyebrow mb-2">
            <Sparkles size={14} />
            <span>{gift.label} · Unlocked</span>
          </div>

          {gift.type !== 'photo' && (
            <h3 className="font-display mb-3" style={{ fontSize: '2rem', fontWeight: 600, color: '#FFFFFF' }}>
              {gift.content.headline}
            </h3>
          )}

          {gift.type === 'wish' && (
            <div>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.75, color: '#FFF9E8' }}>
                {gift.content.message}
              </p>
              <span
                className="d-inline-block px-3 py-1 mt-2"
                style={{
                  borderRadius: '999px',
                  background: 'rgba(83, 215, 223, 0.18)',
                  border: '1px solid rgba(83, 215, 223, 0.45)',
                  color: '#53D7DF',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                }}
              >
                {gift.content.badge}
              </span>
            </div>
          )}

          {gift.type === 'photo' && (
            <SpecialPhotoReveal
              headline={gift.content.headline}
              caption={gift.content.caption}
              onClose={onClose}
            />
          )}

          {gift.type === 'notes' && (
            <div className="d-flex flex-column gap-3">
              {gift.content.notes.map((note, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.12 }}
                  className="p-3 d-flex align-items-start gap-3"
                  style={{
                    borderRadius: '14px',
                    background: 'rgba(38, 60, 186, 0.28)',
                    border: '1px solid rgba(83, 215, 223, 0.35)',
                  }}
                >
                  <EvilEyeMotif size={22} className="flex-shrink-0 mt-1" />
                  <span style={{ fontSize: '1rem', color: '#FFF9E8' }}>{note}</span>
                </motion.div>
              ))}
            </div>
          )}

          {gift.type === 'minigame' && (
            <div>
              <p className="mb-3" style={{ color: '#A9E8F1' }}>
                {gift.content.description}
              </p>
              <CatchHeartsGame rewardMessage={gift.content.rewardMessage} />
            </div>
          )}

          {gift.type === 'video' && (
            <div>
              <p className="mb-3" style={{ color: '#A9E8F1' }}>
                {gift.content.subtitle}
              </p>
              <div className="p-4 text-center position-relative overflow-hidden" style={{
                borderRadius: '18px',
                minHeight: 220,
                background: 'radial-gradient(circle at 50% 35%, #263CBA, #10123C)',
                border: '1px solid rgba(83, 215, 223, 0.42)',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Film size={28} color="#E9BD54" className="mb-3" />
                <p className="font-display mb-4" style={{ fontSize: '1.45rem', maxWidth: 440, color: '#FFF9E8' }}>
                  {gift.content.slides?.[0] || 'To someone who makes the world kinder just by being in it...'}
                </p>
                <button
                  type="button"
                  onClick={() => setVideoPlayerOpen(true)}
                  className="btn-nazar"
                  style={{ padding: '9px 22px', fontSize: '0.88rem' }}
                >
                  <Play size={15} />
                  <span>Play Tribute Reel</span>
                </button>
              </div>
            </div>
          )}

          {videoPlayerOpen && gift && gift.id === 5 && (
            <VideoPlayerModal
              onClose={() => setVideoPlayerOpen(false)}
              onVideoEnd={() => {}}
            />
          )}

          {gift.type === 'secret' && (
            <div
              className="p-4"
              style={{
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #263CBA, #10123C)',
                border: '1px solid rgba(233, 189, 84, 0.48)',
                color: '#FFFFFF',
              }}
            >
              <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#FFF9E8' }}>
                {gift.content.message}
              </p>
              <p className="font-script mb-0 text-end" style={{ fontSize: '1.7rem', color: '#E9BD54' }}>
                {gift.content.signature}
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GiftContentModal;
