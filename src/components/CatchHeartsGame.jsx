import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti } from '../utils/celebrationEffects';
import birthdayConfig from '../config/birthdayConfig';

const TARGET_SCORE = 8;

const CatchHeartsGame = ({ rewardMessage }) => {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [won, setWon] = useState(false);

  useEffect(() => {
    if (won) return undefined;

    const spawnHeart = () => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const newHeart = {
        id,
        left: 10 + Math.random() * 78,
        top: 12 + Math.random() * 68,
        isGold: Math.random() > 0.65,
      };
      setHearts((prev) => [...prev.slice(-5), newHeart]);
    };

    spawnHeart();
    const interval = setInterval(spawnHeart, 950);
    return () => clearInterval(interval);
  }, [won]);

  const catchHeart = (id) => {
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);
    setHearts((prev) => prev.filter((h) => h.id !== id));
    setScore((prev) => {
      const next = prev + 1;
      if (next >= TARGET_SCORE) {
        setWon(true);
        soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
        burstNazarConfetti();
      }
      return next;
    });
  };

  const resetGame = () => {
    setScore(0);
    setHearts([]);
    setWon(false);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span style={{ fontWeight: 600, color: '#A9E8F1' }}>
          Hearts Caught: {score} / {TARGET_SCORE}
        </span>
        {won && (
          <button
            type="button"
            onClick={resetGame}
            className="btn btn-sm btn-nazar-outline"
            style={{ padding: '5px 14px', fontSize: '0.8rem' }}
          >
            <RotateCcw size={13} />
            <span>Play Again</span>
          </button>
        )}
      </div>

      {!won ? (
        <div
          className="position-relative overflow-hidden"
          style={{
            height: 230,
            borderRadius: '18px',
            background: 'radial-gradient(circle at 50% 40%, #263CBA, #10123C)',
            border: '1px solid rgba(83, 215, 223, 0.42)',
          }}
        >
          {hearts.map((heart) => (
            <motion.button
              key={heart.id}
              type="button"
              onClick={() => catchHeart(heart.id)}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0.9, 1.15, 1], opacity: 1, y: [0, -10, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              aria-label="Catch floating heart"
              style={{
                position: 'absolute',
                left: `${heart.left}%`,
                top: `${heart.top}%`,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 8,
                filter: heart.isGold
                  ? 'drop-shadow(0 0 12px rgba(233, 189, 84, 0.95))'
                  : 'drop-shadow(0 0 12px rgba(83, 215, 223, 0.95))',
              }}
            >
              <Heart
                size={30}
                color={heart.isGold ? '#E9BD54' : '#A9E8F1'}
                fill={heart.isGold ? '#E9BD54' : '#53D7DF'}
              />
            </motion.button>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 text-center"
          style={{
            borderRadius: '18px',
            background: 'rgba(38, 60, 186, 0.35)',
            border: '1px solid rgba(233, 189, 84, 0.55)',
          }}
        >
          <Sparkles size={28} color="#E9BD54" className="mb-2" />
          <p className="mb-0 fw-medium" style={{ color: '#FFFFFF', fontSize: '1.05rem' }}>
            {rewardMessage}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default CatchHeartsGame;
