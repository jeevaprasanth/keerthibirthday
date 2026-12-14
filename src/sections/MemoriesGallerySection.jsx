import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import birthdayConfig, { memoryPhotos } from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';

const MemoriesGallerySection = () => {
  const { eyebrow, heading, subheading } = birthdayConfig.gallery;
  const photos = memoryPhotos;

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [loadedIds, setLoadedIds] = useState({});
  const touchStartXRef = useRef(null);

  const openLightbox = (index) => {
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    setSelectedIndex(index);
  };

  const closeLightbox = () => setSelectedIndex(null);

  const goPrev = (e) => {
    if (e) e.stopPropagation();
    if (!photos.length) return;
    setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const goNext = (e) => {
    if (e) e.stopPropagation();
    if (!photos.length) return;
    setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length === 1) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !e.changedTouches || !e.changedTouches.length) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX > 0) {
      goPrev();
    } else {
      goNext();
    }
  };

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, photos.length]);

  return (
    <section
      id="memories"
      className="surprise-section"
      style={{
        background: 'linear-gradient(180deg, #10123C 0%, #172060 52%, #10123C 100%)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.76} patternOpacity={0.38} />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-5"
        >
          <div className="section-eyebrow justify-content-center">
            <Camera size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-3">{heading}</h2>
          <p className="section-subtitle mx-auto">{subheading}</p>
        </motion.div>

        <div className="row g-4">
          {photos.map((photo, index) => {
            const isLoaded = Boolean(loadedIds[photo.id]);
            return (
              <div key={photo.id} className="col-12 col-sm-6 col-lg-4">
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                  className="h-100"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openLightbox(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') openLightbox(index);
                    }}
                    aria-label={`Open ${photo.caption || 'memory photo'} in full screen`}
                    className="glass-card-nazar h-100 overflow-hidden d-flex flex-column"
                    style={{
                      cursor: 'pointer',
                      borderRadius: '22px',
                      border: '1.5px solid rgba(83, 215, 223, 0.32)',
                      boxShadow: '0 18px 45px rgba(5, 7, 26, 0.55), 0 0 22px rgba(66, 91, 232, 0.22)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                  >
                    <div
                      className="position-relative overflow-hidden m-2 mb-0"
                      style={{
                        aspectRatio: '4 / 5',
                        borderRadius: '18px',
                        backgroundColor: '#10123C',
                        border: '1px solid rgba(233, 189, 84, 0.28)',
                      }}
                    >
                      <motion.img
                        src={photo.src}
                        alt={photo.caption || 'A Beautiful Memory'}
                        loading="lazy"
                        onLoad={() => setLoadedIds((prev) => ({ ...prev, [photo.id]: true }))}
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center top',
                          display: 'block',
                          opacity: isLoaded ? 1 : 0.35,
                          transition: 'opacity 0.45s ease',
                        }}
                      />
                      <div
                        className="position-absolute top-0 end-0 m-3 d-inline-flex align-items-center justify-content-center"
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: 'rgba(16, 18, 60, 0.82)',
                          border: '1px solid rgba(83, 215, 223, 0.5)',
                          color: '#FFFFFF',
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        <ZoomIn size={16} />
                      </div>
                    </div>

                    <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between text-center">
                      <div>
                        <h3
                          className="font-display mb-0"
                          style={{ fontSize: '1.38rem', fontWeight: 600, color: '#FFFFFF' }}
                        >
                          {photo.caption}
                        </h3>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox with Mobile Swipe + Keyboard Support */}
      <AnimatePresence>
        {selectedIndex !== null && photos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label={photos[selectedIndex].caption || 'Memory Photo'}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(9, 11, 38, 0.95)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="btn position-absolute top-0 end-0 m-3 m-md-4 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'rgba(38, 60, 186, 0.48)',
                color: '#FFFFFF',
                border: '1px solid rgba(83, 215, 223, 0.55)',
                zIndex: 5,
              }}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous memory"
              className="btn position-absolute start-0 ms-2 ms-md-4 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: 'rgba(38, 60, 186, 0.48)',
                color: '#FFFFFF',
                border: '1px solid rgba(83, 215, 223, 0.55)',
                zIndex: 5,
              }}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={photos[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="text-center"
              style={{ maxWidth: 900, width: '100%' }}
            >
              <div
                className="overflow-hidden mx-auto mb-3"
                style={{
                  borderRadius: '20px',
                  border: '1.5px solid rgba(83, 215, 223, 0.5)',
                  boxShadow: '0 26px 65px rgba(0, 0, 0, 0.65)',
                  maxHeight: '76vh',
                  background: '#10123C',
                }}
              >
                <img
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].caption || 'Memory Photo'}
                  style={{
                    width: '100%',
                    maxHeight: '76vh',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>

              <h3 className="font-display mb-1" style={{ color: '#FFFFFF', fontSize: '1.75rem' }}>
                {photos[selectedIndex].caption}
              </h3>
              <span style={{ color: '#E9BD54', fontSize: '0.84rem' }}>
                {selectedIndex + 1} of {photos.length} · Swipe or use arrow keys
              </span>
            </motion.div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next memory"
              className="btn position-absolute end-0 me-2 me-md-4 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: 'rgba(38, 60, 186, 0.48)',
                color: '#FFFFFF',
                border: '1px solid rgba(83, 215, 223, 0.55)',
                zIndex: 5,
              }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MemoriesGallerySection;
