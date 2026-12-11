/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AppSplashScreenProps {
  onComplete: () => void;
}

function playSoftWelcomeChime(): () => void {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return () => {};
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.2);
    masterGain.connect(ctx.destination);

    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.2);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.2);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + i * 0.2 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.2 + 0.9);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(ctx.currentTime + i * 0.2);
      osc.stop(ctx.currentTime + i * 0.2 + 1.0);
    });

    return () => {
      try {
        ctx.close().catch(() => {});
      } catch {
        // ignore
      }
    };
  } catch {
    return () => {};
  }
}

export default function AppSplashScreen({ onComplete }: AppSplashScreenProps) {
  const { language, splashSound, reducedMotion } = useLanguage();
  const [fadingOut, setFadingOut] = useState(false);
  const [soundOn, setSoundOn] = useState(splashSound);
  const audioCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (splashSound) {
      audioCleanupRef.current = playSoftWelcomeChime();
    }
    const totalMs = reducedMotion ? 400 : 1050;
    const fadeTimer = setTimeout(() => setFadingOut(true), Math.max(200, totalMs - 250));
    const doneTimer = setTimeout(() => onComplete(), totalMs);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      if (audioCleanupRef.current) audioCleanupRef.current();
    };
  }, [onComplete, splashSound, reducedMotion]);

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (soundOn) {
      if (audioCleanupRef.current) {
        audioCleanupRef.current();
        audioCleanupRef.current = null;
      }
      setSoundOn(false);
    } else {
      setSoundOn(true);
      audioCleanupRef.current = playSoftWelcomeChime();
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFadingOut(true);
    setTimeout(onComplete, 120);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#faf9f5] dark:bg-[#0f1717] transition-opacity duration-200 select-none ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="absolute top-6 inset-x-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleToggleSound}
          className="p-2.5 rounded-full bg-white dark:bg-[#162222] text-[#095c5c] dark:text-teal-300 border border-slate-200 dark:border-teal-900 shadow-xs cursor-pointer"
          aria-label={soundOn ? 'Mute splash chime' : 'Play splash chime'}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={handleSkip}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-[#162222] text-[#095c5c] dark:text-teal-300 border border-slate-200 dark:border-teal-900 shadow-xs text-xs font-bold cursor-pointer"
        >
          <span>{language === 'ar' ? 'تخطي' : 'Skip'}</span>
          <ArrowRight className={`w-3.5 h-3.5 ${language === 'ar' ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col items-center text-center px-6 space-y-4">
        <div className="w-24 h-24 rounded-3xl bg-white dark:bg-[#162222] border border-teal-100 dark:border-teal-900 shadow-lg flex items-center justify-center">
          <svg viewBox="0 0 100 132" className="w-14 h-18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 27 51 L 27 28 C 27 16, 37 14, 50 14 C 63 14, 72 22, 72 33 C 72 44, 63 51, 27 51"
              stroke="#095c5c"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 50 63 C 41 51, 27 54, 27 69 C 27 83, 38 93, 50 98 C 62 93, 73 83, 73 69 C 73 54, 59 51, 50 63 Z"
              stroke="#cc843c"
              strokeWidth="11.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M 40 80 C 45 81, 56 76, 57 67 C 51 67, 40 72, 40 80 Z" fill="#095c5c" />
            <circle cx="50" cy="114" r="6.5" fill="#cc843c" />
          </svg>
        </div>

        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-[#095c5c] dark:text-teal-300">
            بُشرى
          </h1>
          <p className="text-xs font-bold tracking-[0.2em] text-[#cc843c]">BUSHRA</p>
        </div>
      </div>
    </div>
  );
}
