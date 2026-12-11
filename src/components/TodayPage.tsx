import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Baby,
  Calendar,
  Clock,
  Heart,
  Ruler,
  Settings,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { createProfile } from '../db/profiles';
import {
  calculateChildAges,
  calculateCycleSummary,
  calculatePregnancyProgress,
  formatCivilDate,
  formatGregorianDate,
  formatHijriDate,
  parseCivilDate,
} from '../lib/dates';

type OnboardingStep = 'choose' | 'details';
type OnboardingChoice = 'cycle' | 'pregnancy' | 'child';

export default function TodayPage() {
  const {
    language,
    profiles,
    activeProfile,
    refreshProfiles,
    todayDate,
  } = useLanguage();
  const isRtl = language === 'ar';

  const [step, setStep] = useState<OnboardingStep>('choose');
  const [choice, setChoice] = useState<OnboardingChoice>('pregnancy');
  const [dateInput, setDateInput] = useState<string>(() => formatCivilDate(todayDate));
  const [childName, setChildName] = useState<string>('');
  const [childSex, setChildSex] = useState<'boy' | 'girl'>('girl');
  const [gaWeeks, setGaWeeks] = useState<number>(40);
  const [skippedOnboarding, setSkippedOnboarding] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const handleSaveOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateInput) return;
    setSaving(true);
    try {
      if (choice === 'cycle') {
        await createProfile({
          type: 'cycle',
          lastPeriodDate: dateInput,
          averageCycleLength: 28,
          tryingToConceive: true,
        });
      } else if (choice === 'pregnancy') {
        await createProfile({
          type: 'pregnancy',
          datingMethod: 'lmp',
          lmpDate: dateInput,
          cycleLengthDays: 28,
          numberOfBabies: 1,
        });
      } else {
        await createProfile({
          type: 'child',
          name: childName.trim() || (language === 'ar' ? 'طفلي' : 'My Child'),
          sex: childSex,
          birthDate: dateInput,
          gestationalAgeAtBirthWeeks: gaWeeks,
          gestationalAgeAtBirthDays: 0,
        });
      }
      await refreshProfiles();
    } finally {
      setSaving(false);
    }
  };

  const renderHeroForProfile = () => {
    if (!activeProfile) return null;

    if (activeProfile.type === 'pregnancy') {
      const prog = calculatePregnancyProgress(
        {
          datingMethod: activeProfile.datingMethod,
          lmpDate: activeProfile.lmpDate,
          cycleLengthDays: activeProfile.cycleLengthDays,
          eddDate: activeProfile.eddDate,
          ivfTransferDate: activeProfile.ivfTransferDate,
          ivfEmbryoDay: activeProfile.ivfEmbryoDay,
        },
        todayDate
      );
      const targetWeek = Math.min(40, Math.max(4, Math.round(prog.weeks / 4) * 4 || 4));
      return (
        <section className="rounded-3xl bg-gradient-to-br from-[#095c5c] to-[#063f3f] text-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
              {language === 'ar' ? 'رحلة الحمل' : 'Pregnancy Journey'}
            </span>
            <span className="text-xs text-teal-100 tabular-nums">
              {formatHijriDate(todayDate, language)}
            </span>
          </div>
          <div className="space-y-1">
            <h1 className="font-display font-black text-2xl sm:text-3xl tabular-nums">
              {language === 'ar'
                ? `الأسبوع ${prog.weeks}، اليوم ${prog.days}`
                : `Week ${prog.weeks}, Day ${prog.days}`}
            </h1>
            <p className="text-sm text-teal-100 tabular-nums">
              {language === 'ar'
                ? `متبقي ${prog.daysRemaining} يوماً حتى موعد الولادة المتوقع (${formatGregorianDate(parseCivilDate(prog.eddIso), language)})`
                : `${prog.daysRemaining} days remaining until estimated due date (${formatGregorianDate(parseCivilDate(prog.eddIso), language)})`}
            </p>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#cc843c] rounded-full transition-all"
              style={{ width: `${prog.progressPercent}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to={`/pregnancy/week/${targetWeek}`}
              className="px-4 py-2 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-xs font-bold"
            >
              {language === 'ar' ? 'تفاصيل هذا الأسبوع' : 'View Week Details'}
            </Link>
            <Link
              to="/settings"
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
            >
              {language === 'ar' ? 'إدارة الملف' : 'Manage Profile'}
            </Link>
          </div>
        </section>
      );
    }

    if (activeProfile.type === 'child') {
      const ages = calculateChildAges(
        activeProfile.birthDate,
        activeProfile.gestationalAgeAtBirthWeeks,
        activeProfile.gestationalAgeAtBirthDays,
        todayDate
      );
      return (
        <section className="rounded-3xl bg-gradient-to-br from-[#095c5c] to-[#063f3f] text-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
              {activeProfile.name}
            </span>
            <span className="text-xs text-teal-100 tabular-nums">
              {formatHijriDate(todayDate, language)}
            </span>
          </div>
          <div className="space-y-1">
            <h1 className="font-display font-black text-2xl sm:text-3xl tabular-nums">
              {language === 'ar'
                ? `${ages.chronological.completedMonths} شهراً و ${ages.chronological.daysPart} يوماً`
                : `${ages.chronological.completedMonths} months, ${ages.chronological.daysPart} days`}
            </h1>
            {ages.useCorrectedAge && ages.corrected && (
              <p className="text-xs font-bold text-[#f6e7d4]">
                {language === 'ar'
                  ? `العمر المصحح (للخدج): ${ages.corrected.completedMonths} شهراً و ${ages.corrected.daysPart} يوماً`
                  : `Corrected age (preterm): ${ages.corrected.completedMonths} months, ${ages.corrected.daysPart} days`}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to={`/child/${activeProfile.id}/vaccines`}
              className="px-4 py-2 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-xs font-bold"
            >
              {language === 'ar' ? 'سجل التطعيمات' : 'Vaccination Record'}
            </Link>
            <Link
              to="/tools/growth"
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
            >
              {language === 'ar' ? 'منحنى النمو WHO' : 'WHO Growth Chart'}
            </Link>
          </div>
        </section>
      );
    }

    const cycle = calculateCycleSummary(
      activeProfile.lastPeriodDate,
      activeProfile.averageCycleLength,
      todayDate
    );
    return (
      <section className="rounded-3xl bg-gradient-to-br from-[#095c5c] to-[#063f3f] text-white p-6 shadow-md space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            {language === 'ar' ? 'متابعة الدورة والخصوبة' : 'Cycle & Fertility'}
          </span>
          <span className="text-xs text-teal-100 tabular-nums">
            {formatHijriDate(todayDate, language)}
          </span>
        </div>
        <h1 className="font-display font-black text-2xl sm:text-3xl tabular-nums">
          {language === 'ar' ? `اليوم ${cycle.currentCycleDay} من الدورة` : `Cycle Day ${cycle.currentCycleDay}`}
        </h1>
        <p className="text-sm text-teal-100 tabular-nums">
          {language === 'ar'
            ? `الدورة القادمة المتوقعة: ${cycle.nextPeriodIso}`
            : `Next estimated period: ${cycle.nextPeriodIso}`}
        </p>
        <Link
          to="/tools/cycle"
          className="inline-block px-4 py-2 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-xs font-bold"
        >
          {language === 'ar' ? 'فتح حاسبة التخطيط' : 'Open Cycle Tracker'}
        </Link>
      </section>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="today-page">
      {/* 3-Tap Onboarding when no profile exists */}
      {profiles.length === 0 && !skippedOnboarding && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border-2 border-[#095c5c] dark:border-teal-500 p-5 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#095c5c] dark:text-teal-300 font-extrabold text-sm">
              <Sparkles className="w-4 h-4 text-[#cc843c]" />
              <span>{language === 'ar' ? 'خطوة واحدة لبداية رحلتكِ' : 'Quick 3-Tap Start'}</span>
            </div>
            <button
              type="button"
              onClick={() => setSkippedOnboarding(true)}
              className="text-xs font-bold text-slate-600 dark:text-slate-300 underline cursor-pointer"
            >
              {language === 'ar' ? 'استخدمي الحاسبات مباشرة' : 'Use tools directly'}
            </button>
          </div>

          {step === 'choose' ? (
            <div className="space-y-3">
              <h1 className="font-display font-black text-xl sm:text-2xl text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar' ? 'أين أنتِ في رحلتكِ اليوم؟' : 'Where are you in your journey?'}
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: 'cycle',
                      icon: Calendar,
                      ar: 'أخطط للحمل / أتابع دورتي',
                      en: 'Trying to conceive / Cycle',
                    },
                    {
                      id: 'pregnancy',
                      icon: Clock,
                      ar: 'أنا حامل الآن',
                      en: 'I am pregnant',
                    },
                    {
                      id: 'child',
                      icon: Baby,
                      ar: 'لديّ طفل (٠–٦ سنوات)',
                      en: 'I have a child (0–6y)',
                    },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setChoice(opt.id);
                        setStep('details');
                      }}
                      className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 dark:border-teal-900 bg-[#faf9f5] dark:bg-[#0f1717] hover:border-[#095c5c] text-start cursor-pointer transition-all"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#095c5c]/10 text-[#095c5c] dark:text-teal-300 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-bold text-[#1f2a2a] dark:text-slate-100">
                        {opt[language]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveOnboarding} className="space-y-4">
              <h2 className="font-display font-bold text-lg text-[#1f2a2a] dark:text-slate-100">
                {choice === 'child'
                  ? language === 'ar'
                    ? 'أدخلي تاريخ ميلاد الطفل'
                    : "Enter your child's birth date"
                  : language === 'ar'
                    ? 'أدخلي أول يوم من آخر دورة شهرية'
                    : 'Enter the first day of your last period'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    {choice === 'child'
                      ? language === 'ar'
                        ? 'تاريخ الميلاد'
                        : 'Birth date'
                      : language === 'ar'
                        ? 'التاريخ'
                        : 'Date'}
                  </span>
                  <input
                    type="date"
                    required
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold"
                  />
                </label>

                {choice === 'child' && (
                  <>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {language === 'ar' ? 'اسم الطفل أو لقبه' : 'Child name / nickname'}
                      </span>
                      <input
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder={language === 'ar' ? 'مثال: نوف' : 'e.g. Nouf'}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold"
                      />
                    </label>
                    <div className="flex gap-2">
                      {(['girl', 'boy'] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setChildSex(s)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                            childSex === s
                              ? 'bg-[#095c5c] text-white border-[#095c5c]'
                              : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                          }`}
                        >
                          {s === 'girl'
                            ? language === 'ar'
                              ? 'بنت'
                              : 'Girl'
                            : language === 'ar'
                              ? 'ولد'
                              : 'Boy'}
                        </button>
                      ))}
                    </div>
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        {language === 'ar' ? 'أسبوع الولادة (للخدج)' : 'Gestational age at birth (weeks)'}
                      </span>
                      <input
                        type="number"
                        min={22}
                        max={42}
                        value={gaWeeks}
                        onChange={(e) => setGaWeeks(Number(e.target.value))}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums"
                      />
                    </label>
                  </>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-sm font-bold cursor-pointer"
                >
                  {language === 'ar' ? 'حفظ والبدء' : 'Save & Continue'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('choose')}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 text-sm font-bold cursor-pointer"
                >
                  {language === 'ar' ? 'رجوع' : 'Back'}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Active profile hero card */}
      {renderHeroForProfile()}

      {/* Core Clinical Safety Tools (Always 1 tap away) */}
      <section className="space-y-3">
        <h2 className="font-display font-extrabold text-base sm:text-lg text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? 'الأدوات السريرية السريعة' : 'Quick Clinical Tools'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            to="/tools/fever-dose"
            className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-4 hover:border-[#095c5c] transition-all flex items-start gap-3 shadow-2xs"
          >
            <span className="w-10 h-10 rounded-xl bg-[#095c5c] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
                {language === 'ar' ? 'حاسبة جرعة الحرارة' : 'Fever Dose Calculator'}
              </strong>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar'
                  ? 'تحقق من تركيز العبوة والسرنجة وسجل الجرعات'
                  : 'Bottle check, oral syringe & redose timer'}
              </span>
            </div>
          </Link>

          <Link
            to="/tools/growth"
            className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-4 hover:border-[#095c5c] transition-all flex items-start gap-3 shadow-2xs"
          >
            <span className="w-10 h-10 rounded-xl bg-[#cc843c] text-white flex items-center justify-center shrink-0">
              <Ruler className="w-5 h-5" />
            </span>
            <div>
              <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
                {language === 'ar' ? 'منحنى نمو الطفل WHO' : 'WHO Child Growth'}
              </strong>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar'
                  ? 'معايير منظمة الصحة العالمية ٠–٦٠ شهراً'
                  : 'Official 0–60m percentiles & corrected age'}
              </span>
            </div>
          </Link>

          <Link
            to="/tools/cycle"
            className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-4 hover:border-[#095c5c] transition-all flex items-start gap-3 shadow-2xs"
          >
            <span className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-[#095c5c] dark:text-teal-300 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </span>
            <div>
              <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
                {language === 'ar' ? 'التخطيط الأسري والخصوبة' : 'Cycle & Fertility'}
              </strong>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar' ? 'تتبع الدورة وأيام الإباضة' : 'Cycle tracking & spacing guide'}
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Journey sections quick links */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-base sm:text-lg text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'أقسام صحة المرأة والطفل' : 'Women & Child Health Sections'}
          </h2>
          <Link
            to="/settings"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#095c5c] dark:text-teal-300"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'الملفات والإعدادات' : 'Profiles & Settings'}</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { to: '/premarital', ar: 'فحص قبل الزواج', en: 'Premarital Screening', icon: Heart },
            { to: '/pregnancy/week/12', ar: 'صحة الحمل والولادة', en: 'Pregnancy Weeks', icon: Clock },
            { to: '/breastfeeding', ar: 'الرضاعة الطبيعية', en: 'Breastfeeding', icon: Activity },
            { to: '/weaning', ar: 'الفطام وتغذية الرضيع', en: 'Weaning & Food', icon: Sparkles },
            { to: '/child/default/vaccines', ar: 'البطاقة الوردية والتطعيمات', en: 'Child Card & Vaccines', icon: Baby },
            { to: '/womens-health', ar: 'صحة المرأة وسن الأمان', en: "Women's Wellness", icon: Heart },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-4 hover:border-[#095c5c] transition-all flex items-center gap-2.5 text-sm font-bold text-[#1f2a2a] dark:text-slate-100"
              >
                <Icon className="w-4 h-4 text-[#095c5c] dark:text-teal-300 shrink-0" />
                <span>{item[language]}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
