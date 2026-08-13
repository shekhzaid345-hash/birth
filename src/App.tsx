import React, { useState, useEffect } from 'react';
import { AppStep } from './types';
import { BackgroundParticles } from './components/BackgroundParticles';
import { PasswordScreen } from './components/PasswordScreen';
import { BirthdayIntro } from './components/BirthdayIntro';
import { HeroSection } from './components/HeroSection';
import { PhotoGallery } from './components/PhotoGallery';
import { BirthdayCake } from './components/BirthdayCake';
import { GiftBox } from './components/GiftBox';
import { LetterSection } from './components/LetterSection';
import { FinalSurprise } from './components/FinalSurprise';
import { Footer } from './components/Footer';
import { AudioPlayer } from './components/AudioPlayer';

export default function App() {
  const [step, setStep] = useState<AppStep>('PASSWORD');

  // Check if previously unlocked in this browser session
  useEffect(() => {
    try {
      const unlocked = sessionStorage.getItem('sumaiya_unlocked');
      if (unlocked === 'true') {
        setStep('CONTENT');
      }
    } catch {
      // Ignore sessionStorage error
    }
  }, []);

  const handlePasswordSuccess = () => {
    try {
      sessionStorage.setItem('sumaiya_unlocked', 'true');
    } catch {
      // Ignore
    }
    setStep('INTRO');
  };

  const handleIntroComplete = () => {
    setStep('CONTENT');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setStep('INTRO');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSurprise = () => {
    const galleryEl = document.getElementById('photo-gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative selection:bg-rose-500 selection:text-white overflow-x-hidden">
      {/* Dynamic Background Particles & Ambient Glows */}
      <BackgroundParticles />

      {/* Floating Audio Controls */}
      <AudioPlayer />

      {/* Step 1: Password Lock Screen */}
      {step === 'PASSWORD' && (
        <PasswordScreen onSuccess={handlePasswordSuccess} />
      )}

      {/* Step 2: Cinematic Intro Sequence */}
      {step === 'INTRO' && (
        <BirthdayIntro onComplete={handleIntroComplete} />
      )}

      {/* Step 3: Main Continuous Birthday Experience */}
      {step === 'CONTENT' && (
        <main className="relative z-10 w-full flex flex-col items-center">
          {/* Hero Section */}
          <HeroSection onOpenSurprise={handleOpenSurprise} />

          {/* Photo Gallery (Original Photos Preserved) */}
          <PhotoGallery />

          {/* Interactive Birthday Cake */}
          <BirthdayCake />

          {/* Interactive Gift Box */}
          <GiftBox />

          {/* Personal Letter Section */}
          <LetterSection />

          {/* Final Cinematic Surprise & Replay */}
          <FinalSurprise onReplay={handleReplay} />

          {/* Footer (Strictly "MADE BY ZAID") */}
          <Footer />
        </main>
      )}
    </div>
  );
}
