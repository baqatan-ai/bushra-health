import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

interface DraftBadgeProps {
  language: 'ar' | 'en';
  source?: string;
}

export const DraftBadge: React.FC<DraftBadgeProps> = ({ language, source }) => {
  if (import.meta.env.PROD) return null;

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-bold"
      role="status"
    >
      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-300" />
      <span>
        {language === 'ar'
          ? 'مسودة (DRAFT – needs Dr Idris review) — لن تظهر في البناء النهائي'
          : 'DRAFT – needs Dr Idris review (hidden in production build)'}
      </span>
      {source && <span className="text-[11px] font-normal opacity-80 ms-auto">{source}</span>}
    </div>
  );
};

export const UnderClinicalReviewCard: React.FC<{ language: 'ar' | 'en'; title?: string }> = ({
  language,
  title,
}) => (
  <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-[#162222] p-6 text-center space-y-2">
    <ShieldAlert className="w-8 h-8 mx-auto text-[#095c5c] dark:text-teal-300" />
    <h3 className="font-bold text-base text-[#1f2a2a] dark:text-slate-100">
      {title ?? (language === 'ar' ? 'المحتوى قيد المراجعة السريرية' : 'Under Clinical Review')}
    </h3>
    <p className="text-sm text-slate-600 dark:text-slate-300">
      {language === 'ar'
        ? 'سيظهر هذا القسم فور اعتماد البيانات من طبيب الأسرة المشرف.'
        : 'This section will appear once the clinical data is signed off.'}
    </p>
  </div>
);
