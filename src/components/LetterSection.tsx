import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Mail, Sparkles } from 'lucide-react';

export const LetterSection: React.FC = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const fullLetter = `Dear Sumaiya ❤️,

Today is your special day, and I just want to wish you a life filled with happiness, peace, beautiful memories, and endless reasons to smile.

May every new year of your life bring you closer to your dreams.

Keep smiling, keep shining, and always stay the wonderful person you are.

Happy Birthday once again. ❤️

God bless you always. ✨`;

  const startTyping = () => {
    if (hasStarted) return;
    setHasStarted(true);
    setIsTyping(true);

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullLetter.length) {
        setDisplayedText(fullLetter.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 28); // Gentle typing speed
  };

  return (
    <section id="personal-letter" className="py-16 sm:py-24 px-4 sm:px-8 max-w-3xl mx-auto relative z-10">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Mail size={14} />
          <span>From The Heart</span>
        </div>

        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200">
          A Little Message For You 💌
        </h2>
      </motion.div>

      {/* Handwritten Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        onViewportEnter={() => {
          startTyping();
        }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
        className="relative p-6 sm:p-10 rounded-3xl glass-card border border-rose-500/30 shadow-2xl glow-rose overflow-hidden bg-slate-900/60 backdrop-blur-xl"
      >
        {/* Wax Seal Accent */}
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-rose-600 to-rose-900 border border-rose-400/50 shadow-md flex items-center justify-center text-rose-100 text-lg select-none pointer-events-none">
          ❤️
        </div>

        {/* Letter Text */}
        <div className="min-h-[320px] font-handwriting text-xl sm:text-2xl sm:leading-relaxed text-rose-100/95 whitespace-pre-line tracking-wide drop-shadow">
          {displayedText}
          {isTyping && (
            <span className="inline-block w-2 h-6 ml-1 bg-rose-400 animate-pulse align-middle" />
          )}
        </div>

        {/* Option to show full text immediately if skipped */}
        {isTyping && (
          <button
            onClick={() => {
              setDisplayedText(fullLetter);
              setIsTyping(false);
            }}
            className="mt-6 text-xs text-rose-300/70 hover:text-rose-200 underline transition-colors cursor-pointer"
          >
            Show full message ✨
          </button>
        )}

        <div className="mt-8 pt-6 border-t border-rose-500/20 flex items-center justify-between text-xs text-slate-400">
          <span className="font-sans">With Warm Wishes</span>
          <span className="flex items-center gap-1 text-rose-300 font-medium">
            Always & Forever <Sparkles size={12} />
          </span>
        </div>
      </motion.div>
    </section>
  );
};
