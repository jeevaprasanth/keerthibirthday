import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import birthdayConfig from './config/birthdayConfig';
import { soundEngine } from './utils/soundEngine';
import { burstNazarConfetti } from './utils/celebrationEffects';

import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import FloatingNavbar from './components/FloatingNavbar';
import TreatQuestion from './components/TreatQuestion';
import InvitationScreen from './components/InvitationScreen';

import GrandRevealSection from './sections/GrandRevealSection';
import AppreciationSection from './sections/AppreciationSection';
import MemoriesGallerySection from './sections/MemoriesGallerySection';

const LetterSection = lazy(() => import('./sections/LetterSection'));
const MysteryGiftsSection = lazy(() => import('./sections/MysteryGiftsSection'));
const FunQuizSection = lazy(() => import('./sections/FunQuizSection'));
const MakeAWishSection = lazy(() => import('./sections/MakeAWishSection'));
const HappinessBoxSection = lazy(() => import('./sections/HappinessBoxSection'));
const FinalSurpriseSection = lazy(() => import('./sections/FinalSurpriseSection'));

const TOTAL_MILESTONES = 10; // Letter + 6 Gifts + Quiz + Wish + Final Surprise

function App() {
  const [isLoading, setIsLoading] = useState(true);
  // Flow stages: 'treat' -> 'invitation' -> 'experience'
  const [stage, setStage] = useState('treat');

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);

  // Surprise Progress Tracking
  const [openedGiftIds, setOpenedGiftIds] = useState([]);
  const [letterOpened, setLetterOpened] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [finalRevealed, setFinalRevealed] = useState(false);

  const [easterEggVisible, setEasterEggVisible] = useState(false);

  useEffect(() => {
    document.title = birthdayConfig.projectTitle;
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => {
      clearTimeout(timer);
      soundEngine.dispose();
    };
  }, []);

  const surprisesUnlocked =
    openedGiftIds.length +
    (letterOpened ? 1 : 0) +
    (quizCompleted ? 1 : 0) +
    (wishMade ? 1 : 0) +
    (finalRevealed ? 1 : 0);

  const handleToggleMusic = () => {
    const playing = soundEngine.toggleMusic(birthdayConfig.media.musicPath);
    setIsMusicPlaying(playing);
  };

  const handleToggleMusicMute = () => {
    const next = !isMusicMuted;
    setIsMusicMuted(next);
    soundEngine.setMusicMuted(next);
  };

  const handleToggleSfxMute = () => {
    const next = !isSfxMuted;
    setIsSfxMuted(next);
    soundEngine.setSfxMuted(next);
  };

  const handleOpenGift = (giftId) => {
    setOpenedGiftIds((prev) => (prev.includes(giftId) ? prev : [...prev, giftId]));
  };

  const handleTriggerEasterEgg = () => {
    soundEngine.playSfx('celebration', birthdayConfig.media.sfx.celebration);
    burstNazarConfetti();
    setEasterEggVisible(true);
  };

  const handleReplay = () => {
    soundEngine.pauseMusic();
    setIsMusicPlaying(false);
    setOpenedGiftIds([]);
    setLetterOpened(false);
    setQuizCompleted(false);
    setWishMade(false);
    setFinalRevealed(false);
    setStage('treat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <CustomCursor />

      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {!isLoading && (
        <AnimatePresence mode="wait">
          {stage === 'treat' && (
            <TreatQuestion
              key="treat-screen"
              onUnlocked={() => {
                setStage('invitation');
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          {stage === 'invitation' && (
            <InvitationScreen
              key="invitation-screen"
              onComplete={() => {
                setStage('experience');
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          {stage === 'experience' && (
            <motion.div
              key="birthday-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <FloatingNavbar
                isMusicPlaying={isMusicPlaying}
                onToggleMusic={handleToggleMusic}
                isMusicMuted={isMusicMuted}
                onToggleMusicMute={handleToggleMusicMute}
                isSfxMuted={isSfxMuted}
                onToggleSfxMute={handleToggleSfxMute}
                surprisesUnlocked={surprisesUnlocked}
                totalSurprises={TOTAL_MILESTONES}
                onRestart={handleReplay}
                onEasterEgg={handleTriggerEasterEgg}
              />

              <main>
                <GrandRevealSection
                  isMusicPlaying={isMusicPlaying}
                  onToggleMusic={handleToggleMusic}
                  isMusicMuted={isMusicMuted}
                  onToggleMusicMute={handleToggleMusicMute}
                />

                <AppreciationSection />

                <MemoriesGallerySection />

                <Suspense
                  fallback={
                    <div className="py-5 text-center" style={{ color: '#A9E8F1', background: '#10123C' }}>
                      Loading surprises...
                    </div>
                  }
                >
                  <LetterSection onLetterOpened={() => setLetterOpened(true)} />

                  <MysteryGiftsSection
                    openedGiftIds={openedGiftIds}
                    onOpenGift={handleOpenGift}
                  />

                  <FunQuizSection onQuizComplete={() => setQuizCompleted(true)} />

                  <MakeAWishSection onWishMade={() => setWishMade(true)} />

                  <HappinessBoxSection />

                  <FinalSurpriseSection
                    onFinalSurpriseRevealed={() => setFinalRevealed(true)}
                    onReplay={handleReplay}
                  />
                </Suspense>
              </main>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Secret Easter Egg Toast */}
      <AnimatePresence>
        {easterEggVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            role="status"
            style={{
              position: 'fixed',
              bottom: 20,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 2100,
              width: 'min(460px, calc(100% - 28px))',
              background: 'rgba(16, 18, 60, 0.96)',
              color: '#FFFFFF',
              border: '1px solid rgba(233, 189, 84, 0.72)',
              borderRadius: '18px',
              padding: '14px 18px',
              boxShadow: '0 18px 45px rgba(5, 7, 26, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div className="d-flex align-items-center gap-2">
              <Sparkles size={18} color="#E9BD54" className="flex-shrink-0" />
              <span style={{ fontSize: '0.9rem', color: '#FFF9E8' }}>{birthdayConfig.easterEgg.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setEasterEggVisible(false)}
              aria-label="Dismiss easter egg message"
              className="btn btn-sm p-1 border-0 text-light"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
