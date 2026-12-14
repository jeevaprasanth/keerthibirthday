import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Sparkles, CheckCircle2, ArrowRight, RotateCcw, Award } from 'lucide-react';
import EvilEyeBackground from '../components/EvilEyeBackground';
import birthdayConfig from '../config/birthdayConfig';
import { soundEngine } from '../utils/soundEngine';
import { burstNazarConfetti, sideCannonsConfetti } from '../utils/celebrationEffects';

const FunQuizSection = ({ onQuizComplete }) => {
  const { eyebrow, heading, subheading, questions, bonusSurprise } = birthdayConfig.quiz;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [bonusOpened, setBonusOpened] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    soundEngine.playSfx('chime', birthdayConfig.media.sfx.chime);

    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsCompleted(true);
      soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
      sideCannonsConfetti();
      if (onQuizComplete) onQuizComplete();
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsCompleted(false);
    setBonusOpened(false);
  };

  return (
    <section
      id="quiz"
      className="surprise-section"
      style={{
        background: 'linear-gradient(180deg, #10123C 0%, #182369 50%, #10123C 100%)',
        color: '#FFFFFF',
      }}
    >
      <EvilEyeBackground overlayOpacity={0.78} patternOpacity={0.35} />

      <div className="container position-relative" style={{ zIndex: 2, maxWidth: 780 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-5"
        >
          <div className="section-eyebrow justify-content-center">
            <HelpCircle size={14} />
            <span>{eyebrow}</span>
          </div>
          <h2 className="section-title mb-3">{heading}</h2>
          <p className="section-subtitle mx-auto">{subheading}</p>
        </motion.div>

        <div className="glass-card-nazar p-4 p-md-5">
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#E9BD54' }}>
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#A9E8F1' }}>
                    Score: {score}
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="mb-4 overflow-hidden"
                  style={{ height: 7, borderRadius: '999px', background: 'rgba(255, 255, 255, 0.12)' }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #263CBA, #53D7DF, #E9BD54)',
                      borderRadius: '999px',
                    }}
                  />
                </div>

                <h3
                  className="font-display mb-4"
                  style={{ fontSize: 'clamp(1.45rem, 2.8vw, 1.9rem)', fontWeight: 600, color: '#FFFFFF' }}
                >
                  {currentQuestion.question}
                </h3>

                <div className="d-flex flex-column gap-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isIdeal = idx === currentQuestion.correctIndex;
                    let borderColor = 'rgba(169, 232, 241, 0.25)';
                    let bg = 'rgba(16, 18, 60, 0.65)';

                    if (selectedOption !== null) {
                      if (isSelected && isIdeal) {
                        borderColor = '#E9BD54';
                        bg = 'rgba(38, 60, 186, 0.55)';
                      } else if (isSelected) {
                        borderColor = '#53D7DF';
                        bg = 'rgba(66, 91, 232, 0.42)';
                      } else if (isIdeal) {
                        borderColor = 'rgba(233, 189, 84, 0.65)';
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        whileHover={selectedOption === null ? { x: 5 } : {}}
                        whileTap={selectedOption === null ? { scale: 0.99 } : {}}
                        className="text-start p-3 d-flex align-items-center justify-content-between"
                        style={{
                          borderRadius: '16px',
                          border: `1.5px solid ${borderColor}`,
                          background: bg,
                          color: '#FFFFFF',
                          fontWeight: isSelected ? 600 : 500,
                          cursor: selectedOption === null ? 'pointer' : 'default',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <span>{option}</span>
                        {selectedOption !== null && isSelected && (
                          <CheckCircle2 size={18} color="#53D7DF" className="flex-shrink-0 ms-2" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Feedback & Next */}
                <AnimatePresence>
                  {selectedOption !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 pt-3 border-top border-light border-opacity-10 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3"
                    >
                      <p className="mb-0 fw-medium" style={{ color: '#53D7DF', fontSize: '0.96rem' }}>
                        {currentQuestion.feedback}
                      </p>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="btn-nazar flex-shrink-0"
                        style={{ padding: '10px 22px', fontSize: '0.9rem' }}
                      >
                        <span>{currentIndex + 1 === questions.length ? 'Finish Quiz' : 'Next'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-complete"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-2"
              >
                <div
                  className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #263CBA, #53D7DF)',
                    border: '2px solid #E9BD54',
                    color: '#FFFFFF',
                  }}
                >
                  <Award size={32} />
                </div>

                <h3 className="font-display mb-2" style={{ fontSize: '2.1rem', color: '#FFFFFF' }}>
                  Quiz Complete!
                </h3>
                <p className="mb-4" style={{ color: '#A9E8F1', fontSize: '1.08rem' }}>
                  You scored <strong>{score}</strong> out of <strong>{questions.length}</strong> —
                  and 100% in radiating birthday magic! ✨
                </p>

                {!bonusOpened ? (
                  <div className="mb-4">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
                        burstNazarConfetti();
                        setBonusOpened(true);
                      }}
                      className="btn-nazar"
                    >
                      <Sparkles size={17} />
                      <span>Reveal Your Bonus Quiz Surprise</span>
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 mb-4 text-center"
                    style={{
                      borderRadius: '20px',
                      background: 'linear-gradient(135deg, #263CBA, #10123C)',
                      color: '#FFFFFF',
                      border: '1.5px solid rgba(233, 189, 84, 0.65)',
                    }}
                  >
                    <h4 className="font-display mb-2" style={{ color: '#E9BD54', fontSize: '1.55rem' }}>
                      {bonusSurprise.title}
                    </h4>
                    <p className="mb-0" style={{ color: '#FFF9E8', lineHeight: 1.7 }}>
                      {bonusSurprise.message}
                    </p>
                  </motion.div>
                )}

                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="btn-nazar-outline"
                  style={{ padding: '9px 20px', fontSize: '0.88rem' }}
                >
                  <RotateCcw size={14} />
                  <span>Play Quiz Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default FunQuizSection;
