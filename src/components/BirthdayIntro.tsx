import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

interface BirthdayIntroProps {
  onComplete: () => void;
}

export const BirthdayIntro: React.FC<BirthdayIntroProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    // Launch soft celebratory confetti at start
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fef08a', '#fbbf24', '#f472b6'],
      });
    } catch {
      // Ignore if confetti error
    }

    // Step sequence timer
    const timer1 = setTimeout(() => setStep(1), 800); // HAPPY BIRTHDAY
    const timer2 = setTimeout(() => setStep(2), 2600); // DEAR SUMAIYA ❤️
    const timer3 = setTimeout(() => setStep(3), 4600); // GOD BLESS YOU ✨

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const fireMoreConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#fb7185', '#fef08a'],
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative z-10 overflow-hidden bg-slate-950 text-center">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-950/40 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="max-w-2xl mx-auto z-20 space-y-8 flex flex-col items-center justify-center">
        {/* Line 1: HAPPY BIRTHDAY */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center gap-2"
            >
              <Sparkles className="text-amber-300 animate-pulse hidden sm:inline-block" size={28} />
              <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-wider text-rose-300 drop-shadow-[0_0_25px_rgba(244,63,94,0.4)]">
                HAPPY BIRTHDAY
              </h2>
              <Sparkles className="text-amber-300 animate-pulse hidden sm:inline-block" size={28} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Line 2: DEAR SUMAIYA ❤️ */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="py-2"
            >
              <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-200 to-amber-200 leading-tight drop-shadow-lg">
                DEAR SUMAIYA <span className="text-rose-500 inline-block animate-pulse">❤️</span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Line 3: GOD BLESS YOU ✨ */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2"
            >
              <p className="font-cinzel text-xl sm:text-3xl font-semibold text-amber-200/90 tracking-widest text-glow-gold flex items-center justify-center gap-2">
                <span>GOD BLESS YOU</span>
                <span className="text-amber-300">✨</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="pt-8"
            >
              <button
                onClick={() => {
                  fireMoreConfetti();
                  onComplete();
                }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-rose-600 to-amber-500 text-white font-medium text-lg shadow-xl shadow-rose-900/40 hover:shadow-rose-600/60 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Enter Birthday Celebration</span>
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
