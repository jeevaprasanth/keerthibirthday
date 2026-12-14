import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Mic, MicOff, RotateCcw, Sparkles, Wind } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import EvilEyeMotif from '../components/EvilEyeMotif';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import { launchFireworks, sideCannonsConfetti } from '../utils/celebrationEffects';

const MakeAWishSection = ({ onWishMade }) => {
  const { eyebrow, heading, subheading, candleCount, afterBlowMessage } =
    birthdayConfig.makeAWish;

  const [litCandles, setLitCandles] = useState(() => Array(candleCount).fill(true));
  const [micActive, setMicActive] = useState(false);
  const [micStatus, setMicStatus] = useState('');
  const [celebrated, setCelebrated] = useState(false);

  const micCleanupRef = useRef(null);

  const allBlownOut = litCandles.every((lit) => !lit);

  const triggerWishCelebration = () => {
    if (celebrated) return;
    setCelebrated(true);
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    sideCannonsConfetti();
    launchFireworks(3200);
    if (onWishMade) onWishMade();
  };

  useEffect(() => {
    if (allBlownOut && !celebrated) {
      triggerWishCelebration();
      if (micCleanupRef.current) {
        micCleanupRef.current();
        micCleanupRef.current = null;
      }
    }
  }, [allBlownOut, celebrated]);

  useEffect(() => {
    return () => {
      if (micCleanupRef.current) micCleanupRef.current();
    };
  }, []);

  const blowSingleCandle = (idx) => {
    if (!litCandles[idx]) return;
    soundEngine.playSfx('blow', birthdayConfig.media.sfx.candleBlow);
    setLitCandles((prev) => prev.map((v, i) => (i === idx ? false : v)));
  };

  const blowAllCandles = () => {
    if (allBlownOut) return;
    soundEngine.playSfx('blow', birthdayConfig.media.sfx.candleBlow);
    setLitCandles(Array(candleCount).fill(false));
  };

  const relightCandles = () => {
    setLitCandles(Array(candleCount).fill(true));
    setCelebrated(false);
    setMicStatus('');
  };

  const startMicBlowDetection = async () => {
    if (micActive) {
      if (micCleanupRef.current) {
        micCleanupRef.current();
        micCleanupRef.current = null;
      }
      setMicActive(false);
      setMicStatus('');
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone unavailable here — use Tap to Blow instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let rafId = null;

      setMicActive(true);
      setMicStatus('Blow gently toward your microphone...');

      const checkVolume = () => {
        analyser.getByteTimeDomainData(data);
        let peak = 0;
        for (let i = 0; i < data.length; i++) {
          const val = Math.abs(data[i] - 128);
          if (val > peak) peak = val;
        }
        if (peak > 42) {
          blowAllCandles();
          return;
        }
        rafId = requestAnimationFrame(checkVolume);
      };
      rafId = requestAnimationFrame(checkVolume);

      micCleanupRef.current = () => {
        if (rafId) cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
        setMicActive(false);
      };
    } catch {
      setMicStatus('Mic permission declined — tap any candle or "Tap to Blow Out Candles" below.');
      setMicActive(false);
    }
  };

  return (
    <section
      id="wish"
      className="surprise-section"
      style={{
        background: 'var(--grad-navy)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.76} patternOpacity={0.4} />

      <div className="container position-relative text-center" style={{ zIndex: 2, maxWidth: 820 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-5"
        >
          <div className="section-eyebrow justify-content-center">
            <Flame size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-3">{heading}</h2>
          <p className="section-subtitle mx-auto">{subheading}</p>
        </motion.div>

        {/* Interactive Evil Eye Birthday Cake */}
        <div
          className="glass-card-nazar mx-auto p-4 p-md-5 position-relative"
          style={{ maxWidth: 620 }}
        >
          {/* Candles Row */}
          <div
            className="d-flex justify-content-center align-items-end gap-3 gap-sm-4 mb-1"
            style={{ minHeight: 112 }}
          >
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowSingleCandle(idx)}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                className="btn p-0 border-0 bg-transparent d-flex flex-column align-items-center"
                style={{ cursor: isLit ? 'pointer' : 'default' }}
              >
                <div style={{ height: 38, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                  <AnimatePresence>
                    {isLit && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{
                          scale: [1, 1.15, 0.95, 1.1],
                          rotate: [-4, 4, -3, 2],
                          opacity: 1,
                        }}
                        exit={{ scale: 0, opacity: 0, y: -14, transition: { duration: 0.28 } }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                        style={{
                          width: 18,
                          height: 28,
                          borderRadius: '50% 50% 50% 50% / 65% 65% 35% 35%',
                          background: 'radial-gradient(circle at 50% 65%, #FFFFFF 0%, #FFF9E8 35%, #E9BD54 100%)',
                          boxShadow: '0 0 22px rgba(233, 189, 84, 0.95), 0 0 42px rgba(83, 215, 223, 0.65)',
                        }}
                      />
                    )}
                  </AnimatePresence>
                </div>
                <div
                  style={{
                    width: 16,
                    height: 64,
                    borderRadius: '6px 6px 2px 2px',
                    background:
                      idx % 2 === 0
                        ? 'repeating-linear-gradient(45deg, #53D7DF, #53D7DF 6px, #FFFFFF 6px, #FFFFFF 12px)'
                        : 'repeating-linear-gradient(45deg, #263CBA, #263CBA 6px, #E9BD54 6px, #E9BD54 12px)',
                    border: '1px solid rgba(255, 255, 255, 0.65)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
                  }}
                />
              </button>
            ))}
          </div>

          {/* Evil Eye Cake Tiers */}
          <div className="mx-auto" style={{ maxWidth: 340 }}>
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                height: 54,
                width: '78%',
                margin: '0 auto',
                borderRadius: '18px 18px 8px 8px',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #A9E8F1 100%)',
                borderBottom: '4px solid #53D7DF',
                boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
              }}
            >
              <EvilEyeMotif size={26} />
            </div>
            <div
              style={{
                height: 76,
                width: '100%',
                borderRadius: '20px 20px 14px 14px',
                background: 'linear-gradient(135deg, #263CBA 0%, #425BE8 100%)',
                borderTop: '5px solid #E9BD54',
                boxShadow: '0 16px 35px rgba(5,7,26,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="font-script" style={{ fontSize: '1.6rem', color: '#FFFFFF' }}>
                Happy Birthday {birthdayConfig.recipientName}
              </span>
            </div>
            <div
              style={{
                height: 14,
                width: '110%',
                marginLeft: '-5%',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #E9BD54, #FFF9E8, #E9BD54)',
                opacity: 0.9,
              }}
            />
          </div>

          {/* Controls / Post-Wish Message */}
          <div className="mt-4 pt-3">
            <AnimatePresence mode="wait">
              {!allBlownOut ? (
                <motion.div key="blow-controls" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <button type="button" onClick={blowAllCandles} className="btn-nazar">
                      <Wind size={17} />
                      <span>Tap to Blow Out Candles</span>
                    </button>

                    <button
                      type="button"
                      onClick={startMicBlowDetection}
                      className="btn-nazar-outline"
                      style={{
                        padding: '10px 20px',
                        fontSize: '0.88rem',
                        borderColor: micActive ? '#E9BD54' : undefined,
                      }}
                    >
                      {micActive ? <MicOff size={16} /> : <Mic size={16} />}
                      <span>{micActive ? 'Stop Mic' : 'Blow via Mic (Optional)'}</span>
                    </button>
                  </div>
                  {micStatus && (
                    <p className="mt-3 mb-0" style={{ fontSize: '0.86rem', color: '#A9E8F1' }}>
                      {micStatus}
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="wish-granted"
                  initial={{ opacity: 0, y: 14, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="py-2"
                >
                  <div className="d-inline-flex align-items-center gap-2 mb-2" style={{ color: '#E9BD54' }}>
                    <Sparkles size={18} />
                    <span className="text-uppercase" style={{ fontSize: '0.78rem', letterSpacing: '0.18em' }}>
                      Wish Sent To The Stars
                    </span>
                  </div>
                  <h3 className="font-display mb-3" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', color: '#53D7DF' }}>
                    {afterBlowMessage}
                  </h3>
                  <button
                    type="button"
                    onClick={relightCandles}
                    className="btn-nazar-outline"
                    style={{ padding: '8px 18px', fontSize: '0.86rem' }}
                  >
                    <RotateCcw size={14} />
                    <span>Relight Candles</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MakeAWishSection;
