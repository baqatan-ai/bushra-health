/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Eye, 
  Volume2, 
  VolumeX, 
  Plus, 
  Minus, 
  MousePointerClick, 
  X,
  Sparkles,
  Check,
  ChevronDown
} from 'lucide-react';

export default function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    language,
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    dyslexicFont,
    setDyslexicFont,
    largeTargets,
    setLargeTargets,
    speechEnabled,
    setSpeechEnabled,
    t,
    speakText,
    stopSpeaking
  } = useLanguage();

  const handleNarratePage = () => {
    let textToRead = '';
    if (language === 'ar') {
      textToRead = `${t('appName')}. ${t('appSub')}. ${t('accessibilityTitle')}. ${t('accessibilityDesc')}`;
      // Grab main landmarks
      const headings = document.querySelectorAll('h1, h2, h3, h4');
      headings.forEach((h) => {
        if (h.textContent) textToRead += `. ${h.textContent}`;
      });
    } else {
      textToRead = `Welcome to ${t('appName')}. ${t('appSub')}. Accessibility mode active.`;
      const headings = document.querySelectorAll('h1, h2, h3, h4');
      headings.forEach((h) => {
        if (h.textContent) textToRead += `. ${h.textContent}`;
      });
    }
    speakText(textToRead);
  };

  const handleToggleToolbar = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      speakText(language === 'ar' ? "تم فتح مستشار تيسير الوصول لذوي الهمم" : "Opened accessibility shortcuts toolbar");
    } else {
      stopSpeaking();
    }
  };

  return (
    <>
      {/* Floating Widget Trigger (Circular) */}
      <div className={`fixed bottom-6 ${language === 'ar' ? 'left-6' : 'right-6'} z-50`} id="accessibility-floating-button">
        <button
          onClick={handleToggleToolbar}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={t('accessibilityToggleBtn')}
          className="w-14 h-14 rounded-full bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer ring-4 ring-brand-100"
        >
          <span className="text-xl" role="img" aria-hidden="true">♿</span>
        </button>
      </div>

      {/* Expanded Dialog Panel */}
      {isOpen && (
        <div 
          className={`fixed bottom-24 ${language === 'ar' ? 'left-4 sm:left-6' : 'right-4 sm:right-6'} z-50 w-[92vw] sm:w-[420px] bg-white border border-brand-200/80 rounded-3xl shadow-2xl p-5 sm:p-6 text-right transition-all transition-transform`}
          role="dialog"
          aria-labelledby="accessibility-dialog-heading"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          id="accessibility-dialog-popup"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl" role="img" aria-hidden="true">⚙️</span>
              <div>
                <h4 
                  id="accessibility-dialog-heading" 
                  className="font-display font-black text-sm sm:text-base text-slate-800"
                >
                  {t('accessibilityTitle')}
                </h4>
                <p className="text-[10px] text-slate-400 font-medium">
                  Accessibility Hub
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            {t('accessibilityDesc')}
          </p>

          <div className="space-y-4 text-right">
            {/* 1. Font Size Control */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                {t('fontScale')}
              </label>
              <div className="flex gap-1.5 bg-slate-50 p-1 rounded-xl">
                <button
                  onClick={() => setFontSize('normal')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    fontSize === 'normal' 
                      ? 'bg-white text-brand-600 shadow-xs border border-brand-100' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t('fontScaleNormal')} (1x)
                </button>
                <button
                  onClick={() => setFontSize('large')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    fontSize === 'large' 
                      ? 'bg-white text-brand-600 shadow-xs border border-brand-100' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t('fontScaleLarge')} (1.25x)
                </button>
                <button
                  onClick={() => setFontSize('xlarge')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    fontSize === 'xlarge' 
                      ? 'bg-white text-brand-600 shadow-xs border border-brand-100' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t('fontScaleXLarge')} (1.5x)
                </button>
              </div>
            </div>

            {/* 2. Color Contrast */}
            <div className="flex items-center justify-between py-1 border-t border-slate-50 pt-2.5">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-slate-400 flex-none" />
                <span className="text-xs font-medium text-slate-700">
                  {t('highContrastMode')}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={highContrast} 
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
              </label>
            </div>

            {/* 3. Dyslexia Friendly Font */}
            <div className="flex items-center justify-between py-1 border-t border-slate-50 pt-2.5">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-400">Aa</span>
                <span className="text-xs font-medium text-slate-700">
                  {t('dyslexiaFontMode')}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={dyslexicFont} 
                  onChange={(e) => setDyslexicFont(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
              </label>
            </div>

            {/* 4. Large Touch Targets */}
            <div className="flex items-center justify-between py-1 border-t border-slate-50 pt-2.5">
              <div className="flex items-center gap-2">
                <MousePointerClick className="w-4 h-4 text-slate-400 flex-none" />
                <span className="text-xs font-medium text-slate-700">
                  {t('largeTargetsMode')}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={largeTargets} 
                  onChange={(e) => setLargeTargets(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
              </label>
            </div>

            {/* 5. Audio Reader Toggle */}
            <div className="flex items-center justify-between py-1 border-t border-slate-50 pt-2.5">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-slate-400 flex-none" />
                <span className="text-xs font-medium text-slate-700">
                  {t('screenReaderMode')}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={speechEnabled} 
                  onChange={(e) => {
                    setSpeechEnabled(e.target.checked);
                    if (e.target.checked) speakText(language === 'ar' ? "تم تفعيل القارئ الآلي" : "Speech assistant is active");
                  }}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
              </label>
            </div>

            {speechEnabled && (
              <div className="p-2.5 bg-brand-50/50 border border-brand-100 rounded-xl text-[10px] text-brand-700 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping"></span>
                <span>{t('screenReaderActive')}</span>
              </div>
            )}

            {/* Narrative buttons */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-100 pt-3">
              <button
                onClick={handleNarratePage}
                className="py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl flex items-center justify-center gap-1 shadow-xs cursor-pointer active:scale-95 transition-all text-center"
              >
                <span>{t('narratePage')}</span>
              </button>
              <button
                onClick={stopSpeaking}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-all text-center"
              >
                <span>{t('stopPage')}</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
