import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import EvilEyeMotif from '../components/EvilEyeMotif';
import birthdayConfig from '../config/birthdayConfig';

const AppreciationSection = () => {
  const { eyebrow, heading, subheading, cards } = birthdayConfig.appreciation;

  return (
    <section
      id="appreciation"
      className="surprise-section"
      style={{
        background: 'linear-gradient(180deg, #10123C 0%, #151C54 55%, #10123C 100%)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.78} patternOpacity={0.34} />

      <div className="container position-relative" style={{ zIndex: 2 }}>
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

        <div className="row g-4 justify-content-center">
          {cards.map((card, idx) => (
            <div key={card.id} className="col-12 col-md-6">
              <motion.article
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="glass-card-nazar h-100 p-4 p-lg-5 position-relative overflow-hidden"
                style={{
                  borderTop: `3px solid ${card.accent}`,
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: -24,
                    bottom: -24,
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${card.accent}2E, transparent 70%)`,
                  }}
                />

                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span
                    className="d-inline-flex align-items-center gap-1 px-3 py-1"
                    style={{
                      borderRadius: '999px',
                      background: `${card.accent}24`,
                      border: `1px solid ${card.accent}66`,
                      color: '#FFF9E8',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Star size={12} fill={card.accent} color={card.accent} />
                    {card.tag}
                  </span>

                  <span
                    className="d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      background: 'rgba(16, 18, 60, 0.75)',
                      border: `1px solid ${card.accent}`,
                    }}
                  >
                    <EvilEyeMotif size={24} />
                  </span>
                </div>

                <h3
                  className="font-display mb-2"
                  style={{ fontSize: '1.65rem', fontWeight: 600, color: '#FFFFFF' }}
                >
                  {card.title}
                </h3>

                <p
                  className="mb-0"
                  style={{ fontSize: '1.08rem', lineHeight: 1.7, color: '#A9E8F1' }}
                >
                  “{card.message}”
                </p>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppreciationSection;
