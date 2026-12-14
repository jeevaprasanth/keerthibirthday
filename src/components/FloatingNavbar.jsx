import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Music,
  Pause,
  Play,
  Sparkles,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import KSLogo from './KSLogo';
import birthdayConfig from '../config/birthdayConfig';

const NAV_ITEMS = [
  { id: 'hero', label: 'Reveal' },
  { id: 'appreciation', label: 'About You' },
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'gifts', label: 'Gifts' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'wish', label: 'Wish' },
  { id: 'happiness', label: 'Happiness' },
  { id: 'finale', label: 'Finale' },
];

const FloatingNavbar = ({
  isMusicPlaying,
  onToggleMusic,
  isMusicMuted,
  onToggleMusicMute,
  isSfxMuted,
  onToggleSfxMute,
  surprisesUnlocked,
  totalSurprises,
  onRestart,
  onEasterEgg,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 14,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(1160px, calc(100% - 24px))',
        zIndex: 1030,
      }}
    >
      <nav
        aria-label="Birthday sections navigation"
        className="d-flex align-items-center justify-content-between px-3 py-2"
        style={{
          background: 'rgba(16, 18, 60, 0.84)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(83, 215, 223, 0.32)',
          borderRadius: '9999px',
          boxShadow: '0 14px 36px rgba(5, 7, 26, 0.55)',
          color: '#FFFFFF',
        }}
      >
        {/* Brand KS Logo + Easter Egg Double Click */}
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          onDoubleClick={onEasterEgg}
          title={birthdayConfig.easterEgg.triggerHint}
          className="btn p-0 border-0 bg-transparent d-flex align-items-center gap-2 text-start"
          style={{ color: '#FFFFFF' }}
        >
          <KSLogo size={32} variant="default" />
          <span className="font-display fw-semibold d-none d-sm-inline" style={{ fontSize: '1.15rem' }}>
            {birthdayConfig.recipientName}
          </span>
        </button>

        {/* Desktop Links */}
        <div className="d-none d-lg-flex align-items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="btn btn-sm border-0 px-2 py-1"
              style={{
                color: '#FFF9E8',
                fontSize: '0.82rem',
                fontWeight: 500,
                borderRadius: '999px',
                background: 'transparent',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Controls & Progress */}
        <div className="d-flex align-items-center gap-2">
          <span
            className="d-none d-md-inline-flex align-items-center gap-1 px-2 py-1"
            style={{
              fontSize: '0.76rem',
              borderRadius: '999px',
              background: 'rgba(233, 189, 84, 0.16)',
              border: '1px solid rgba(233, 189, 84, 0.45)',
              color: '#E9BD54',
            }}
            title="Surprises unlocked across sections"
          >
            <Sparkles size={13} />
            {surprisesUnlocked}/{totalSurprises}
          </span>

          <button
            type="button"
            onClick={onToggleMusic}
            className="btn btn-sm d-inline-flex align-items-center gap-1"
            aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
            title={isMusicPlaying ? 'Pause music' : 'Play music'}
            style={{
              borderRadius: '999px',
              background: 'rgba(38, 60, 186, 0.55)',
              color: '#FFFFFF',
              border: '1px solid rgba(83, 215, 223, 0.42)',
              fontSize: '0.78rem',
            }}
          >
            <Music size={14} />
            {isMusicPlaying ? <Pause size={13} /> : <Play size={13} />}
          </button>

          <button
            type="button"
            onClick={onToggleMusicMute}
            className="btn btn-sm d-inline-flex align-items-center justify-content-center"
            aria-label={isMusicMuted ? 'Unmute music' : 'Mute music'}
            title={isMusicMuted ? 'Unmute music' : 'Mute music'}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              color: isMusicMuted ? '#E9BD54' : '#FFFFFF',
              border: '1px solid rgba(169, 232, 241, 0.22)',
            }}
          >
            {isMusicMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          <button
            type="button"
            onClick={onToggleSfxMute}
            className="btn btn-sm d-none d-sm-inline-flex align-items-center px-2"
            aria-label={isSfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={isSfxMuted ? 'Sound effects muted' : 'Sound effects on'}
            style={{
              borderRadius: '999px',
              background: isSfxMuted ? 'rgba(233, 189, 84, 0.2)' : 'rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              border: '1px solid rgba(169, 232, 241, 0.22)',
              fontSize: '0.72rem',
            }}
          >
            SFX {isSfxMuted ? 'Off' : 'On'}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="btn btn-sm d-none d-sm-inline-flex align-items-center justify-content-center"
            aria-label="Restart birthday experience"
            title="Restart experience"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#FFFFFF',
              border: '1px solid rgba(169, 232, 241, 0.22)',
            }}
          >
            <RotateCcw size={14} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-sm d-lg-none d-inline-flex align-items-center justify-content-center"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'rgba(38, 60, 186, 0.5)',
              color: '#FFFFFF',
              border: '1px solid rgba(83, 215, 223, 0.35)',
            }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="mt-2 p-3 d-lg-none"
          style={{
            background: 'rgba(16, 18, 60, 0.96)',
            backdropFilter: 'blur(18px)',
            borderRadius: '20px',
            border: '1px solid rgba(83, 215, 223, 0.32)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
          }}
        >
          <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="btn btn-sm"
                style={{
                  borderRadius: '999px',
                  background: 'rgba(38, 60, 186, 0.42)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(83, 215, 223, 0.3)',
                  fontSize: '0.82rem',
                  padding: '6px 14px',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="d-flex justify-content-between align-items-center pt-2 border-top border-light border-opacity-10">
            <span style={{ color: '#E9BD54', fontSize: '0.82rem' }}>
              Surprises Unlocked: {surprisesUnlocked}/{totalSurprises}
            </span>
            <div className="d-flex gap-2">
              <button
                type="button"
                onClick={onToggleSfxMute}
                className="btn btn-sm"
                style={{
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  fontSize: '0.78rem',
                }}
              >
                SFX {isSfxMuted ? 'Off' : 'On'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRestart();
                }}
                className="btn btn-sm"
                style={{
                  borderRadius: '999px',
                  background: 'rgba(66, 91, 232, 0.4)',
                  color: '#FFFFFF',
                  fontSize: '0.78rem',
                }}
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default FloatingNavbar;
