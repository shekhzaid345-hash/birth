import React from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, Heart } from 'lucide-react';

interface HeroSectionProps {
  onOpenSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSurprise }) => {
  return (
    <section className="min-h-[85vh] sm:min-h-screen flex flex-col items-center justify-center text-center px-4 py-12 relative z-10 overflow-hidden">
      {/* Decorative background aura */}
      <div className="absolute w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-rose-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="max-w-4xl mx-auto space-y-6 sm:space-y-8"
      >
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium tracking-wide uppercase shadow-lg"
        >
          <Sparkles size={16} className="text-amber-300" />
          <span>A Very Special Day • August 13</span>
          <Heart size={14} className="text-rose-400 fill-rose-400" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-playfair text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-rose-300 to-amber-200 leading-[1.15] tracking-tight drop-shadow-xl"
        >
          HAPPY BIRTHDAY <br className="hidden sm:block" />
          DEAR SUMAIYA <span className="text-rose-500 inline-block animate-pulse">❤️</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-cinzel text-xl sm:text-2xl md:text-3xl text-amber-200/90 font-medium tracking-widest text-glow-gold"
        >
          GOD BLESS YOU ALWAYS ✨
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="pt-4"
        >
          <button
            onClick={onOpenSurprise}
            className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white font-semibold text-lg sm:text-xl shadow-xl shadow-rose-950/60 hover:shadow-rose-600/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Gift size={24} className="group-hover:rotate-12 transition-transform duration-300" />
            <span>Open Your Surprise 🎁</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
