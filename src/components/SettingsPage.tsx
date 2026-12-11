import React, { useState } from 'react';
import {
  Baby,
  CheckCircle2,
  HardDrive,
  Moon,
  Plus,
  Sun,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { FontScalePercent, PregnancyDatingMethod } from '../db/database';
import { archivePregnancyLossOrPause, createProfile, deleteProfile } from '../db/profiles';
import { formatCivilDate } from '../lib/dates';

export default function SettingsPage() {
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
    profiles,
    activeProfile,
    setActiveProfileId,
    refreshProfiles,
    storagePersisted,
    todayDate,
  } = useLanguage();
  const isRtl = language === 'ar';

  const [newType, setNewType] = useState<'child' | 'pregnancy' | 'cycle'>('child');
  const [name, setName] = useState('');
  const [sex, setSex] = useState<'boy' | 'girl'>('boy');
  const [dateVal, setDateVal] = useState(() => formatCivilDate(todayDate));
  const [gaWeeks, setGaWeeks] = useState(40);
  const [gaDays, setGaDays] = useState(0);
  const [datingMethod, setDatingMethod] = useState<PregnancyDatingMethod>('lmp');
  const [embryoDay, setEmbryoDay] = useState<3 | 5>(5);
  const [numberOfBabies, setNumberOfBabies] = useState<1 | 2 | 3>(1);

  const handleCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateVal) return;

    if (newType === 'child') {
      await createProfile({
        type: 'child',
        name: name.trim() || (language === 'ar' ? 'طفل' : 'Child'),
        sex,
        birthDate: dateVal,
        gestationalAgeAtBirthWeeks: gaWeeks,
        gestationalAgeAtBirthDays: gaDays,
      });
    } else if (newType === 'pregnancy') {
      await createProfile({
        type: 'pregnancy',
        nickname: name.trim() || undefined,
        datingMethod,
        lmpDate: datingMethod === 'lmp' ? dateVal : undefined,
        eddDate: datingMethod === 'edd' ? dateVal : undefined,
        ivfTransferDate: datingMethod === 'ivf' ? dateVal : undefined,
        ivfEmbryoDay: datingMethod === 'ivf' ? embryoDay : undefined,
        cycleLengthDays: 28,
        numberOfBabies,
      });
    } else {
      await createProfile({
        type: 'cycle',
        nickname: name.trim() || undefined,
        lastPeriodDate: dateVal,
        averageCycleLength: 28,
        tryingToConceive: true,
      });
    }

    setName('');
    await refreshProfiles();
  };

  const handleDelete = async (id: string) => {
    await deleteProfile(id);
    await refreshProfiles();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10" dir={isRtl ? 'rtl' : 'ltr'} id="settings-page">
      <header className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-100 dark:border-teal-900 p-5 sm:p-6 shadow-xs">
        <h1 className="font-display font-extrabold text-xl text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? 'الإعدادات والملفات الشخصية' : 'Settings & Family Profiles'}
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
          {language === 'ar'
            ? 'جميع بياناتكِ محفوظة محلياً على هاتفكِ فقط في قاعدة بيانات المتصفح.'
            : 'All profiles and health logs stay strictly on your device in IndexedDB.'}
        </p>
      </header>

      {/* Profiles List & Creator */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 sm:p-6 space-y-4">
        <h2 className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100 flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-[#095c5c] dark:text-teal-300" />
          <span>{language === 'ar' ? 'ملفاتي المحفوظة' : 'Saved Profiles'}</span>
        </h2>

        {profiles.length > 0 && (
          <div className="space-y-2">
            {profiles.map((p) => {
              const isActive = activeProfile?.id === p.id;
              return (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border ${
                    isActive
                      ? 'border-[#095c5c] dark:border-teal-400 bg-[#f0f7f7] dark:bg-teal-950/50'
                      : 'border-slate-200 dark:border-teal-900 bg-[#faf9f5] dark:bg-[#0f1717]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProfileId(p.id)}
                    className="flex-1 text-start cursor-pointer"
                  >
                    <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
                      {p.type === 'child'
                        ? p.name
                        : p.type === 'pregnancy'
                          ? p.nickname || (language === 'ar' ? 'حمل حالي' : 'Current Pregnancy')
                          : p.nickname || (language === 'ar' ? 'تتبع الدورة' : 'Cycle Profile')}
                    </strong>
                    <span className="text-xs text-slate-600 dark:text-slate-300">
                      {p.type === 'child'
                        ? `${p.birthDate} • ${p.gestationalAgeAtBirthWeeks}w+${p.gestationalAgeAtBirthDays}d`
                        : p.type === 'pregnancy'
                          ? `${p.datingMethod.toUpperCase()} • ${p.lmpDate || p.eddDate || p.ivfTransferDate}${
                              p.status !== 'active'
                                ? language === 'ar'
                                  ? ' • مؤرشف'
                                  : ' • Archived'
                                : ''
                            }`
                          : p.lastPeriodDate}
                    </span>
                  </button>
                  {p.type === 'pregnancy' && p.status === 'active' && (
                    <button
                      type="button"
                      onClick={async () => {
                        await archivePregnancyLossOrPause(p.id, 'loss_archived');
                        await refreshProfiles();
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-100 dark:hover:bg-amber-950/60 cursor-pointer shrink-0"
                    >
                      {language === 'ar' ? 'إيقاف / أرشفة' : 'Pause / Archive'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    className="p-2 text-slate-500 hover:text-rose-600 cursor-pointer"
                    aria-label="Delete profile"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <form onSubmit={handleCreateProfile} className="pt-3 border-t border-slate-200 dark:border-teal-900 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'child', ar: 'طفل', en: 'Child' },
                { id: 'pregnancy', ar: 'حمل', en: 'Pregnancy' },
                { id: 'cycle', ar: 'دورة', en: 'Cycle' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNewType(opt.id)}
                className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  newType === opt.id
                    ? 'bg-[#095c5c] text-white border-[#095c5c]'
                    : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                }`}
              >
                {opt[language]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {newType === 'child'
                  ? language === 'ar'
                    ? 'اسم الطفل'
                    : 'Child name'
                  : language === 'ar'
                    ? 'اسم تعريفي (اختياري)'
                    : 'Nickname (optional)'}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {newType === 'child'
                  ? language === 'ar'
                    ? 'تاريخ الميلاد'
                    : 'Birth date'
                  : newType === 'pregnancy'
                    ? language === 'ar'
                      ? 'التاريخ المرجعي'
                      : 'Reference date'
                    : language === 'ar'
                      ? 'أول يوم لآخر دورة'
                      : 'Last period start'}
              </span>
              <input
                type="date"
                required
                value={dateVal}
                onChange={(e) => setDateVal(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm"
              />
            </label>

            {newType === 'child' && (
              <>
                <div className="flex gap-2 items-end">
                  {(['boy', 'girl'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSex(s)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        sex === s
                          ? 'bg-[#095c5c] text-white border-[#095c5c]'
                          : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                      }`}
                    >
                      {s === 'boy'
                        ? language === 'ar'
                          ? 'ولد'
                          : 'Boy'
                        : language === 'ar'
                          ? 'بنت'
                          : 'Girl'}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {language === 'ar' ? 'أسابيع الحمل عند الولادة' : 'GA at birth (w)'}
                    </span>
                    <input
                      type="number"
                      min={22}
                      max={42}
                      value={gaWeeks}
                      onChange={(e) => setGaWeeks(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm tabular-nums"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {language === 'ar' ? '+ أيام' : '+ days'}
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={6}
                      value={gaDays}
                      onChange={(e) => setGaDays(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm tabular-nums"
                    />
                  </label>
                </div>
              </>
            )}

            {newType === 'pregnancy' && (
              <>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    {language === 'ar' ? 'طريقة الحساب' : 'Dating method'}
                  </span>
                  <select
                    value={datingMethod}
                    onChange={(e) => setDatingMethod(e.target.value as PregnancyDatingMethod)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm"
                  >
                    <option value="lmp">{language === 'ar' ? 'آخر دورة (LMP)' : 'Last Period (LMP)'}</option>
                    <option value="edd">{language === 'ar' ? 'تاريخ الولادة المتوقع (EDD)' : 'Due Date (EDD)'}</option>
                    <option value="ivf">{language === 'ar' ? 'إرجاع أجنة (IVF)' : 'IVF Transfer'}</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    {language === 'ar' ? 'عدد الأجنة' : 'Number of babies'}
                  </span>
                  <select
                    value={numberOfBabies}
                    onChange={(e) => setNumberOfBabies(Number(e.target.value) as 1 | 2 | 3)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm"
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                </label>

                {datingMethod === 'ivf' && (
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      {language === 'ar' ? 'عمر الجنين يوم الإرجاع' : 'Embryo day at transfer'}
                    </span>
                    <select
                      value={embryoDay}
                      onChange={(e) => setEmbryoDay(Number(e.target.value) as 3 | 5)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 text-sm"
                    >
                      <option value={3}>Day 3</option>
                      <option value={5}>Day 5</option>
                    </select>
                  </label>
                )}
              </>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-sm font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'ar' ? 'إضافة ملف جديد' : 'Add Profile'}</span>
          </button>
        </form>
      </section>

      {/* Appearance & Accessibility */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 sm:p-6 space-y-4">
        <h2 className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? 'المظهر واللغة وإتاحة الوصول' : 'Appearance, Language & Accessibility'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'اللغة' : 'Language'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['ar', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    language === lang
                      ? 'bg-[#095c5c] text-white border-[#095c5c]'
                      : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                  }`}
                >
                  {lang === 'ar' ? 'العربية' : 'English'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'الوضع اللوني' : 'Theme'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'light', ar: 'فاتح', en: 'Light', icon: Sun },
                  { id: 'dark', ar: 'داكن', en: 'Dark', icon: Moon },
                  { id: 'system', ar: 'تلقائي', en: 'System', icon: Baby },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    theme === opt.id
                      ? 'bg-[#095c5c] text-white border-[#095c5c]'
                      : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-900'
                  }`}
                >
                  {opt[language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            {language === 'ar' ? 'حجم الخط (١٠٠٪ – ١٥٠٪)' : 'Font Scale (100% – 150%)'}
          </span>
          <div className="grid grid-cols-4 gap-2">
            {([100, 115, 125, 150] as FontScalePercent[]).map((scale) => (
              <button
                key={scale}
                type="button"
                onClick={() => setFontScale(scale)}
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

        <div className="space-y-2.5 pt-2">
          {[
            {
              labelAr: 'تباين عالٍ',
              labelEn: 'High contrast',
              checked: highContrast,
              onChange: setHighContrast,
            },
            {
              labelAr: 'تقليل الحركة والأنيميشن',
              labelEn: 'Reduced motion',
              checked: reducedMotion,
              onChange: setReducedMotion,
            },
            {
              labelAr: 'تباعد أحرف ميسر للقراءة',
              labelEn: 'Dyslexia-friendly spacing',
              checked: dyslexicFont,
              onChange: setDyslexicFont,
            },
            {
              labelAr: 'تكبير الأزرار (48px+)',
              labelEn: 'Large touch targets (48px+)',
              checked: largeTargets,
              onChange: setLargeTargets,
            },
            {
              labelAr: 'عرض شاشة الترحيب في كل زيارة (إيقاف افتراضياً)',
              labelEn: 'Show intro splash on every visit (default OFF)',
              checked: showSplashEveryVisit,
              onChange: setShowSplashEveryVisit,
            },
            {
              labelAr: 'تشغيل صوت الترحيب (إيقاف افتراضياً)',
              labelEn: 'Splash welcome chime (default OFF)',
              checked: splashSound,
              onChange: setSplashSound,
            },
          ].map((item, idx) => (
            <label
              key={idx}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900 cursor-pointer"
            >
              <span className="text-sm font-bold text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar' ? item.labelAr : item.labelEn}
              </span>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => item.onChange(e.target.checked)}
                className="w-5 h-5 accent-[#095c5c] cursor-pointer"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Storage Durability Status */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 flex items-center gap-3">
        <HardDrive className="w-5 h-5 text-[#095c5c] dark:text-teal-300 shrink-0" />
        <div className="text-xs space-y-0.5">
          <strong className="text-[#1f2a2a] dark:text-slate-100 block">
            {language === 'ar' ? 'حماية التخزين المحلي على الجهاز' : 'On-Device Storage Persistence'}
          </strong>
          <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {storagePersisted
              ? language === 'ar'
                ? 'تم طلب حماية البيانات الدائمة من المتصفح (Persistent Storage Active)'
                : 'Persistent storage granted by browser'
              : language === 'ar'
                ? 'محفوظ في IndexedDB — سيتم إضافة النسخ الاحتياطي المشفر (.bushra) في المرحلة الرابعة'
                : 'Saved in IndexedDB — encrypted .bushra backup arrives in Phase 4'}
          </span>
        </div>
      </section>
    </div>
  );
}
