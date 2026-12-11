/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import PageBackBar from './components/PageBackBar';
import BottomNav from './components/BottomNav';
import SettingsSheet from './components/SettingsSheet';
import GlobalSearchModal from './components/GlobalSearchModal';
import AboutPage from './components/AboutPage';
import Logo from './components/Logo';
import TodayPage from './components/TodayPage';
import HomeSection from './components/HomeSection';
import PremaritalSection from './components/PremaritalSection';
import FamilyPlanningSection from './components/FamilyPlanningSection';
import PregnancySection from './components/PregnancySection';
import WeaningSection from './components/WeaningSection';
import ChildHealthSection from './components/ChildHealthSection';
import BreastfeedingSection from './components/BreastfeedingSection';
import WomensHealthSection from './components/WomensHealthSection';
import AutismScreeningSection from './components/AutismScreeningSection';
import FeverDoseCalculatorPage from './components/tools/FeverDoseCalculatorPage';
import GrowthChartPage from './components/tools/GrowthChartPage';
import KickCounterPage from './components/tools/KickCounterPage';
import ContractionTimerPage from './components/tools/ContractionTimerPage';
import AskBushraPage from './components/AskBushraPage';
import KeepsakeBookPage from './components/KeepsakeBookPage';
import SettingsPage from './components/SettingsPage';
import DevClinicalReviewPage from './components/DevClinicalReviewPage';
import DevTimeMachineBar from './components/DevTimeMachineBar';
import OfflineIndicator from './components/OfflineIndicator';
import AppSplashScreen from './components/AppSplashScreen';
import { useLanguage } from './context/LanguageContext';

const SECTION_ROUTE_MAP: Record<string, string> = {
  home: '/today',
  premarital: '/premarital',
  planning: '/tools/cycle',
  pregnancy: '/pregnancy/week/12',
  wellness: '/womens-health',
  breastfeeding: '/breastfeeding',
  weaning: '/weaning',
  child: '/child/default/vaccines',
};

function JourneyPortalWrapper() {
  const navigate = useNavigate();
  const handleSelectSection = (sec: string) => {
    navigate(SECTION_ROUTE_MAP[sec] ?? '/today');
  };
  return <HomeSection setActiveSection={handleSelectSection} searchQuery="" />;
}

function BookPlaceholderPage() {
  const { language } = useLanguage();
  return (
    <div className="max-w-2xl mx-auto rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-800 p-6 space-y-2">
      <h1 className="font-display font-extrabold text-xl text-[#095c5c] dark:text-teal-300">
        {language === 'ar' ? 'كتاب ذكريات الطفل' : 'Child Keepsake Book'}
      </h1>
      <p className="text-sm text-slate-700 dark:text-slate-300">
        {language === 'ar'
          ? 'سيتم تفعيل كتاب الذكريات والصور القابل للطباعة في المرحلة الرابعة.'
          : 'The printable keepsake timeline and photo frames unlock in Phase 4.'}
      </p>
    </div>
  );
}

function AppShell() {
  const {
    isReady,
    language,
    fontScale,
    highContrast,
    dyslexicFont,
    largeTargets,
    reducedMotion,
    showSplashEveryVisit,
    firstVisitCompleted,
    markFirstVisitCompleted,
    t,
  } = useLanguage();

  const [splashDismissedThisSession, setSplashDismissedThisSession] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsSheetOpen, setIsSettingsSheetOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const shouldShowSplash =
    isReady &&
    !splashDismissedThisSession &&
    (!firstVisitCompleted || showSplashEveryVisit);

  const handleSplashDone = () => {
    setSplashDismissedThisSession(true);
    if (!firstVisitCompleted) {
      markFirstVisitCompleted();
    }
  };

  const sizeClass =
    fontScale >= 140
      ? 'accessibility-size-xlarge'
      : fontScale >= 115
        ? 'accessibility-size-large'
        : '';

  return (
    <div
      className={`min-h-screen bg-[#faf9f5] dark:bg-[#0f1717] flex flex-col font-sans text-[#1f2a2a] dark:text-slate-100 ${sizeClass} ${
        highContrast ? 'high-contrast' : ''
      } ${dyslexicFont ? 'font-dyslexic' : ''} ${
        largeTargets ? 'accessibility-large-targets' : ''
      } ${reducedMotion ? 'reduced-motion' : ''}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      id="app-root-frame"
    >
      <Navigation
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSettings={() => setIsSettingsSheetOpen(true)}
      />
      <PageBackBar />

      <main
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-8 pb-24 lg:pb-10"
        id="main-content-flow"
      >
        <Routes>
          <Route path="/" element={<Navigate to="/today" replace />} />
          <Route path="/today" element={<TodayPage />} />
          <Route path="/journey" element={<JourneyPortalWrapper />} />
          <Route path="/pregnancy" element={<PregnancySection />} />
          <Route path="/pregnancy/week/:week" element={<PregnancySection />} />
          <Route path="/child" element={<ChildHealthSection />} />
          <Route path="/child/:id/month/:month" element={<ChildHealthSection />} />
          <Route path="/child/:id/vaccines" element={<ChildHealthSection />} />
          <Route path="/tools/fever-dose" element={<FeverDoseCalculatorPage />} />
          <Route path="/tools/growth" element={<GrowthChartPage />} />
          <Route path="/tools/kick-counter" element={<KickCounterPage />} />
          <Route path="/tools/contractions" element={<ContractionTimerPage />} />
          <Route path="/tools/cycle" element={<FamilyPlanningSection />} />
          <Route
            path="/tools/autism-screening"
            element={<AutismScreeningSection language={language} isRtl={language === 'ar'} />}
          />
          <Route path="/premarital" element={<PremaritalSection />} />
          <Route path="/breastfeeding" element={<BreastfeedingSection />} />
          <Route path="/weaning" element={<WeaningSection />} />
          <Route path="/womens-health" element={<WomensHealthSection />} />
          <Route path="/ask" element={<AskBushraPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/book/:id" element={<KeepsakeBookPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          {import.meta.env.DEV && (
            <Route path="/dev/clinical-review" element={<DevClinicalReviewPage />} />
          )}
          <Route path="*" element={<Navigate to="/today" replace />} />
        </Routes>
      </main>

      <footer
        className="bg-white dark:bg-[#162222] border-t border-teal-100 dark:border-teal-900 mt-8 pb-20 lg:pb-8"
        id="platform-footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <Logo />
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-md">
              {t('footerDesc')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-bold text-[#095c5c] dark:text-teal-300">
            <Link to="/tools/fever-dose" className="hover:underline">
              {t('feverDose')}
            </Link>
            <Link to="/tools/growth" className="hover:underline">
              {t('growthTool')}
            </Link>
            <Link to="/ask" className="hover:underline">
              {language === 'ar' ? 'اسألي بشرى' : 'Ask Bushra'}
            </Link>
            <Link to="/settings" className="hover:underline">
              {t('settings')}
            </Link>
            {import.meta.env.DEV && (
              <Link to="/dev/clinical-review" className="text-amber-700 dark:text-amber-300 hover:underline">
                Clinical Review (Dev)
              </Link>
            )}
          </div>
        </div>
      </footer>

      <BottomNav />
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <SettingsSheet isOpen={isSettingsSheetOpen} onClose={() => setIsSettingsSheetOpen(false)} />
      {shouldShowSplash && <AppSplashScreen onComplete={handleSplashDone} />}
      <OfflineIndicator />
      <DevTimeMachineBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
