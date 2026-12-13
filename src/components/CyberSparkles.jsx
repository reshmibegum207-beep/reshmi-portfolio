import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

// Deterministic 32-particle neon sparkle field (cyber-mint, electric green, warm cream)
const SPARKLES = Array.from({ length: 32 }, (_, idx) => {
  const palette = [
    { color: '#6ee7b7', glow: '0 0 10px rgba(110, 231, 183, 0.9)' },
    { color: '#f5f1e6', glow: '0 0 10px rgba(254, 243, 199, 0.85)' },
    { color: '#4ade80', glow: '0 0 12px rgba(74, 222, 128, 0.85)' },
    { color: '#2dd4bf', glow: '0 0 10px rgba(45, 212, 191, 0.85)' },
    { color: '#fef3c7', glow: '0 0 12px rgba(254, 243, 199, 0.9)' },
  ];
  const tone = palette[idx % palette.length];
  return {
    id: idx,
    left: `${(idx * 31 + 7) % 96}%`,
    top: `${(idx * 23 + 9) % 92}%`,
    size: idx % 4 === 0 ? 4 : idx % 3 === 0 ? 3 : 2,
    isStar: idx % 5 === 0,
    duration: 5.5 + (idx % 6) * 1.15,
    delay: (idx % 7) * 0.65,
    color: tone.color,
    glow: tone.glow,
  };
});

export default function CyberSparkles() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorEnabled, setCursorEnabled] = useState(false);

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(110, 231, 183, 0.13), rgba(254, 243, 199, 0.05) 38%, transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setCursorEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleLeave = () => {
      mouseX.set(-600);
      mouseY.set(-600);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base Tactical Grid, Dot Matrix & Scanlines */}
      <div className="bg-circuit-grid absolute inset-0 opacity-90" />
      <div className="bg-dot-matrix absolute inset-0 opacity-40" />
      <div className="bg-scanlines absolute inset-0 opacity-75" />

      {/* Holographic Perspective Grid Floor */}
      <div className="bg-perspective-grid absolute bottom-0 left-[-15%] right-[-15%] h-[42vh] opacity-40" />

      {/* Ambient Plasma Aura Orbs (Cyber-Mint, Sage & Warm Cream Glow) */}
      <div className="absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-cyber-mint/10 blur-[130px]" />
      <div className="absolute right-[-6rem] top-1/4 h-[30rem] w-[30rem] rounded-full bg-cyber-teal/10 blur-[140px]" />
      <div className="absolute bottom-10 left-1/3 h-96 w-96 rounded-full bg-cream-glow/5 blur-[130px]" />

      {/* Reactive Cursor Neon Spotlight */}
      {cursorEnabled && (
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Pulsing Corner HUD Crosshairs */}
      <div className="absolute left-4 top-20 hidden h-8 w-8 border-l border-t border-cyber-mint/35 sm:block" />
      <div className="absolute right-4 top-20 hidden h-8 w-8 border-r border-t border-cyber-mint/35 sm:block" />
      <div className="absolute bottom-4 left-4 hidden h-8 w-8 border-b border-l border-cream-glow/25 sm:block" />
      <div className="absolute bottom-4 right-4 hidden h-8 w-8 border-b border-r border-cyber-mint/35 sm:block" />

      {/* GPU-Accelerated Floating Sparkle Particles */}
      {!prefersReducedMotion &&
        SPARKLES.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.isStar ? 'transparent' : p.color,
              boxShadow: p.isStar ? 'none' : p.glow,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
            className={`animate-sparkle-float absolute rounded-full will-change-transform ${
              p.isStar ? 'flex items-center justify-center' : ''
            }`}
          >
            {p.isStar && (
              <span
                style={{
                  color: p.color,
                  textShadow: p.glow,
                }}
                className="animate-twinkle text-[10px] leading-none"
              >
                ✦
              </span>
            )}
          </span>
        ))}
    </div>
  );
}
