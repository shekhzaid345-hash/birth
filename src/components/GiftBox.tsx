import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, Check } from 'lucide-react';

export const GiftBox: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);

    try {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fef08a', '#eab308', '#ec4899'],
      });
    } catch {
      // Ignore fallback
    }
  };

  return (
    <section className="py-16 sm:py-24 px-4 max-w-4xl mx-auto text-center relative z-10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-3 mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Gift size={14} />
          <span>Interactive Gift</span>
        </div>

        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200">
          One More Surprise 🎁
        </h2>

        <p className="text-slate-300 text-sm sm:text-base font-light">
          Tap the box to unlock a special message crafted for you
        </p>
      </motion.div>

      {/* Gift Box Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto p-8 rounded-3xl glass-card border border-rose-500/20 shadow-2xl glow-rose relative overflow-hidden flex flex-col items-center justify-center min-h-[380px]"
      >
        {!isOpen ? (
          /* Closed Gift State */
          <div className="space-y-8 flex flex-col items-center justify-center">
            {/* Animated 3D Gift Box Visual */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, -2, 2, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-36 h-36 flex items-center justify-center cursor-pointer"
              onClick={handleOpenGift}
            >
              {/* Box Base */}
              <div className="absolute bottom-0 w-32 h-24 rounded-2xl bg-gradient-to-tr from-rose-700 via-rose-600 to-rose-500 border border-rose-400/40 shadow-xl flex items-center justify-center">
                {/* Vertical Ribbon */}
                <div className="w-8 h-full bg-gradient-to-b from-amber-300 to-amber-500 shadow-sm" />
                {/* Horizontal Ribbon */}
                <div className="h-8 w-full bg-gradient-to-r from-amber-300 to-amber-500 absolute shadow-sm" />
              </div>

              {/* Box Lid */}
              <motion.div
                whileHover={{ y: -6 }}
                className="absolute top-2 w-36 h-10 rounded-xl bg-gradient-to-r from-rose-500 via-rose-400 to-rose-600 border border-rose-300/50 shadow-2xl flex items-center justify-center z-10"
              >
                {/* Ribbon Bow on Lid */}
                <div className="absolute -top-5 w-12 h-6 bg-amber-400 rounded-full border border-amber-200 shadow-md flex items-center justify-center">
                  <Heart size={14} className="text-rose-600 fill-rose-600" />
                </div>
                <div className="w-8 h-full bg-amber-400 shadow-inner" />
              </motion.div>
            </motion.div>

            {/* Open Gift Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenGift}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white font-semibold text-lg shadow-xl shadow-rose-950/50 hover:shadow-rose-600/50 transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              <Gift size={20} />
              <span>Open Gift</span>
            </motion.button>
          </div>
        ) : (
          /* Opened Gift State with Message */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 py-4 px-2 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 flex items-center justify-center mx-auto shadow-inner"
            >
              <Heart size={32} className="fill-rose-500 text-rose-500 animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                Hidden Message Unlocked ✨
              </p>

              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-rose-200 to-amber-200 leading-relaxed text-glow-rose">
                "You deserve all the happiness in the world ❤️"
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <a
                href="#personal-letter"
                className="inline-flex items-center gap-2 text-sm text-rose-300 hover:text-rose-100 font-medium underline underline-offset-4 transition-colors"
              >
                <span>Continue to personal letter 💌</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
