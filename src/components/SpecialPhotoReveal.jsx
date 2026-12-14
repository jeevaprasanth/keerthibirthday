import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ImageOff } from 'lucide-react';
import EvilEyeMotif from './EvilEyeMotif';
import { giftTwoPhoto } from '../config/birthdayConfig';

const SpecialPhotoReveal = ({ headline, caption, onClose }) => {
  // 'opening' -> 'revealed'
  const [stage, setStage] = useState('opening');
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: `sp-part-${i}`,
        left: `${(i * 19 + 8) % 92}%`,
        top: `${(i * 23 + 12) % 86}%`,
        size: 5 + (i % 3) * 3,
        isGold: i % 2 === 0,
        duration: 3.2 + (i % 4) * 0.7,
        delay: (i % 5) * 0.25,
      })),
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage('revealed');
    }, 950);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!fullscreen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [fullscreen]);

  return (
    <div className="position-relative text-center">
      {/* Subtle floating turquoise & gold particles */}
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden"
        style={{ pointerEvents: 'none', zIndex: 0 }}
      >
        {particles.map((p) => (
          <motion.span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: p.isGold ? '#E9BD54' : '#53D7DF',
              boxShadow: p.isGold
                ? '0 0 12px rgba(233, 189, 84, 0.9)'
                : '0 0 12px rgba(83, 215, 223, 0.9)',
            }}
            animate={{ y: [0, -16, 0], opacity: [0.25, 0.85, 0.25] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="position-relative" style={{ zIndex: 2 }}>
        <h3
          className="font-display mb-3"
          style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.25rem)', fontWeight: 600, color: '#FFFFFF' }}
        >
          {headline}
        </h3>

        <AnimatePresence mode="wait">
          {stage === 'opening' ? (
            <motion.div
              key="gift2-box-opening"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.35 } }}
              className="py-5 d-flex flex-column align-items-center justify-content-center"
              style={{ minHeight: 260 }}
            >
              <div className="position-relative" style={{ width: 150, height: 138 }}>
                {/* Turquoise & Gold Glow */}
                <motion.div
                  animate={{ scale: [0.9, 1.85], opacity: [0.45, 0.95, 0.2] }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    inset: 6,
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle, rgba(233,189,84,0.85) 0%, rgba(83,215,223,0.55) 55%, transparent 75%)',
                    filter: 'blur(16px)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Gift Box Lid lifting */}
                <motion.div
                  initial={{ y: 0, rotate: 0, opacity: 1 }}
                  animate={{ y: -44, rotate: -14, opacity: 0 }}
                  transition={{ delay: 0.22, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'relative',
                    width: 138,
                    height: 32,
                    margin: '0 auto',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #425BE8, #263CBA)',
                    border: '2px solid #E9BD54',
                    zIndex: 3,
                  }}
                />

                {/* Gift Box Base */}
                <motion.div
                  animate={{ scale: [1, 1.06, 0.97] }}
                  transition={{ duration: 0.85 }}
                  style={{
                    position: 'relative',
                    width: 124,
                    height: 92,
                    margin: '-4px auto 0',
                    borderRadius: '0 0 16px 16px',
                    background: 'linear-gradient(155deg, #263CBA 0%, #10123C 100%)',
                    border: '2px solid rgba(83, 215, 223, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      width: 16,
                      background: 'linear-gradient(180deg, #E9BD54, rgba(83,215,223,0.85))',
                    }}
                  />
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <EvilEyeMotif size={38} glow />
                  </div>
                </motion.div>
              </div>
              <p className="mt-3 mb-0" style={{ color: '#E9BD54', fontSize: '0.95rem', fontWeight: 500 }}>
                Unwrapping your special photo... ✨
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="gift2-photo-revealed"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Premium Evil Eye Frame preserving aspect ratio with object-fit: contain */}
              <div
                className="position-relative overflow-hidden mx-auto mb-3"
                style={{
                  borderRadius: '20px',
                  padding: '8px',
                  background:
                    'linear-gradient(135deg, rgba(83,215,223,0.45), rgba(38,60,186,0.55), rgba(233,189,84,0.5))',
                  boxShadow:
                    '0 18px 46px rgba(5, 7, 26, 0.65), 0 0 28px rgba(83, 215, 223, 0.28)',
                }}
              >
                <div
                  className="position-relative overflow-hidden d-flex align-items-center justify-content-center"
                  style={{
                    borderRadius: '14px',
                    backgroundColor: '#10123C',
                    minHeight: 220,
                    maxHeight: '56vh',
                    cursor: imgError ? 'default' : 'pointer',
                  }}
                  onClick={() => !imgError && setFullscreen(true)}
                  role={imgError ? undefined : 'button'}
                  tabIndex={imgError ? undefined : 0}
                  onKeyDown={(e) => {
                    if (!imgError && (e.key === 'Enter' || e.key === ' ')) setFullscreen(true);
                  }}
                  aria-label="View special photo in full screen"
                >
                  {!imgLoaded && !imgError && (
                    <motion.div
                      animate={{ opacity: [0.35, 0.75, 0.35] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="position-absolute d-flex align-items-center justify-content-center"
                      style={{ inset: 0, color: '#A9E8F1', fontSize: '0.9rem' }}
                    >
                      Loading memory...
                    </motion.div>
                  )}

                  {!imgError ? (
                    <>
                      <img
                        src={giftTwoPhoto}
                        alt={headline}
                        onLoad={() => setImgLoaded(true)}
                        onError={() => {
                          setImgError(true);
                          setImgLoaded(true);
                        }}
                        style={{
                          width: '100%',
                          maxHeight: '54vh',
                          objectFit: 'contain',
                          display: 'block',
                          opacity: imgLoaded ? 1 : 0,
                          transition: 'opacity 0.5s ease',
                        }}
                      />
                      <span
                        className="position-absolute bottom-0 end-0 m-2 px-2 py-1 d-inline-flex align-items-center gap-1"
                        style={{
                          borderRadius: '999px',
                          background: 'rgba(16, 18, 60, 0.82)',
                          border: '1px solid rgba(83, 215, 223, 0.5)',
                          color: '#FFFFFF',
                          fontSize: '0.74rem',
                        }}
                      >
                        <Maximize2 size={12} />
                        <span>Full Screen</span>
                      </span>
                    </>
                  ) : (
                    <div className="p-4 text-center" style={{ color: '#A9E8F1' }}>
                      <ImageOff size={32} className="mb-2" color="#E9BD54" />
                      <p className="mb-0" style={{ fontSize: '0.95rem' }}>
                        Unable to load special photo at <code>{giftTwoPhoto}</code>.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <p
                className="mb-4 mx-auto"
                style={{
                  color: '#FFF9E8',
                  fontSize: '1.02rem',
                  lineHeight: 1.7,
                  maxWidth: 490,
                }}
              >
                {caption}
              </p>

              <div className="d-flex flex-wrap justify-content-center gap-2">
                {!imgError && (
                  <button
                    type="button"
                    onClick={() => setFullscreen(true)}
                    className="btn-nazar-outline"
                    style={{ padding: '10px 20px', fontSize: '0.88rem' }}
                  >
                    <Maximize2 size={15} />
                    <span>View Full Screen</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="btn-nazar"
                  style={{ padding: '10px 24px', fontSize: '0.9rem' }}
                >
                  <span>Close &amp; Back to Gifts</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Full-Screen Special Photo Lightbox */}
      <AnimatePresence>
        {fullscreen && !imgError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Special photo full screen view"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2200,
              background: 'rgba(9, 11, 38, 0.96)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Exit full screen view"
              className="btn position-absolute top-0 end-0 m-3 m-md-4 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'rgba(38, 60, 186, 0.5)',
                color: '#FFFFFF',
                border: '1px solid rgba(83, 215, 223, 0.55)',
                zIndex: 5,
              }}
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="text-center"
              style={{ maxWidth: 920, width: '100%' }}
            >
              <img
                src={giftTwoPhoto}
                alt={headline}
                style={{
                  width: '100%',
                  maxHeight: '82vh',
                  objectFit: 'contain',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(233, 189, 84, 0.55)',
                  background: '#10123C',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SpecialPhotoReveal;
