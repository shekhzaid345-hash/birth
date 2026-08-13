import React, { useMemo } from 'react';
import { motion } from 'motion/react';

export const BackgroundParticles: React.FC = () => {
  // Generate random particles once
  const particles = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      type: i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'star' : 'dot',
      color: i % 2 === 0 ? 'rgba(244, 63, 94, 0.4)' : 'rgba(250, 204, 21, 0.35)',
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Soft gradient background glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-950/30 rounded-full blur-[140px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-purple-950/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[450px] h-[450px] bg-amber-950/20 rounded-full blur-[130px] pointer-events-none" />

      {/* Floating particles */}
      {particles.map((p) => {
        if (p.type === 'heart') {
          return (
            <motion.div
              key={p.id}
              className="absolute text-rose-400/40 select-none"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: `${p.size * 3 + 8}px`,
              }}
              animate={{
                y: ['0vh', '-15vh'],
                x: ['0px', p.id % 2 === 0 ? '20px' : '-20px'],
                opacity: [0.1, 0.6, 0.1],
                scale: [0.8, 1.1, 0.8],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
            >
              ❤️
            </motion.div>
          );
        }

        if (p.type === 'star') {
          return (
            <motion.div
              key={p.id}
              className="absolute text-amber-300/50 select-none"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: `${p.size * 2 + 6}px`,
              }}
              animate={{
                opacity: [0.1, 0.8, 0.1],
                scale: [0.7, 1.2, 0.7],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: p.duration * 0.6,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
            >
              ✨
            </motion.div>
          );
        }

        return (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
            }}
            animate={{
              y: ['0px', '-40px', '0px'],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: p.duration * 0.8,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
};
