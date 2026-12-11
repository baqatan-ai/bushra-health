/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import {
  Baby,
  Calendar,
  Compass,
  Heart,
  Menu,
  Moon,
  Ruler,
  Settings,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PWAInstallButton from './PWAInstallButton';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, resolvedTheme, setTheme, t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { to: '/today', label: t('today'), icon: Heart },
    { to: '/tools/fever-dose', label: t('feverDose'), icon: ShieldCheck },
    { to: '/tools/growth', label: t('growthTool'), icon: Ruler },
    { to: '/tools/cycle', label: t('planning'), icon: Calendar },
    { to: '/journey', label: t('journey'), icon: Compass },
    { to: '/child/default/vaccines', label: t('child'), icon: Baby },
    { to: '/settings', label: t('settings'), icon: Settings },
  ];

  const isRouteActive = (to: string) =>
    location.pathname === to || (to !== '/today' && location.pathname.startsWith(to));

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#162222]/95 backdrop-blur-md border-b border-teal-100 dark:border-teal-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/today"
            onClick={() => setIsOpen(false)}
            className="group shrink-0"
            id="brand-logo"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            <nav className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#095c5c] text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-teal-950'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              data-testid="header-theme-toggle"
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-xl border border-slate-200 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#095c5c] dark:text-teal-300 cursor-pointer"
            >
              {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="flex bg-slate-100 dark:bg-[#0f1717] p-0.5 rounded-full text-xs font-bold border border-slate-200 dark:border-teal-800">
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                data-testid="lang-ar-btn"
                className={`px-2.5 py-1 rounded-full cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#095c5c] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                عربي
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                data-testid="lang-en-btn"
                className={`px-2.5 py-1 rounded-full cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#095c5c] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                EN
              </button>
            </div>

            <PWAInstallButton variant="navbar" />
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              data-testid="mobile-theme-toggle"
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg border border-slate-200 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#095c5c] dark:text-teal-300 cursor-pointer"
            >
              {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              data-testid="mobile-lang-toggle"
              className="px-2.5 py-1.5 text-xs font-extrabold bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-800 rounded-lg text-[#095c5c] dark:text-teal-300 cursor-pointer"
            >
              {language === 'ar' ? 'EN' : 'عربي'}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-teal-950 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div
          className="lg:hidden bg-white dark:bg-[#162222] border-b border-teal-100 dark:border-teal-900 max-h-[80vh] overflow-y-auto p-3 space-y-1.5"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold ${
                  active
                    ? 'bg-[#095c5c] text-white'
                    : 'text-slate-800 dark:text-slate-100 hover:bg-teal-50 dark:hover:bg-teal-950'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-100 dark:border-teal-900">
            <PWAInstallButton variant="card" />
          </div>
        </div>
      )}
    </header>
  );
}
