import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Flame } from 'lucide-react';

export const BirthdayCake: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);

  const handleExtinguish = () => {
    if (!candlesLit) return;

    setCandlesLit(false);
    setShowSmoke(true);

    // Trigger cheerful confetti
    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fef08a', '#fbbf24', '#f472b6', '#a855f7'],
      });
    } catch {
      // Ignore fallback
    }

    // Hide smoke after animation
    setTimeout(() => {
      setShowSmoke(false);
    }, 3000);
  };

  return (
    <section className="py-16 sm:py-24 px-4 max-w-4xl mx-auto text-center relative z-10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-3 mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles size={14} />
          <span>Interactive Cake</span>
        </div>

        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-rose-200 to-amber-300">
          Make A Wish 🎂
        </h2>

        <p className="text-slate-300 text-sm sm:text-base font-light">
          {candlesLit ? "Blow or click the candles to blow them out ✨" : "Candles blown! Your wish is on its way ❤️"}
        </p>
      </motion.div>

      {/* Interactive Cake Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative max-w-md mx-auto p-8 rounded-3xl glass-card border border-amber-500/20 shadow-2xl glow-gold flex flex-col items-center justify-center cursor-pointer select-none"
        onClick={handleExtinguish}
      >
        {/* Instruction Badge */}
        <motion.div
          animate={candlesLit ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className={`mb-6 px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
            candlesLit
              ? 'bg-amber-500/20 border-amber-400/40 text-amber-200 shadow-md shadow-amber-950/40'
              : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
          }`}
        >
          {candlesLit ? (
            <>
              <Flame size={16} className="text-amber-400 animate-pulse" />
              <span>Click / Tap candles to blow out ✨</span>
            </>
          ) : (
            <>
              <Heart size={16} className="text-rose-400 fill-rose-400" />
              <span>Wish Granted!</span>
            </>
          )}
        </motion.div>

        {/* Vector SVG Cake Art */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* Candles Smoke Animation */}
          <AnimatePresence>
            {showSmoke && (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex gap-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0.8, y: 0, scale: 0.5, filter: 'blur(2px)' }}
                    animate={{ opacity: 0, y: -40, scale: 1.8, filter: 'blur(8px)' }}
                    transition={{ duration: 2, delay: i * 0.2 }}
                    className="w-4 h-8 bg-slate-300/40 rounded-full"
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* SVG Multi-Layer Cake */}
          <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-2xl">
            {/* Cake Plate */}
            <ellipse cx="150" cy="260" rx="130" ry="20" fill="url(#plateGrad)" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

            {/* Bottom Tier */}
            <rect x="50" y="180" width="200" h="70" rx="12" fill="url(#cakeTier1)" />
            <path d="M 50 190 Q 75 210, 100 190 Q 125 210, 150 190 Q 175 210, 200 190 Q 225 210, 250 190 L 250 180 L 50 180 Z" fill="#f43f5e" opacity="0.8" />

            {/* Middle Tier */}
            <rect x="75" y="120" width="150" h="65" rx="10" fill="url(#cakeTier2)" />
            <path d="M 75 130 Q 95 145, 115 130 Q 135 145, 155 130 Q 175 145, 195 130 Q 215 145, 225 130 L 225 120 L 75 120 Z" fill="#fbbf24" opacity="0.85" />

            {/* Top Frosting Decorations */}
            <circle cx="90" cy="120" r="8" fill="#fda4af" />
            <circle cx="120" cy="120" r="8" fill="#fef08a" />
            <circle cx="150" cy="120" r="8" fill="#fda4af" />
            <circle cx="180" cy="120" r="8" fill="#fef08a" />
            <circle cx="210" cy="120" r="8" fill="#fda4af" />

            {/* Candles (3 Candles) */}
            {/* Candle 1 (Left) */}
            <rect x="105" y="70" width="10" height="50" rx="2" fill="url(#candleGrad)" />
            {/* Candle 2 (Middle) */}
            <rect x="145" y="60" width="10" height="60" rx="2" fill="url(#candleGrad)" />
            {/* Candle 3 (Right) */}
            <rect x="185" y="70" width="10" height="50" rx="2" fill="url(#candleGrad)" />

            {/* Candle Wicks */}
            <line x1="110" y1="70" x2="110" y2="62" stroke="#475569" strokeWidth="2" />
            <line x1="150" y1="60" x2="150" y2="52" stroke="#475569" strokeWidth="2" />
            <line x1="190" y1="70" x2="190" y2="62" stroke="#475569" strokeWidth="2" />

            {/* Candle Flames (Only when lit) */}
            {candlesLit && (
              <g className="animate-pulse">
                {/* Flame 1 */}
                <path d="M 110 62 Q 102 50, 110 38 Q 118 50, 110 62 Z" fill="#fbbf24" />
                <path d="M 110 60 Q 106 52, 110 44 Q 114 52, 110 60 Z" fill="#f43f5e" />

                {/* Flame 2 (Center) */}
                <path d="M 150 52 Q 140 38, 150 24 Q 160 38, 150 52 Z" fill="#fbbf24" />
                <path d="M 150 50 Q 144 40, 150 30 Q 156 40, 150 50 Z" fill="#f43f5e" />

                {/* Flame 3 */}
                <path d="M 190 62 Q 182 50, 190 38 Q 198 50, 190 62 Z" fill="#fbbf24" />
                <path d="M 190 60 Q 186 52, 190 44 Q 194 52, 190 60 Z" fill="#f43f5e" />
              </g>
            )}

            {/* SVG Gradients */}
            <defs>
              <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient id="cakeTier1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#be123c" />
              </linearGradient>

              <linearGradient id="cakeTier2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>

              <linearGradient id="candleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#db2777" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Revealed Message when candles blown */}
        <AnimatePresence>
          {!candlesLit && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-rose-500/20 via-amber-500/20 to-rose-500/20 border border-rose-400/30 text-center"
            >
              <h3 className="font-playfair text-2xl font-bold text-rose-200 text-glow-rose">
                Make a wish, Sumaiya ❤️
              </h3>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
