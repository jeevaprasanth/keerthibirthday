import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Volume2, Volume1, VolumeX, Maximize, Minimize, RefreshCw, Heart, Star, SkipBack, SkipForward } from 'lucide-react';

const VIDEO_CONFIG = {
  primary: { src: '/videos/keerthanabirthday.mp4', poster: '/videos/reel-poster.jpg', title: 'A Birthday Reel For Keerthana' },
  secondary: { src: '/videos/special-message.mp4', title: 'One More Message For You ❤️' },
};

const formatTime = (s) => { if (!s || isNaN(s)) return '0:00'; const m = Math.floor(s / 60); const sec = Math.floor(s % 60); return `${m}:${sec.toString().padStart(2, '0')}`; };

export default function VideoPlayerModal({ onClose, autoPlay = true, onVideoEnd }) {
  const [isOpen, setIsOpen] = useState(true);
  const [currentVideo, setCurrentVideo] = useState(VIDEO_CONFIG.primary.src);
  const [currentPoster, setCurrentPoster] = useState(VIDEO_CONFIG.primary.poster);
  const [currentTitle, setCurrentTitle] = useState(VIDEO_CONFIG.primary.title);
  const [showSecondVideo, setShowSecondVideo] = useState(false);
  const [showEndMessage, setShowEndMessage] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef(null);
  const controlsTimerRef = useRef(null);
  const rafRef = useRef(null);
  const hasSecondVideo = !!VIDEO_CONFIG.secondary.src;

  useEffect(() => {
    return () => {
      if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = ''; videoRef.current.load(); }
      if (controlsTimerRef.current) clearInterval(controlsTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      document.body.style.overflow = ''; document.documentElement.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (isOpen) { document.body.style.overflow = 'hidden'; document.documentElement.style.overflow = 'hidden'; }
    return () => { document.body.style.overflow = ''; document.documentElement.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => { if (e.key === 'Escape') closePlayer(); if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey) toggleFullscreen(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isPlaying || !videoRef.current) return undefined;
    const tick = () => { const v = videoRef.current; if (v) { setCurrentTime(v.currentTime); setDuration(v.duration); } rafRef.current = requestAnimationFrame(tick); };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [isPlaying]);

  const closePlayer = () => {
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = ''; videoRef.current.load(); }
    setIsPlaying(false); setShowEndMessage(false); setShowSecondVideo(false);
    setCurrentVideo(VIDEO_CONFIG.primary.src); setCurrentPoster(VIDEO_CONFIG.primary.poster); setCurrentTitle(VIDEO_CONFIG.primary.title);
    setIsFullscreen(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setIsOpen(false); setTimeout(() => onClose(), 300);
  };

  const togglePlay = () => { const v = videoRef.current; if (!v) return; if (v.paused) { v.play().catch(() => {}); setIsPlaying(true); } else { v.pause(); setIsPlaying(false); } };
  const toggleMute = () => { const v = videoRef.current; if (!v) return; if (isMuted) { v.muted = false; setIsMuted(false); setVolume(Math.max(volume, 0.7)); } else { v.muted = true; setIsMuted(true); } };
  const handleVolumeChange = (e) => { const val = parseFloat(e.target.value); setVolume(val); const v = videoRef.current; if (v) { v.muted = false; v.volume = val; setIsMuted(val === 0); } };
  const toggleFullscreen = () => { const v = videoRef.current; if (!v) return; if (!isFullscreen) { v.requestFullscreen().catch(() => {}); setIsFullscreen(true); } else { document.exitFullscreen().catch(() => {}); setIsFullscreen(false); } };
  const handleTimeUpdate = (e) => { setCurrentTime(e.target.currentTime); setDuration(e.target.duration); };
  const handleDurationChange = (e) => { setDuration(e.target.duration); };
  const handleProgressClick = (e) => { const v = videoRef.current; if (!v || !v.duration) return; const rect = e.currentTarget.getBoundingClientRect(); const percent = (e.clientX - rect.left) / rect.width; v.currentTime = percent * v.duration; setCurrentTime(v.currentTime); };
  const seekBackward = () => { const v = videoRef.current; if (!v) return; v.currentTime = Math.max(0, v.currentTime - 10); };
  const seekForward = () => { const v = videoRef.current; if (!v) return; v.currentTime = Math.min(v.duration, v.currentTime + 10); };
  const playSecondVideo = () => { setCurrentVideo(VIDEO_CONFIG.secondary.src); setCurrentPoster(''); setCurrentTitle(VIDEO_CONFIG.secondary.title); setShowSecondVideo(true); setShowEndMessage(false); setIsPlaying(true); const v = videoRef.current; if (v) { v.load(); v.play().catch(() => {}); } };
  const replayVideo = () => { setShowEndMessage(false); setCurrentVideo(VIDEO_CONFIG.primary.src); setCurrentPoster(VIDEO_CONFIG.primary.poster); setCurrentTitle(VIDEO_CONFIG.primary.title); setShowSecondVideo(false); setIsPlaying(true); const v = videoRef.current; if (v) { v.currentTime = 0; v.load(); v.play().catch(() => {}); } };
  const handleVideoEnded = () => { setIsPlaying(false); if (hasSecondVideo && !showSecondVideo && !showEndMessage) return; setShowEndMessage(true); if (onVideoEnd) onVideoEnd(); };
  const handleSecondVideoEnded = () => { setIsPlaying(false); setShowEndMessage(true); if (onVideoEnd) onVideoEnd(); };
  const handleError = () => { setIsPlaying(false); setShowEndMessage(true); };
  const volumeIcon = isMuted || volume === 0 ? <VolumeX size={20} strokeWidth={2} /> : volume > 0.5 ? <Volume2 size={20} strokeWidth={2} /> : <Volume1 size={20} strokeWidth={2} />;
  const fullscreenIcon = isFullscreen ? <Minimize size={20} strokeWidth={2} /> : <Maximize size={20} strokeWidth={2} />;
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => { if (e.target === e.currentTarget) closePlayer(); }}
          role="dialog"
          aria-modal="true"
          aria-label={currentTitle}
          style={{ position: 'fixed', inset: 0, zIndex: 2100, background: 'radial-gradient(circle at center, #1a1f4a 0%, #0a0b2e 100%)', backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="position-relative"
            style={{ width: '100%', maxWidth: isFullscreen ? '100vw' : 720, maxHeight: isFullscreen ? '100vh' : '85vh', borderRadius: isFullscreen ? 0 : '28px', background: isFullscreen ? '#050714' : 'linear-gradient(155deg, #161D59 0%, #10123C 100%)', color: '#FFFFFF', border: isFullscreen ? 'none' : '2px solid rgba(83, 215, 223, 0.5)', outline: '2px solid rgba(233, 189, 84, 0.35)', outlineOffset: isFullscreen ? 0 : '-4px', boxShadow: '0 32px 80px rgba(0, 0, 0, 0.7), 0 0 48px rgba(38, 60, 186, 0.5), inset 0 0 24px rgba(233, 189, 84, 0.08)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, transparent, #E9BD54, #53D7DF, #E9BD54, transparent)', opacity: 0.9, zIndex: 3 }} />

            <button type="button" onClick={closePlayer} aria-label="Close video player" className="absolute top-4 right-4 z-10 d-inline-flex align-items-center justify-content-center" style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.85)', border: '1px solid rgba(169, 232, 241, 0.35)', color: '#FFFFFF', backdropFilter: 'blur(8px)', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#E9BD54'; e.currentTarget.style.background = 'rgba(233, 189, 84, 0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(169, 232, 241, 0.35)'; e.currentTarget.style.background = 'rgba(9, 11, 38, 0.85)'; }}>
              <X size={20} strokeWidth={2} />
            </button>

            <div className="absolute top-6 left-6 z-0 pointer-events-none" style={{ opacity: 0.6 }}><Star size={14} color="#E9BD54" strokeWidth={1.5} /></div>
            <div className="absolute bottom-6 right-6 z-0 pointer-events-none" style={{ opacity: 0.5 }}><Star size={12} color="#E9BD54" strokeWidth={1.5} /></div>

            {showEndMessage && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.4 }} className="d-flex flex-column align-items-center justify-content-center h-full text-center p-6" style={{ zIndex: 20 }}>
                <Heart size={40} color="#E9BD54" className="mb-4 animate-pulse" />
                <h3 className="font-display mb-3" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFF9E8', lineHeight: 1.6, textShadow: '0 2px 12px rgba(233, 189, 84, 0.35)' }}>Hope this brought a smile to your face, Keerthana! ❤️</h3>
                <p style={{ color: '#A9E8F1', fontSize: '1rem', marginBottom: 24 }}>Thank you for watching your birthday tribute.</p>
                <button type="button" onClick={replayVideo} className="d-inline-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px', background: 'linear-gradient(135deg, #E9BD54 0%, #D4A03A 100%)', border: 'none', color: '#10123C', fontWeight: 700, fontSize: '0.95rem', padding: '12px 28px', cursor: 'pointer', boxShadow: '0 8px 24px rgba(233, 189, 84, 0.45)', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(233, 189, 84, 0.6)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(233, 189, 84, 0.45)'; }}>
                  <RefreshCw size={16} strokeWidth={2} />
                  <span>Replay Tribute</span>
                </button>
                {hasSecondVideo && !showSecondVideo && (
                  <button type="button" onClick={playSecondVideo} className="mt-4 d-inline-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '999px', background: 'rgba(83, 215, 223, 0.15)', border: '1px solid rgba(83, 215, 223, 0.45)', color: '#53D7DF', fontWeight: 600, fontSize: '0.9rem', padding: '10px 24px', cursor: 'pointer', backdropFilter: 'blur(8px)', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(83, 215, 223, 0.3)'; e.currentTarget.style.borderColor = '#53D7DF'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(83, 215, 223, 0.15)'; e.currentTarget.style.borderColor = 'rgba(83, 215, 223, 0.45)'; }}>
                    <Play size={14} strokeWidth={2} />
                    <span>One More Message For You ❤️</span>
                  </button>
                )}
              </motion.div>
            )}

            {!showEndMessage && (
              <div className="relative flex-1 w-full h-full bg-black flex items-center justify-center overflow-hidden" style={{ zIndex: 10 }}>
                {!isPlaying && currentPoster && !showSecondVideo ? (
                  <div className="absolute inset-0 z-20 flex flex-column items-center justify-center cursor-pointer" onClick={togglePlay} style={{ background: `linear-gradient(135deg, rgba(16, 18, 60, 0.85) 0%, rgba(38, 60, 186, 0.75) 100%), url(${currentPoster})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'overlay', border: '2px solid rgba(233, 189, 84, 0.5)', borderRadius: '20px', boxShadow: '0 0 40px rgba(233, 189, 84, 0.3)' }}>
                    <div className="d-inline-flex align-items-center justify-content-center" style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(233, 189, 84, 0.95)', boxShadow: '0 0 40px rgba(233, 189, 84, 0.6)' }}><Play size={32} color="#10123C" strokeWidth={2.5} /></div>
                    <div className="mt-4" style={{ color: '#FFF9E8', fontWeight: 600, fontSize: '1.05rem', textShadow: '0 2px 12px rgba(0, 0, 0, 0.6)' }}>\u25B6 Play Tribute Reel</div>
                  </div>
                ) : null}

                <video ref={videoRef} playsInline preload="metadata" poster={currentPoster || undefined} autoPlay={autoPlay && !showEndMessage} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={showSecondVideo ? handleSecondVideoEnded : handleVideoEnded} onError={handleError} onTimeUpdate={handleTimeUpdate} onDurationChange={handleDurationChange} onLoadedMetadata={() => { const v = videoRef.current; if (v) setDuration(v.duration); }} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#050714', display: 'block' }} muted={isMuted} volume={isMuted ? 0 : volume}>
                  <source src={currentVideo} type="video/mp4" />
                  Your browser does not support video playback.
                </video>

                {!isPlaying && !currentPoster && !showSecondVideo && (
                  <div className="absolute inset-0 z-20 flex flex-column items-center justify-center" style={{ background: 'radial-gradient(circle at center, #1a1f4a 0%, #050714 100%)', border: '2px dashed rgba(169, 232, 241, 0.35)', borderRadius: '20px' }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid #A9E8F1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, opacity: 0.5 }}>
                      <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#A9E8F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v2a-2 2 0 0 1-2 2H5a-2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /><path d="M17 21V5" /><path d="M7 21V5" /><rect x="3" y="7" width="18" height="10" rx="1" /></svg>
                    </div>
                    <p style={{ color: '#A9E8F1', fontSize: '0.95rem' }}>Video file not available</p>
                    <p style={{ color: '#66728A', fontSize: '0.85rem', marginTop: 8 }}>Please check that the video file exists in /public/videos/</p>
                  </div>
                )}

                {!showEndMessage && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: showControls ? 1 : 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-30 flex flex-col justify-between pointer-events-none" style={{ padding: 16 }}>
                    <div className="w-full d-flex justify-content-between align-items-start pointer-events-auto">
                      <div className="d-flex align-items-center gap-2"><Star size={14} color="#E9BD54" strokeWidth={1.5} /><span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#FFFFFF', textShadow: '0 2px 8px rgba(0,0,0,0.7)', letterSpacing: '0.02em' }}>{currentTitle}</span></div>
                      <div className="d-flex align-items-center gap-2 pointer-events-auto">
                        {hasSecondVideo && !showSecondVideo && (
                          <button type="button" onClick={playSecondVideo} aria-label="Play second message" className="d-inline-flex align-items-center justify-content-center gap-2" style={{ borderRadius: '50%', background: 'rgba(9, 11, 38, 0.75)', border: '1px solid rgba(83, 215, 223, 0.45)', color: '#53D7DF', fontSize: '0.8rem', fontWeight: 600, padding: '6px 12px', cursor: 'pointer', backdropFilter: 'blur(6px)', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(83, 215, 223, 0.2)'; e.currentTarget.style.borderColor = '#53D7DF'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(9, 11, 38, 0.75)'; e.currentTarget.style.borderColor = 'rgba(83, 215, 223, 0.45)'; }}><Play size={12} strokeWidth={2} /><span>More</span></button>
                        )}
                        <button type="button" onClick={closePlayer} aria-label="Close player" className="d-inline-flex align-items-center justify-content-center pointer-events-auto" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.8)', border: '1px solid rgba(169, 232, 241, 0.3)', color: '#FFFFFF', cursor: 'pointer', backdropFilter: 'blur(6px)' }}><X size={16} strokeWidth={2} /></button>
                      </div>
                    </div>

                    <div className="w-full d-flex flex-column gap-3 pointer-events-auto mt-auto">
                      <div className="w-full h-2 rounded-full relative overflow-hidden cursor-pointer" style={{ background: 'linear-gradient(90deg, #263CBA 0%, #425BE8 50%, #53D7DF 100%)', backgroundSize: '200% 100%', backgroundPositionX: '-100%', animation: 'gradientMove 3s linear infinite', border: '1px solid rgba(83, 215, 223, 0.25)', boxShadow: 'inset 0 0 12px rgba(38, 60, 186, 0.3)' }} onClick={handleProgressClick}>
                        <div className="absolute left-0 top-0 bottom-0" style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, #E9BD54, #53D7DF)', borderRadius: 'inherit', boxShadow: '0 0 16px rgba(233, 189, 84, 0.6)', transition: 'width 0.1s linear' }} />
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-gray-300/40 shadow-lg flex items-center justify-center" style={{ transform: `translateX(${progressPercent}%)`, transition: 'transform 0.1s linear, opacity 0.2s', opacity: showControls ? 1 : 0 }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: '#53D7DF' }} /></div>
                      </div>

                      <div className="w-full d-flex justify-content-between align-items-center gap-3">
                        <div className="d-flex align-items-center gap-2"><span style={{ fontSize: '0.8rem', color: '#A9E8F1', fontVaryingNumeric: 'tabular-nums' }}>{formatTime(currentTime)}</span>{duration > 0 && <span style={{ fontSize: '0.75rem', color: '#66728A' }}> / {formatTime(duration)}</span>}</div>

                        <div className="d-flex align-items-center gap-2">
                          <button type="button" onClick={seekBackward} aria-label="Rewind 10 seconds" className="d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.75)', border: '1px solid rgba(169, 232, 241, 0.3)', color: '#FFFFFF', cursor: 'pointer', backdropFilter: 'blur(6px)' }}><SkipBack size={16} strokeWidth={2} /></button>

                          <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'} className="d-inline-flex align-items-center justify-content-center" style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #E9BD54 0%, #D4A03A 100%)', border: 'none', color: '#10123C', cursor: 'pointer', boxShadow: '0 8px 24px rgba(233, 189, 84, 0.5)', transition: 'all 0.2s ease' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(233, 189, 84, 0.65)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(233, 189, 84, 0.5)'; }}>{isPlaying ? <Pause size={20} strokeWidth={2.5} /> : <Play size={20} strokeWidth={2.5} />}</button>

                          <button type="button" onClick={seekForward} aria-label="Forward 10 seconds" className="d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.75)', border: '1px solid rgba(169, 232, 241, 0.3)', color: '#FFFFFF', cursor: 'pointer', backdropFilter: 'blur(6px)' }}><SkipForward size={16} strokeWidth={2} /></button>

                          <div className="relative d-inline-block">
                            <button type="button" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'} className="d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.75)', border: '1px solid rgba(169, 232, 241, 0.3)', color: '#FFFFFF', cursor: 'pointer', backdropFilter: 'blur(6px)' }}>{volumeIcon}</button>
                            <input type="range" min="0" max="1" step="0.1" value={volume} onChange={handleVolumeChange} className="absolute left-1/2 top-4 -translate-x-1/2 w-48 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer opacity-0 transition-opacity duration-200 z-20" style={{ background: 'linear-gradient(to right, #53D7DF 0%, #53D7DF var(--val), #444 var(--val))', '--val': `${(volume || 0) * 100}%` }} />
                          </div>

                          <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'} className="d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(9, 11, 38, 0.75)', border: '1px solid rgba(169, 232, 241, 0.3)', color: '#FFFFFF', cursor: 'pointer', backdropFilter: 'blur(6px)' }}>{fullscreenIcon}</button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, transparent, #53D7DF, #E9BD54, #53D7DF, transparent)', opacity: 0.8, zIndex: 3 }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
