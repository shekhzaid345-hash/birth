import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { RefreshCw, Heart, Sparkles, Star } from 'lucide-react';

interface FinalSurpriseProps {
  onReplay: () => void;
}

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({ onReplay }) => {
  useEffect(() => {
    // Grand Finale Confetti burst
    const end = Date.now() + 1200;
    const colors = ['#f43f5e', '#fb7185', '#fef08a', '#eab308', '#a855f7'];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fb7185', '#fef08a', '#eab308'],
    });
  };

  return (
    <section className="py-20 sm:py-32 px-4 max-w-4xl mx-auto text-center relative z-10 my-12">
      {/* Radiant Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-600/20 via-slate-950 to-slate-950 rounded-3xl pointer-events-none -z-10 blur-xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="p-8 sm:p-14 rounded-3xl glass-card border border-rose-500/30 shadow-2xl glow-rose space-y-8"
      >
        {/* Floating Icons */}
        <div className="flex items-center justify-center gap-3 text-rose-400">
          <Sparkles className="animate-pulse" size={24} />
          <Heart size={28} className="fill-rose-500 text-rose-500 animate-bounce" />
          <Star className="text-amber-300 animate-pulse" size={24} />
        </div>

        {/* Finale Heading 1 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-playfair text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200 leading-tight text-glow-rose"
        >
          HAPPY BIRTHDAY DEAR SUMAIYA ❤️
        </motion.h1>

        {/* Finale Heading 2 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="font-cinzel text-xl sm:text-3xl font-semibold text-amber-200 tracking-widest text-glow-gold"
        >
          GOD BLESS YOU ALWAYS ✨
        </motion.p>

        {/* Replay Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="pt-6"
        >
          <button
            onClick={() => {
              triggerConfetti();
              onReplay();
            }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white font-semibold text-lg shadow-xl shadow-rose-950/60 hover:shadow-rose-600/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-700" />
            <span>Replay Surprise 🔄</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
