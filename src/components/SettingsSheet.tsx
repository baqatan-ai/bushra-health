import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, HardDrive, Moon, Settings, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { FontScalePercent } from '../db/database';

interface SettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsSheet({ isOpen, onClose }: SettingsSheetProps) {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
    dyslexicFont,
    setDyslexicFont,
    largeTargets,
    setLargeTargets,
    showSplashEveryVisit,
    setShowSplashEveryVisit,
    splashSound,
    setSplashSound,
    storagePersisted,
  } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isRtl = language === 'ar';

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-sheet-title"
        data-testid="settings-sheet-dialog"
        onClick={(e) => e.stopPropagation()}
        className="w-[92vw] max-w-sm h-full bg-white dark:bg-[#162222] text-[#1f2a2a] dark:text-slate-100 border-s border-teal-100 dark:border-teal-900 shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-200 dark:border-teal-900">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#095c5c] dark:text-teal-300" />
            <h2 id="settings-sheet-title" className="font-display font-extrabold text-base">
              {language === 'ar' ? 'الإعدادات السريعة وإتاحة الوصول' : 'Quick Settings & Accessibility'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="settings-sheet-close"
            aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-teal-950 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Language */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
              {language === 'ar' ? 'اللغة' : 'Language'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                data-testid="sheet-lang-ar"
                className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#095c5c] text-white border-[#095c5c]'
                    : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                data-testid="sheet-lang-en"
                className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#095c5c] text-white border-[#095c5c]'
                    : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
              {language === 'ar' ? 'المظهر' : 'Theme'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'light', ar: 'فاتح', en: 'Light', Icon: Sun },
                  { id: 'dark', ar: 'داكن', en: 'Dark', Icon: Moon },
                  { id: 'system', ar: 'تلقائي', en: 'System', Icon: Settings },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  data-testid={`sheet-theme-${opt.id}`}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border cursor-pointer flex items-center justify-center gap-1 ${
                    theme === opt.id
                      ? 'bg-[#095c5c] text-white border-[#095c5c]'
                      : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                  }`}
                >
                  <opt.Icon className="w-3.5 h-3.5" />
                  <span>{opt[language]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Font scale */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
              {language === 'ar' ? 'حجم الخط (١٠٠٪ – ١٥٠٪)' : 'Font Scale (100% – 150%)'}
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {([100, 115, 125, 150] as FontScalePercent[]).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => setFontScale(scale)}
                  data-testid={`sheet-font-${scale}`}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer tabular-nums ${
                    fontScale === scale
                      ? 'bg-[#095c5c] text-white border-[#095c5c]'
                      : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                  }`}
                >
                  {scale}%
                </button>
              ))}
            </div>
          </div>

          {/* Accessibility & Splash Switches */}
          <div className="space-y-2">
            {[
              {
                labelAr: 'تباين عالٍ',
                labelEn: 'High contrast',
                checked: highContrast,
                onChange: setHighContrast,
              },
              {
                labelAr: 'تقليل الحركة',
                labelEn: 'Reduced motion',
                checked: reducedMotion,
                onChange: setReducedMotion,
              },
              {
                labelAr: 'تباعد أحرف ميسر',
                labelEn: 'Dyslexia-friendly spacing',
                checked: dyslexicFont,
                onChange: setDyslexicFont,
              },
              {
                labelAr: 'أزرار لمس كبيرة (48px+)',
                labelEn: 'Large touch targets (48px+)',
                checked: largeTargets,
                onChange: setLargeTargets,
              },
              {
                labelAr: 'شاشة الترحيب في كل زيارة',
                labelEn: 'Show splash on every visit',
                checked: showSplashEveryVisit,
                onChange: setShowSplashEveryVisit,
              },
              {
                labelAr: 'صوت شاشة الترحيب',
                labelEn: 'Splash welcome chime',
                checked: splashSound,
                onChange: setSplashSound,
              },
            ].map((item, idx) => (
              <label
                key={idx}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900 cursor-pointer"
              >
                <span className="text-xs font-bold text-[#1f2a2a] dark:text-slate-100">
                  {language === 'ar' ? item.labelAr : item.labelEn}
                </span>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.onChange(e.target.checked)}
                  className="w-5 h-5 accent-[#095c5c] cursor-pointer shrink-0"
                />
              </label>
            ))}
          </div>

          {/* Storage status */}
          <div className="p-3.5 rounded-2xl bg-[#f0f7f7] dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center gap-2.5 text-xs">
            <HardDrive className="w-4 h-4 text-[#095c5c] dark:text-teal-300 shrink-0" />
            <span className="text-[#1f2a2a] dark:text-teal-100 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-300 shrink-0" />
              {storagePersisted
                ? language === 'ar'
                  ? 'التخزين المحلي الدائم مفعّل'
                  : 'Persistent storage granted'
                : language === 'ar'
                  ? 'بياناتكِ محفوظة محلياً في IndexedDB'
                  : 'Saved locally in IndexedDB'}
            </span>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-teal-900">
          <Link
            to="/settings"
            onClick={onClose}
            className="w-full block text-center py-3 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white font-bold text-sm"
          >
            {language === 'ar' ? 'إدارة الملفات العائلية والنسخ الاحتياطي' : 'Manage Family Profiles & Settings'}
          </Link>
        </div>
      </div>
    </div>
  );
}
