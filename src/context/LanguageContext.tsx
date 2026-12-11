/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SETTINGS,
  db,
  type AppLanguage,
  type AppSettings,
  type AppTheme,
  type FontScalePercent,
  type UserProfile,
} from '../db/database';
import {
  checkStoragePersisted,
  loadSettingsFromDb,
  requestPersistentStorage,
  runLegacyLocalStorageMigration,
  saveSettingToDb,
} from '../db/migration';
import { getMuscatToday } from '../lib/dates';

export type LegacyFontSize = 'normal' | 'large' | 'xlarge';

interface LanguageContextType {
  isReady: boolean;
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  resolvedTheme: 'light' | 'dark';
  fontScale: FontScalePercent;
  setFontScale: (scale: FontScalePercent) => void;
  fontSize: LegacyFontSize;
  setFontSize: (size: LegacyFontSize) => void;
  highContrast: boolean;
  setHighContrast: (active: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (active: boolean) => void;
  dyslexicFont: boolean;
  setDyslexicFont: (active: boolean) => void;
  largeTargets: boolean;
  setLargeTargets: (active: boolean) => void;
  speechEnabled: boolean;
  setSpeechEnabled: (active: boolean) => void;
  showSplashEveryVisit: boolean;
  setShowSplashEveryVisit: (active: boolean) => void;
  splashSound: boolean;
  setSplashSound: (active: boolean) => void;
  firstVisitCompleted: boolean;
  markFirstVisitCompleted: () => void;
  profiles: UserProfile[];
  activeProfile: UserProfile | null;
  setActiveProfileId: (id: string | null) => void;
  refreshProfiles: () => Promise<void>;
  storagePersisted: boolean | null;
  timeMachineDate: string | null;
  setTimeMachineDate: (iso: string | null) => void;
  todayDate: Date;
  t: (key: string) => string;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<AppLanguage, Record<string, string>> = {
  ar: {
    appName: 'بُشرى',
    appSub: 'منصة صحة المرأة والطفل',
    searchPlaceholder: 'ابحثي عن خدمة، حاسبة، أو موضوع...',
    clear: 'مسح',
    menu: 'القائمة',
    home: 'اليوم',
    today: 'اليوم',
    journey: 'رحلتي',
    premarital: 'فحص قبل الزواج',
    planning: 'التخطيط الأسري',
    pregnancy: 'صحة الحمل والولادة',
    wellness: 'صحة المرأة وسن الأمان',
    breastfeeding: 'الرضاعة الطبيعية',
    weaning: 'الأطعمة ومفكرة الفطام',
    child: 'صحة ومتابعة الطفل',
    feverDose: 'حاسبة جرعة الحرارة',
    growthTool: 'منحنى نمو الطفل (WHO)',
    settings: 'الإعدادات والملفات',
    accessibilityTitle: 'لوحة تيسير الوصول',
    accessibilityDesc: 'خصصي حجم الخط والتباين وسهولة التصفح بما يناسبكِ',
    fontScale: 'حجم خط القراءة:',
    fontScaleNormal: 'قياسي',
    fontScaleLarge: 'كبير',
    fontScaleXLarge: 'عريض جداً',
    highContrastMode: 'نمط التباين العالي',
    dyslexiaFontMode: 'خط ميسر لصعوبات القراءة',
    largeTargetsMode: 'تكبير مساحات الأزرار واللمس',
    screenReaderMode: 'القارئ الصوتي التلقائي (TTS)',
    screenReaderActive: 'اضغطي على أي عنوان لقراءته صوتياً',
    accessibilityToggleBtn: 'تيسير الوصول',
    narratePage: 'اقرئي الصفحة بصوت مسموع',
    stopPage: 'إيقاف القراءة',
    emergencyTitle: 'مركز الاتصال والاستفسارات الطبية',
    emergencyDesc:
      'يمكنكِ الاتصال بمركز الاتصال الوطني الموحد للاستفسارات الطبية بسلطنة عُمان (24441999) على مدار الساعة.',
    emergencyBtn: 'اتصلي بالهاتف ٢٤٤٤١٩٩٩',
    footerDesc:
      'منصة بُشرى لصحة المرأة والطفل في سلطنة عُمان. جميع البيانات والملفات تُحفظ محلياً على جهازكِ فقط ولا تُرسل لأي خادم.',
    heroTitlePart1: 'نرافقكِ في شتى أطوار',
    heroTitlePart2: 'صحتكِ، زواجكِ، وأمومتكِ',
    heroDesc: 'حاسبات سريرية آمنة، تتبع للحمل والنمو، ورفيق صحي يعمل بالكامل من هاتفكِ.',
  },
  en: {
    appName: 'Bushra',
    appSub: 'Women & Child Health Platform',
    searchPlaceholder: 'Search tools, calculators, or topics...',
    clear: 'Clear',
    menu: 'Menu',
    home: 'Today',
    today: 'Today',
    journey: 'My Journey',
    premarital: 'Premarital Screening',
    planning: 'Family Planning',
    pregnancy: 'Pregnancy & Childbirth',
    wellness: "Women's Health & Menopause",
    breastfeeding: 'Breastfeeding',
    weaning: 'Weaning Guide',
    child: 'Child Health & Vaccines',
    feverDose: 'Fever Dose Calculator',
    growthTool: 'WHO Child Growth',
    settings: 'Settings & Profiles',
    accessibilityTitle: 'Accessibility Hub',
    accessibilityDesc: 'Adjust text size, contrast, and motion for comfortable reading.',
    fontScale: 'Text Reading Scale:',
    fontScaleNormal: 'Standard',
    fontScaleLarge: 'Large',
    fontScaleXLarge: 'Extra Large',
    highContrastMode: 'High Contrast Mode',
    dyslexiaFontMode: 'Dyslexia-Friendly Spacing',
    largeTargetsMode: 'Large Touch Targets (48px+)',
    screenReaderMode: 'Tap-to-Speak Assistant (TTS)',
    screenReaderActive: 'Tap any title to hear it read aloud.',
    accessibilityToggleBtn: 'Accessibility',
    narratePage: 'Read Page Aloud',
    stopPage: 'Stop Reading',
    emergencyTitle: 'Oman National Health Contact Center',
    emergencyDesc:
      'Call the Sultanate of Oman Unified Medical Contact Center (24441999) for 24/7 clinical guidance and support.',
    emergencyBtn: 'Call +968 24441999',
    footerDesc:
      'Bushra Women & Child Health Platform — Sultanate of Oman. All personal data stays privately on your device.',
    heroTitlePart1: 'With You in Every Phase of',
    heroTitlePart2: 'Your Health, Marriage, and Motherhood',
    heroDesc:
      'Clinically safe calculators, pregnancy and WHO child growth tracking, fully private on your phone.',
  },
};

function mapScaleToLegacy(scale: FontScalePercent): LegacyFontSize {
  if (scale >= 140) return 'xlarge';
  if (scale >= 115) return 'large';
  return 'normal';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [storagePersisted, setStoragePersisted] = useState<boolean | null>(null);
  const [timeMachineDate, setTimeMachineDate] = useState<string | null>(null);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const refreshProfiles = useCallback(async () => {
    const list = await db.profiles.toArray();
    setProfiles(list.filter((p) => p.status !== 'loss_archived'));
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      await runLegacyLocalStorageMigration(db);
      const [loadedSettings, loadedProfiles] = await Promise.all([
        loadSettingsFromDb(db),
        db.profiles.toArray(),
      ]);
      // Phase 1 durability: request persistent storage silently
      await requestPersistentStorage();
      const persisted = await checkStoragePersisted();

      if (!active) return;
      setSettings(loadedSettings);
      setProfiles(loadedProfiles.filter((p) => p.status !== 'loss_archived'));
      setStoragePersisted(persisted);
      setIsReady(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    settings.theme === 'system'
      ? systemPrefersDark
        ? 'dark'
        : 'light'
      : settings.theme;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    document.documentElement.style.fontSize = `${(16 * settings.fontScale) / 100}px`;
  }, [settings.language, settings.fontScale, resolvedTheme]);

  const updateSetting = useCallback(
    <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      void saveSettingToDb(db, key, value);
    },
    []
  );

  const setLanguage = (lang: AppLanguage) => updateSetting('language', lang);
  const setTheme = (theme: AppTheme) => updateSetting('theme', theme);
  const setFontScale = (scale: FontScalePercent) => updateSetting('fontScale', scale);
  const setFontSize = (size: LegacyFontSize) => {
    const scale: FontScalePercent = size === 'xlarge' ? 150 : size === 'large' ? 125 : 100;
    updateSetting('fontScale', scale);
  };
  const setHighContrast = (val: boolean) => updateSetting('highContrast', val);
  const setReducedMotion = (val: boolean) => updateSetting('reducedMotion', val);
  const setDyslexicFont = (val: boolean) => updateSetting('dyslexicFont', val);
  const setLargeTargets = (val: boolean) => updateSetting('largeTargets', val);
  const setSpeechEnabled = (val: boolean) => {
    updateSetting('speechEnabled', val);
    if (!val) stopSpeaking();
  };
  const setShowSplashEveryVisit = (val: boolean) => updateSetting('showSplashEveryVisit', val);
  const setSplashSound = (val: boolean) => updateSetting('splashSound', val);
  const markFirstVisitCompleted = () => updateSetting('firstVisitCompleted', true);
  const setActiveProfileId = (id: string | null) => updateSetting('activeProfileId', id);

  const activeProfile =
    profiles.find((p) => p.id === settings.activeProfileId) ?? profiles[0] ?? null;

  const t = (key: string): string =>
    translations[settings.language][key] || translations.ar[key] || key;

  const speakText = (text: string) => {
    if (!settings.speechEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = settings.language === 'ar' ? 'ar-OM' : 'en-US';
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) =>
        settings.language === 'ar' ? v.lang.startsWith('ar') : v.lang.startsWith('en')
      );
      if (preferred) utterance.voice = preferred;
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore synthesis errors
    }
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const todayDate = getMuscatToday(import.meta.env.DEV ? timeMachineDate : null);

  return (
    <LanguageContext.Provider
      value={{
        isReady,
        language: settings.language,
        setLanguage,
        theme: settings.theme,
        setTheme,
        resolvedTheme,
        fontScale: settings.fontScale,
        setFontScale,
        fontSize: mapScaleToLegacy(settings.fontScale),
        setFontSize,
        highContrast: settings.highContrast,
        setHighContrast,
        reducedMotion: settings.reducedMotion,
        setReducedMotion,
        dyslexicFont: settings.dyslexicFont,
        setDyslexicFont,
        largeTargets: settings.largeTargets,
        setLargeTargets,
        speechEnabled: settings.speechEnabled,
        setSpeechEnabled,
        showSplashEveryVisit: settings.showSplashEveryVisit,
        setShowSplashEveryVisit,
        splashSound: settings.splashSound,
        setSplashSound,
        firstVisitCompleted: settings.firstVisitCompleted,
        markFirstVisitCompleted,
        profiles,
        activeProfile,
        setActiveProfileId,
        refreshProfiles,
        storagePersisted,
        timeMachineDate,
        setTimeMachineDate,
        todayDate,
        t,
        speakText,
        stopSpeaking,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
