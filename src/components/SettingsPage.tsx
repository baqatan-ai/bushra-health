import React, { useState } from 'react';
import {
  Baby,
  CheckCircle2,
  Download,
  HardDrive,
  Lock,
  Moon,
  Plus,
  Sun,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { FontScalePercent, PregnancyDatingMethod } from '../db/database';
import { archivePregnancyLossOrPause, createProfile, deleteProfile } from '../db/profiles';
import { formatCivilDate } from '../lib/dates';
import { exportBushraBackup, restoreBushraBackup } from '../lib/backup';
import { downloadTextFile } from '../lib/calendarIcs';
import PWAInstallButton from './PWAInstallButton';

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
  const [backupPassphrase, setBackupPassphrase] = useState('');
  const [backupStatus, setBackupStatus] = useState<string | null>(null);

  const handleExportBackup = async () => {
    try {
      const json = await exportBushraBackup(backupPassphrase);
      downloadTextFile(
        `bushra-backup-${formatCivilDate(todayDate)}.bushra`,
        json,
        'application/json;charset=utf-8'
      );
      setBackupStatus(
        language === 'ar'
          ? 'تم تنزيل ملف النسخة الاحتياطية (.bushra) بنجاح.'
          : 'Backup file (.bushra) downloaded successfully.'
      );
    } catch {
      setBackupStatus(
        language === 'ar' ? 'تعذّر إنشاء النسخة الاحتياطية.' : 'Could not export backup.'
      );
    }
  };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const summary = await restoreBushraBackup(text, backupPassphrase);
      await refreshProfiles();
      setBackupStatus(
        language === 'ar'
          ? `تمت الاستعادة بنجاح (${summary.profilesCount} ملفات، ${summary.photosCount} صور).`
          : `Restored ${summary.profilesCount} profiles and ${summary.photosCount} photos.`
      );
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      setBackupStatus(
        code === 'PASSPHRASE_REQUIRED' || code === 'WRONG_PASSPHRASE'
          ? language === 'ar'
            ? 'كلمة المرور مطلوبة أو غير صحيحة لفك تشفير النسخة.'
            : 'Passphrase required or incorrect to decrypt backup.'
          : language === 'ar'
            ? 'ملف النسخة الاحتياطية غير صالح.'
            : 'Invalid backup file.'
      );
    } finally {
      e.target.value = '';
    }
  };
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

      {/* Encrypted .bushra Backup & Restore (Phase 4 Launch Gate) */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2.5">
          <Lock className="w-5 h-5 text-[#095c5c] dark:text-teal-300 shrink-0" />
          <div>
            <h2 className="font-display font-extrabold text-base text-[#1f2a2a] dark:text-slate-100">
              {language === 'ar' ? 'النسخ الاحتياطي المشفّر والاستعادة (.bushra)' : 'Encrypted Backup & Restore (.bushra)'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'ar'
                ? 'احفظي ملفاتكِ وصوركِ في ملف مشفّر بكلمة مرور اختيارية واستعيديها على أي جهاز.'
                : 'Export profiles and photos to an optional passphrase-encrypted file and restore anytime.'}
            </p>
          </div>
        </div>

        <input
          type="password"
          value={backupPassphrase}
          onChange={(e) => setBackupPassphrase(e.target.value)}
          placeholder={
            language === 'ar'
              ? 'كلمة مرور للتشفير (اختيارية — يفضّل إدخالها)'
              : 'Encryption passphrase (optional, recommended)'
          }
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-sm text-[#1f2a2a] dark:text-slate-100"
        />

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportBackup}
            data-testid="export-bushra-btn"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{language === 'ar' ? 'تصدير نسخة (.bushra)' : 'Export Backup (.bushra)'}</span>
          </button>
          <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#fcf6ef] dark:bg-[#241b12] text-[#8c5319] dark:text-[#e5a463] border border-[#cc843c]/40 text-xs sm:text-sm font-bold cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{language === 'ar' ? 'استعادة نسخة' : 'Restore Backup'}</span>
            <input type="file" accept=".bushra,.json" onChange={handleRestoreBackup} className="hidden" />
          </label>
        </div>

        {backupStatus && (
          <p className="text-xs font-bold text-[#095c5c] dark:text-teal-300">{backupStatus}</p>
        )}
      </section>

      <PWAInstallButton variant="card" />

      {/* Storage Durability Status */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 flex items-center gap-3">
        <HardDrive className="w-5 h-5 text-[#095c5c] dark:text-teal-300 shrink-0" />
        <div className="text-xs space-y-0.5">
          <strong className="text-[#1f2a2a] dark:text-slate-100 block">
            {language === 'ar' ? 'حالة التخزين على الجهاز' : 'On-Device Storage Persistence'}
          </strong>
          <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {storagePersisted
              ? language === 'ar'
                ? 'تم تفعيل التخزين الدائم من المتصفح (Persistent Storage)'
                : 'Persistent storage granted by browser'
              : language === 'ar'
                ? 'محفوظ في IndexedDB — استخدمي النسخ الاحتياطي (.bushra) أعلاه لحفظ نسخة إضافية'
                : 'Saved in IndexedDB — use .bushra backup above for an extra copy'}
          </span>
        </div>
      </section>
    </div>
  );
}
