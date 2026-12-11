import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RouteLabel {
  match: (pathname: string) => boolean;
  ar: string;
  en: string;
  fallback: string;
}

const ROUTE_LABELS: RouteLabel[] = [
  { match: (p) => p.startsWith('/tools/fever-dose'), ar: 'حاسبة جرعة الحرارة', en: 'Fever Dose Calculator', fallback: '/today' },
  { match: (p) => p.startsWith('/tools/growth'), ar: 'منحنى نمو الطفل WHO', en: 'WHO Growth Chart', fallback: '/today' },
  { match: (p) => p.startsWith('/tools/cycle'), ar: 'التخطيط الأسري والدورة', en: 'Cycle & Family Planning', fallback: '/journey' },
  { match: (p) => p.startsWith('/tools/autism-screening'), ar: 'فحص التوحد المبكر (M-CHAT-R)', en: 'Autism Screening (M-CHAT-R)', fallback: '/child/default/vaccines' },
  { match: (p) => p.startsWith('/tools/kick-counter'), ar: 'عدّاد حركات الجنين', en: 'Fetal Kick Counter', fallback: '/today' },
  { match: (p) => p.startsWith('/tools/contractions'), ar: 'مؤقت الانقباضات', en: 'Contraction Timer', fallback: '/today' },
  { match: (p) => p.startsWith('/pregnancy'), ar: 'صحة الحمل والولادة', en: 'Pregnancy & Childbirth', fallback: '/journey' },
  { match: (p) => p.startsWith('/premarital'), ar: 'فحص ما قبل الزواج', en: 'Premarital Screening', fallback: '/journey' },
  { match: (p) => p.startsWith('/breastfeeding'), ar: 'الرضاعة الطبيعية', en: 'Breastfeeding Guide', fallback: '/journey' },
  { match: (p) => p.startsWith('/weaning'), ar: 'الفطام وتغذية الرضيع', en: 'Weaning & Infant Food', fallback: '/journey' },
  { match: (p) => p.startsWith('/womens-health'), ar: 'صحة المرأة وسن الأمان', en: "Women's Wellness", fallback: '/journey' },
  { match: (p) => p.startsWith('/child'), ar: 'بطاقة صحة الطفل', en: 'Child Health Card', fallback: '/today' },
  { match: (p) => p.startsWith('/journey'), ar: 'رحلتي الصحية', en: 'My Health Journey', fallback: '/today' },
  { match: (p) => p.startsWith('/ask'), ar: 'اسألي بُشرى', en: 'Ask Bushra', fallback: '/today' },
  { match: (p) => p.startsWith('/settings'), ar: 'الملفات والإعدادات', en: 'Profiles & Settings', fallback: '/today' },
  { match: (p) => p.startsWith('/about'), ar: 'عن منصة بُشرى', en: 'About Bushra', fallback: '/today' },
  { match: (p) => p.startsWith('/legal'), ar: 'الخصوصية وإخلاء المسؤولية', en: 'Privacy & Legal', fallback: '/today' },
  { match: (p) => p.startsWith('/book'), ar: 'كتاب ذكريات الطفل', en: 'Child Keepsake Book', fallback: '/today' },
  { match: (p) => p.startsWith('/dev/clinical-review'), ar: 'مراجعة المحتوى السريري', en: 'Clinical Review', fallback: '/today' },
];

export default function PageBackBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  // Do not show Back bar on root / Today screen
  if (pathname === '/' || pathname === '/today') {
    return null;
  }

  const matched = ROUTE_LABELS.find((r) => r.match(pathname));
  const fallbackRoute = matched?.fallback ?? '/today';
  const currentTitle = matched ? (language === 'ar' ? matched.ar : matched.en) : '';

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallbackRoute);
    }
  };

  return (
    <div
      className="border-b border-teal-100/80 dark:border-teal-900/70 bg-[#faf9f5]/90 dark:bg-[#0f1717]/90 backdrop-blur-xs"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          data-testid="page-back-btn"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-[#095c5c] dark:text-teal-300 hover:bg-[#f0f7f7] dark:hover:bg-teal-950/70 transition-colors cursor-pointer"
        >
          {isRtl ? (
            <ArrowRight className="w-4 h-4 shrink-0" />
          ) : (
            <ArrowLeft className="w-4 h-4 shrink-0" />
          )}
          <span>{language === 'ar' ? 'رجوع' : 'Back'}</span>
        </button>

        {currentTitle && (
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate">
            {currentTitle}
          </span>
        )}
      </div>
    </div>
  );
}
