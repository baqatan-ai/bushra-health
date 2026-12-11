import React from 'react';
import { FileText, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LegalPage() {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="legal-page">
      <header className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-6 space-y-2 shadow-xs">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#095c5c] dark:text-teal-300" />
          <h1 className="font-display font-black text-xl sm:text-2xl text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar'
              ? 'الخصوصية وإخلاء المسؤولية الطبية وشروط الاستخدام'
              : 'Privacy, Medical Disclaimer & Terms of Use'}
          </h1>
        </div>
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200">
          {language === 'ar' ? 'مسودة للمراجعة النهائية' : 'Draft for Final Clinical/Owner Review'}
        </span>
      </header>

      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-6 space-y-2.5 shadow-xs">
        <h2 className="font-display font-extrabold text-base text-[#095c5c] dark:text-teal-300 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          <span>{language === 'ar' ? '١. سياسة الخصوصية' : '1. Privacy Policy'}</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {language === 'ar'
            ? 'لا تجمع منصة بُشرى أي بيانات شخصية أو طبية، ولا تتطلب إنشاء حساب، ولا تستخدم أدوات تتبّع أو إعلانات. جميع الملفات والقياسات والصور التي تضيفينها تبقى على جهازكِ فقط، ويمكنكِ تصديرها أو حذفها في أي وقت من الإعدادات.'
            : 'Bushra collects no personal or medical data, requires no account, and includes no analytics or ads. All profiles, measurements, and photos stay on your device, and you can export or delete them anytime in Settings.'}
        </p>
      </section>

      <section className="rounded-3xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-6 space-y-2.5 shadow-xs">
        <h2 className="font-display font-extrabold text-base text-rose-900 dark:text-rose-200 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4" />
          <span>{language === 'ar' ? '٢. إخلاء المسؤولية الطبية' : '2. Medical Disclaimer'}</span>
        </h2>
        <p className="text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
          {language === 'ar'
            ? 'المعلومات والحاسبات في بُشرى مخصّصة للتوعية والمساندة الأسرية فقط ولا تغني عن الفحص الطبي المباشر أو التشخيص أو وصف العلاج من الطبيب المختص. في حالات الطوارئ أو عند الشك في أي عرض مقلق، تواصلي مع الطوارئ (9999) أو توجهي لأقرب مركز صحي فوراً.'
            : 'Information and calculators in Bushra are for educational and family support only and do not replace direct medical examination, diagnosis, or treatment. In emergencies or when worried about any symptom, call 9999 or visit the nearest emergency department immediately.'}
        </p>
      </section>

      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-6 space-y-2.5 shadow-xs">
        <h2 className="font-display font-extrabold text-base text-[#095c5c] dark:text-teal-300">
          {language === 'ar' ? '٣. شروط الاستخدام' : '3. Terms of Use'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {language === 'ar'
            ? 'تُقدَّم المنصة مجاناً للاستخدام الشخصي والأسري. تقع على عاتق المستخدمة مسؤولية حفظ نسخة احتياطية (.bushra) عند تغيير الهاتف أو مسح بيانات المتصفح.'
            : 'Bushra is provided free of charge for personal and family use. Users are responsible for exporting a .bushra backup before switching phones or clearing browser storage.'}
        </p>
      </section>
    </div>
  );
}
