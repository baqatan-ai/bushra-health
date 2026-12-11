import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Baby, Compass, HelpCircle, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function BottomNav() {
  const { language, activeProfile } = useLanguage();
  const { pathname } = useLocation();

  const childRoute =
    activeProfile?.type === 'child'
      ? `/child/${activeProfile.id}/vaccines`
      : '/child/default/vaccines';

  const tabs = [
    {
      id: 'today',
      to: '/today',
      labelAr: 'اليوم',
      labelEn: 'Today',
      icon: Home,
      isActive: pathname === '/' || pathname.startsWith('/today'),
    },
    {
      id: 'journey',
      to: '/journey',
      labelAr: 'رحلتي',
      labelEn: 'My Journey',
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
      id: 'child',
      to: childRoute,
      labelAr: 'بطاقة الطفل',
      labelEn: 'Child Card',
      icon: Baby,
      isActive:
        pathname.startsWith('/child') ||
        pathname.startsWith('/tools/growth') ||
        pathname.startsWith('/tools/fever-dose') ||
        pathname.startsWith('/tools/autism-screening'),
    },
    {
      id: 'ask',
      to: '/ask',
      labelAr: 'اسألي بشرى',
      labelEn: 'Ask Bushra',
      icon: HelpCircle,
      isActive: pathname.startsWith('/ask'),
    },
  ];

  return (
    <nav
      aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 dark:bg-[#162222]/95 backdrop-blur-md border-t border-teal-100 dark:border-teal-900 shadow-lg pb-[env(safe-area-inset-bottom)]"
      id="mobile-bottom-nav"
    >
      <div className="grid grid-cols-4 max-w-lg mx-auto px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.id}
              to={tab.to}
              data-testid={`bottom-nav-${tab.id}`}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-14 py-1.5 px-1 text-center transition-colors ${
                tab.isActive
                  ? 'text-[#095c5c] dark:text-teal-300 font-extrabold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#095c5c] dark:hover:text-teal-200 font-semibold'
              }`}
            >
              <span
                className={`px-3 py-1 rounded-full transition-colors ${
                  tab.isActive ? 'bg-[#f0f7f7] dark:bg-teal-950/80' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-[11px] leading-tight truncate max-w-full">
                {language === 'ar' ? tab.labelAr : tab.labelEn}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
