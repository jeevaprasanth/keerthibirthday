import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import KSLogo from './KSLogo';
import birthdayConfig from '../config/birthdayConfig';

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'radial-gradient(circle at 50% 40%, #202C7A 0%, #10123C 75%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        padding: '24px',
        textAlign: 'center',
      }}
      role="status"
      aria-label="Loading birthday surprise"
    >
      <KSLogo size={86} variant="default" />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display mb-2"
        style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', letterSpacing: '0.04em' }}
      >
        Preparing a Surprise for {birthdayConfig.recipientName}
      </motion.p>

      <div className="d-flex align-items-center gap-2" style={{ color: '#E9BD54', fontSize: '0.9rem' }}>
        <Sparkles size={16} />
        <span>Gathering good vibes & golden wishes...</span>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
