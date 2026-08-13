import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);

  // Soft Web Audio API Ambient Melody synthesizer for romantic atmosphere
  const startToneSequence = () => {
    if (!audioContextRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContextRef.current = new AudioCtx();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    isPlayingRef.current = true;
    setIsPlaying(true);

    // Warm pentatonic bell frequencies (C4, E4, G4, A4, C5, D5, E5)
    const notes = [261.63, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    let step = 0;

    const playNote = () => {
      if (!isPlayingRef.current || !ctx) return;

      const freq = notes[step % notes.length];
      step++;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 2.6);

      if (isPlayingRef.current) {
        setTimeout(playNote, 1400);
      }
    };

    playNote();
  };

  const stopAudio = () => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (audioContextRef.current) {
      audioContextRef.current.suspend();
    }
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startToneSequence();
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-40">
      <button
        onClick={toggleAudio}
        className={`p-3 rounded-full glass-card border transition-all duration-300 shadow-lg cursor-pointer flex items-center gap-2 text-xs font-medium ${
          isPlaying
            ? 'border-rose-400 text-rose-300 bg-rose-950/40 glow-rose'
            : 'border-slate-700 text-slate-400 hover:text-slate-200'
        }`}
        title={isPlaying ? 'Mute background melody' : 'Play soft birthday melody'}
      >
        <Music size={16} className={isPlaying ? 'animate-spin' : ''} />
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        <span className="hidden sm:inline">{isPlaying ? 'Music On' : 'Music Off'}</span>
      </button>
    </div>
  );
};
