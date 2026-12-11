/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import {
  Baby,
  ChevronDown,
  Compass,
  HelpCircle,
  Home,
  Search,
  Settings,
  User,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavigationProps {
  onOpenSearch: () => void;
  onOpenSettings: () => void;
}

export default function Navigation({ onOpenSearch, onOpenSettings }: NavigationProps) {
  const { language, profiles, activeProfile, setActiveProfileId, t } = useLanguage();
  const { pathname } = useLocation();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const childRoute =
    activeProfile?.type === 'child'
      ? `/child/${activeProfile.id}/vaccines`
      : '/child/default/vaccines';

  const navItems = [
    {
      to: '/today',
      label: t('today'),
      icon: Home,
      isActive: pathname === '/' || pathname.startsWith('/today'),
    },
    {
      to: '/journey',
      label: t('journey'),
      icon: Compass,
      isActive:
        pathname.startsWith('/journey') ||
        pathname.startsWith('/premarital') ||
        pathname.startsWith('/pregnancy') ||
        pathname.startsWith('/breastfeeding') ||
        pathname.startsWith('/weaning') ||
        pathname.startsWith('/womens-health') ||
        pathname.startsWith('/tools/cycle'),
    },
    {
      to: childRoute,
      label: language === 'ar' ? 'بطاقة الطفل' : 'Child Card',
      icon: Baby,
      isActive:
        pathname.startsWith('/child') ||
        pathname.startsWith('/tools/growth') ||
        pathname.startsWith('/tools/fever-dose') ||
        pathname.startsWith('/tools/autism-screening'),
    },
    {
      to: '/ask',
      label: language === 'ar' ? 'اسألي بشرى' : 'Ask Bushra',
      icon: HelpCircle,
      isActive: pathname.startsWith('/ask'),
    },
  ];

  const activeProfileLabel = activeProfile
    ? activeProfile.type === 'child'
      ? activeProfile.name
      : activeProfile.type === 'pregnancy'
        ? activeProfile.nickname || (language === 'ar' ? 'الحمل' : 'Pregnancy')
        : activeProfile.nickname || (language === 'ar' ? 'الدورة' : 'Cycle')
    : language === 'ar'
      ? 'ملفي'
      : 'Profile';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#162222]/95 backdrop-blur-md border-b border-teal-100 dark:border-teal-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-[10px] sm:px-6 lg:px-8">
        <div className="flex justify-between items-center min-h-[56px] sm:h-16 py-1.5 gap-[6px] sm:gap-2 min-w-0">
          <Link to="/today" className="group min-w-0 shrink" id="brand-logo">
            <Logo />
          </Link>

          {/* Desktop 4-tab navigation */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                    item.isActive
                      ? 'bg-[#095c5c] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-[#f0f7f7] dark:hover:bg-teal-950'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Header Controls: Search, Profile Switcher, Settings Sheet */}
          <div className="flex items-center gap-[6px] sm:gap-2 shrink-0">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              data-testid="header-search-btn"
              aria-label={language === 'ar' ? 'فتح البحث' : 'Open search'}
              className="flex items-center justify-center gap-2 w-[40px] h-[40px] md:w-auto md:px-3.5 rounded-xl border border-slate-200 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 hover:border-[#095c5c] text-xs font-bold cursor-pointer transition-colors shrink-0"
            >
              <Search className="w-4 h-4 text-[#095c5c] dark:text-teal-300 shrink-0" />
              <span className="hidden md:inline">
                {language === 'ar' ? 'بحث...' : 'Search...'}
              </span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 text-slate-500 dark:text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Profile Switcher */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                data-testid="header-profile-switcher"
                aria-expanded={profileMenuOpen}
                className="flex items-center gap-1 px-[8px] sm:px-3 h-[40px] rounded-xl border border-teal-200 dark:border-teal-800 bg-[#f0f7f7] dark:bg-teal-950/70 text-[#095c5c] dark:text-teal-200 text-[12px] sm:text-xs font-bold cursor-pointer max-w-[92px] sm:max-w-[160px]"
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{activeProfileLabel}</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70 hidden sm:inline" />
              </button>

              {profileMenuOpen && (
                <div
                  className="absolute end-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-800 shadow-xl p-2 z-50 space-y-1"
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                >
                  {profiles.length === 0 ? (
                    <p className="text-xs text-slate-600 dark:text-slate-300 px-3 py-2">
                      {language === 'ar' ? 'لا توجد ملفات محفوظة بعد.' : 'No profiles saved yet.'}
                    </p>
                  ) : (
                    profiles.map((p) => {
                      const label =
                        p.type === 'child'
                          ? p.name
                          : p.type === 'pregnancy'
                            ? p.nickname || (language === 'ar' ? 'ملف الحمل' : 'Pregnancy')
                            : p.nickname || (language === 'ar' ? 'ملف الدورة' : 'Cycle');
                      const selected = activeProfile?.id === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setActiveProfileId(p.id);
                            setProfileMenuOpen(false);
                          }}
                          className={`w-full text-start px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                            selected
                              ? 'bg-[#095c5c] text-white'
                              : 'text-[#1f2a2a] dark:text-slate-100 hover:bg-[#f0f7f7] dark:hover:bg-teal-950'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })
                  )}
                  <div className="pt-1 border-t border-slate-200 dark:border-teal-900">
                    <Link
                      to="/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block text-center py-2 rounded-xl text-xs font-extrabold text-[#a86829] dark:text-[#e5a463] hover:bg-[#fcf6ef] dark:hover:bg-teal-950"
                    >
                      {language === 'ar' ? '+ إدارة أو إضافة ملف' : '+ Manage or Add Profile'}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Settings Sheet Trigger */}
            <button
              type="button"
              onClick={onOpenSettings}
              data-testid="header-settings-btn"
              aria-label={language === 'ar' ? 'الإعدادات السريعة' : 'Quick settings'}
              className="w-[40px] h-[40px] rounded-xl border border-slate-200 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#095c5c] dark:text-teal-300 hover:border-[#095c5c] cursor-pointer flex items-center justify-center shrink-0"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
