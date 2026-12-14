import confetti from 'canvas-confetti';

const EVIL_EYE_COLORS = ['#263CBA', '#425BE8', '#53D7DF', '#A9E8F1', '#FFFFFF', '#E9BD54'];

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function burstNazarConfetti() {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 90,
    spread: 80,
    origin: { y: 0.62 },
    colors: EVIL_EYE_COLORS,
    ticks: 220,
  });
}

// Keep alias so any existing callers stay compatible
export const burstRomanticConfetti = burstNazarConfetti;

export function sideCannonsConfetti() {
  if (prefersReducedMotion()) return;
  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.68 },
      colors: EVIL_EYE_COLORS,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.68 },
      colors: EVIL_EYE_COLORS,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

export function launchFireworks(durationMs = 2600) {
  if (prefersReducedMotion()) return () => {};
  const end = Date.now() + durationMs;

  const interval = setInterval(() => {
    const timeLeft = end - Date.now();
    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 42,
      startVelocity: 32,
      spread: 360,
      ticks: 90,
      origin: {
        x: 0.15 + Math.random() * 0.7,
        y: 0.18 + Math.random() * 0.35,
      },
      colors: EVIL_EYE_COLORS,
    });
  }, 360);

  return () => clearInterval(interval);
}
