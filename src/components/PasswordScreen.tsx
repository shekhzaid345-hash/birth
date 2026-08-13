import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Eye, EyeOff, Sparkles, Heart } from 'lucide-react';

interface PasswordScreenProps {
  onSuccess: () => void;
}

export const PasswordScreen: React.FC<PasswordScreenProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const CORRECT_PASSWORD = '13081989';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === CORRECT_PASSWORD) {
      setError(false);
      setIsUnlocking(true);
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } else {
      setError(true);
      // Vibrate if supported
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(200);
      }
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-10 overflow-hidden bg-slate-950/90 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={isUnlocking ? { opacity: 0, scale: 1.1, filter: 'blur(10px)' } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md p-8 sm:p-10 rounded-3xl glass-card relative border border-rose-500/20 shadow-2xl glow-rose text-center overflow-hidden"
      >
        {/* Subtle decorative heart watermark */}
        <div className="absolute -top-12 -right-12 text-rose-500/10 pointer-events-none select-none">
          <Heart size={160} />
        </div>

        {/* Lock Icon Header */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-rose-500/20 to-amber-500/20 border border-rose-500/30 flex items-center justify-center shadow-inner text-rose-300"
        >
          <Lock size={28} className="animate-pulse" />
        </motion.div>

        {/* Title & Subtitle */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-playfair text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200 mb-2 leading-tight"
        >
          A Little Surprise Is Waiting For You ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-slate-300 text-sm sm:text-base font-light mb-8"
        >
          Enter the password to continue
        </motion.p>

        {/* Password Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Enter password..."
              className={`w-full px-5 py-4 rounded-2xl bg-slate-900/80 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300 text-center tracking-widest text-lg ${
                error
                  ? 'border-rose-500/80 focus:ring-rose-500/50 bg-rose-950/20'
                  : 'border-slate-700/80 focus:border-rose-400 focus:ring-rose-400/30'
              }`}
              autoFocus
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-300 p-2 transition-colors duration-200 focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="text-rose-400 text-sm font-medium text-center flex items-center justify-center gap-1.5"
              >
                <span>Wrong password. Try again ❤️</span>
              </motion.p>
            )}
          </AnimatePresence>

          {/* Unlock Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isUnlocking}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white font-semibold shadow-lg shadow-rose-900/40 hover:shadow-rose-600/50 hover:brightness-110 active:brightness-95 transition-all duration-300 flex items-center justify-center gap-2 text-base cursor-pointer"
          >
            {isUnlocking ? (
              <span className="flex items-center gap-2">
                <Sparkles className="animate-spin" size={20} /> Unlocking...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Unlock Surprise ✨
              </span>
            )}
          </motion.button>
        </form>

        <p className="mt-8 text-xs text-slate-400/80 tracking-wide uppercase">
          Private Experience • Special Day
        </p>
      </motion.div>
    </div>
  );
};
