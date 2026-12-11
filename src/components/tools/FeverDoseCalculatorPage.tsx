import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PhoneCall,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { db, type ChildProfile, type DoseLogRecord } from '../../db/database';
import { useLanguage } from '../../context/LanguageContext';
import { DraftBadge, UnderClinicalReviewCard } from '../../content/DraftBadge';
import type { FeverProductRule } from '../../content/types';
import { calculateChildAges } from '../../lib/dates';
import { computeFeverDose, getFeverDosingPolicy } from '../../lib/clinical/feverDose';

function BottleIllustration({
  form,
  drugId,
  strengthLabel,
  active,
}: {
  form: 'syrup' | 'drops';
  drugId: 'paracetamol' | 'ibuprofen';
  strengthLabel: string;
  active: boolean;
}) {
  const accent = drugId === 'paracetamol' ? '#095c5c' : '#cc843c';
  const fillBg = active ? (drugId === 'paracetamol' ? '#d6ebeb' : '#f6e7d4') : '#f1f5f9';

  return (
    <svg viewBox="0 0 64 72" className="w-12 h-14 shrink-0" aria-hidden="true">
      {form === 'drops' ? (
        <>
          <rect x="26" y="6" width="12" height="12" rx="4" fill={accent} />
          <rect x="23" y="18" width="18" height="6" rx="2" fill="#64748b" />
          <rect
            x="18"
            y="24"
            width="28"
            height="40"
            rx="6"
            fill={fillBg}
            stroke={accent}
            strokeWidth="2.5"
          />
          <rect x="21" y="34" width="22" height="20" rx="2" fill="#ffffff" />
          <text
            x="32"
            y="47"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill={accent}
          >
            100/1
          </text>
        </>
      ) : (
        <>
          <rect x="24" y="6" width="16" height="9" rx="2" fill={accent} />
          <rect x="25" y="15" width="14" height="5" fill="#94a3b8" />
          <path
            d="M19 26 C19 22 23 20 25 20 L39 20 C41 20 45 22 45 26 L47 60 C47 63 44 65 41 65 L23 65 C20 65 17 63 17 60 Z"
            fill={fillBg}
            stroke={accent}
            strokeWidth="2.5"
          />
          <rect x="20" y="33" width="24" height="22" rx="3" fill="#ffffff" />
          <text
            x="32"
            y="47"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill={accent}
          >
            {strengthLabel.replace(' mg / ', '/')}
          </text>
        </>
      )}
    </svg>
  );
}

function OralSyringeVisual({
  volumeMl,
  minVolumeMl,
  maxMl,
  language,
}: {
  volumeMl: number;
  minVolumeMl?: number;
  maxMl: number;
  language: 'ar' | 'en';
}) {
  const safeMax = Math.max(maxMl, volumeMl, 1);
  const ratio = Math.min(1, Math.max(0, volumeMl / safeMax));
  const minRatio =
    typeof minVolumeMl === 'number' ? Math.min(ratio, Math.max(0, minVolumeMl / safeMax)) : ratio;
  const hasRange = typeof minVolumeMl === 'number' && minVolumeMl < volumeMl;
  const barrelStartX = 48;
  const barrelWidth = 170;
  const fillWidth = Math.round(barrelWidth * ratio);
  const minFillWidth = Math.round(barrelWidth * minRatio);
  const ticks = safeMax <= 3 ? [0, 0.5, 1, 1.5, 2, 2.5, 3] : [0, 2, 4, 6, 8, 10];

  return (
    <div className="bg-[#faf9f5] dark:bg-[#0f1717] border border-teal-200 dark:border-teal-800 rounded-2xl p-4 space-y-2">
      <div className="flex items-center justify-between text-xs font-bold text-[#095c5c] dark:text-teal-300">
        <span>
          {language === 'ar'
            ? hasRange
              ? 'نطاق العلامتين على السرنجة الفموية'
              : 'المستوى المطلوب على السرنجة الفموية'
            : hasRange
              ? 'Target marks on oral syringe (5–10 mg/kg)'
              : 'Target mark on oral syringe'}
        </span>
        <span className="tabular-nums font-extrabold">
          {hasRange ? `${minVolumeMl} – ${volumeMl}` : volumeMl}{' '}
          {language === 'ar' ? 'مل' : 'ml'}
        </span>
      </div>
      <svg
        viewBox="0 0 260 66"
        className="w-full h-16"
        role="img"
        aria-label={
          hasRange
            ? `Oral syringe showing ${minVolumeMl} to ${volumeMl} ml`
            : `Oral syringe showing ${volumeMl} ml`
        }
      >
        {/* Syringe tip */}
        <rect x="18" y="28" width="30" height="10" rx="2" fill="#94a3b8" />
        {/* Barrel */}
        <rect
          x={barrelStartX}
          y="18"
          width={barrelWidth}
          height="30"
          rx="4"
          fill="#ffffff"
          stroke="#095c5c"
          strokeWidth="2"
        />
        {/* Solid base fill up to minVolumeMl (or volumeMl when single dose) */}
        <rect
          x={barrelStartX + 1}
          y="20"
          width={Math.max(0, minFillWidth - 1)}
          height="26"
          rx="2"
          fill="#cc843c"
          fillOpacity="0.88"
        />
        {/* Lighter range band between minVolumeMl (5 mg/kg) and volumeMl (10 mg/kg) */}
        {hasRange && fillWidth > minFillWidth && (
          <>
            <rect
              x={barrelStartX + minFillWidth}
              y="20"
              width={fillWidth - minFillWidth}
              height="26"
              fill="#cc843c"
              fillOpacity="0.38"
            />
            <line
              x1={barrelStartX + minFillWidth}
              y1="15"
              x2={barrelStartX + minFillWidth}
              y2="51"
              stroke="#095c5c"
              strokeWidth="2"
            />
          </>
        )}
        {/* Upper mark guide line when showing range */}
        {hasRange && (
          <line
            x1={barrelStartX + fillWidth}
            y1="15"
            x2={barrelStartX + fillWidth}
            y2="51"
            stroke="#a86829"
            strokeWidth="2"
          />
        )}
        {/* Plunger */}
        <rect
          x={barrelStartX + fillWidth}
          y="29"
          width={Math.max(20, 240 - (barrelStartX + fillWidth))}
          height="8"
          rx="2"
          fill="#475569"
        />
        <rect x="242" y="16" width="8" height="34" rx="2" fill="#095c5c" />
        {/* Graduation ticks */}
        {ticks
          .filter((t) => t <= safeMax)
          .map((tick) => {
            const x = barrelStartX + (tick / safeMax) * barrelWidth;
            return (
              <g key={tick}>
                <line x1={x} y1="18" x2={x} y2="27" stroke="#1f2a2a" strokeWidth="1.5" />
                <text
                  x={x}
                  y="60"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  className="fill-slate-700 dark:fill-slate-200"
                >
                  {tick}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}

export default function FeverDoseCalculatorPage() {
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';
  const policyInfo = useMemo(() => getFeverDosingPolicy(), []);
  const policy = policyInfo.policy;

  const activeChild = activeProfile?.type === 'child' ? (activeProfile as ChildProfile) : null;
  const activeChildAgeMonths = useMemo(() => {
    if (!activeChild) return null;
    const ages = calculateChildAges(
      activeChild.birthDate,
      activeChild.gestationalAgeAtBirthWeeks,
      activeChild.gestationalAgeAtBirthDays,
      todayDate
    );
    return ages.chronological.completedMonths;
  }, [activeChild, todayDate]);

  const [ageMonthsInput, setAgeMonthsInput] = useState<string>(() =>
    activeChildAgeMonths !== null ? String(activeChildAgeMonths) : '12'
  );
  const [weightKgInput, setWeightKgInput] = useState<string>('10');
  const [productId, setProductId] = useState<FeverProductRule['id']>('paracetamol-120-5');
  const [bottleConfirmed, setBottleConfirmed] = useState<boolean>(false);
  const [selectedRangeBound, setSelectedRangeBound] = useState<'min' | 'max'>('min');
  const [recentLogs, setRecentLogs] = useState<DoseLogRecord[]>([]);
  const [doseSavedBanner, setDoseSavedBanner] = useState<boolean>(false);

  useEffect(() => {
    if (activeChildAgeMonths !== null) {
      setAgeMonthsInput(String(activeChildAgeMonths));
    }
  }, [activeChildAgeMonths]);

  const profileScopeId = activeChild?.id ?? 'standalone-child';

  useEffect(() => {
    let active = true;
    (async () => {
      const logs = await db.doseLogs.where('profileId').equals(profileScopeId).toArray();
      logs.sort((a, b) => new Date(b.loggedAt).getTime() - new Date(a.loggedAt).getTime());
      if (active) setRecentLogs(logs);
    })();
    return () => {
      active = false;
    };
  }, [profileScopeId]);

  if (!policyInfo.available || !policy) {
    return <UnderClinicalReviewCard language={language} />;
  }

  const parsedAge = Number(ageMonthsInput);
  const parsedWeight = Number(weightKgInput);

  const result = computeFeverDose({
    ageMonths: Number.isFinite(parsedAge) ? parsedAge : -1,
    weightKg: parsedWeight,
    productId,
    bottleConfirmed,
    recentLogs,
  });

  const handleSelectProduct = (id: FeverProductRule['id']) => {
    if (id !== productId) {
      setProductId(id);
      setBottleConfirmed(false);
    }
  };

  const handleLogDose = async () => {
    if (result.status !== 'ready') return;
    const chosenMl =
      result.isRange && selectedRangeBound === 'min' ? result.minRoundedMl : result.roundedMl;
    const chosenMg =
      result.isRange && selectedRangeBound === 'min' ? result.minDeliveredMg : result.deliveredMg;
    const record: DoseLogRecord = {
      id: `dose-${Date.now()}`,
      profileId: profileScopeId,
      drugId: result.drug.id,
      productId: result.product.id,
      weightKg: parsedWeight,
      doseMg: chosenMg,
      doseMl: chosenMl,
      loggedAt: new Date().toISOString(),
    };
    await db.doseLogs.put(record);
    const updated = [record, ...recentLogs];
    setRecentLogs(updated);
    setDoseSavedBanner(true);
    setTimeout(() => setDoseSavedBanner(false), 3500);
  };

  const handleDeleteLog = async (id: string) => {
    await db.doseLogs.delete(id);
    setRecentLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const selectedProduct = policy.products.find((p) => p.id === productId) ?? policy.products[0];

  return (
    <div
      className="max-w-3xl mx-auto space-y-5 pb-8"
      dir={isRtl ? 'rtl' : 'ltr'}
      id="fever-dose-calculator-page"
    >
      {policyInfo.isDraft && <DraftBadge language={language} source={policyInfo.source} />}

      {/* Header */}
      <header className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-100 dark:border-teal-900 p-5 sm:p-6 shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-[#095c5c] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar'
                  ? 'حاسبة جرعة خافض الحرارة الآمنة'
                  : 'Safe Pediatric Fever Dose Calculator'}
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar'
                  ? 'تحسب الجرعة بدقة من الوزن الفعلي وتركيز العبوة، مع تقريب آمن للأصغر.'
                  : 'Weight-based dosing with bottle strength verification and safe round-down.'}
              </p>
            </div>
          </div>
          {activeChild && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-200 border border-teal-200 dark:border-teal-800 shrink-0">
              {activeChild.name}
            </span>
          )}
        </div>
      </header>

      {/* Step 1: Age & Weight (Weight never guessed from age) */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? '١. عمر الطفل ووزنه الحالي' : '1. Child Age & Current Weight'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#1f2a2a] dark:text-slate-200 block">
              {language === 'ar' ? 'العمر بالأشهر (مطلوب)' : 'Age in months (required)'}
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={216}
                step={1}
                value={ageMonthsInput}
                onChange={(e) => setAgeMonthsInput(e.target.value)}
                data-testid="fever-age-input"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#095c5c]"
              />
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300 shrink-0">
                {language === 'ar' ? 'شهر' : 'mo'}
              </span>
            </div>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#1f2a2a] dark:text-slate-200 block">
              {language === 'ar' ? 'الوزن الحالي بالكيلوغرام (مطلوب)' : 'Current weight in kg (required)'}
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={100}
                step={0.1}
                value={weightKgInput}
                onChange={(e) => setWeightKgInput(e.target.value)}
                data-testid="fever-weight-input"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#095c5c]"
              />
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300 shrink-0">
                {language === 'ar' ? 'كغم' : 'kg'}
              </span>
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-400 block">
              {language === 'ar'
                ? 'لا تقدر الجرعة بالعمر أبداً؛ أدخلي الوزن المقاس.'
                : 'Never estimated from age — enter measured weight.'}
            </span>
          </label>
        </div>
      </section>

      {/* Step 2: Mandatory Product Selector */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? '٢. اختاري العبوة الموجودة لديكِ' : '2. Select Your Exact Medicine Bottle'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {policy.products.map((prod) => {
            const isSelected = prod.id === productId;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => handleSelectProduct(prod.id)}
                data-testid={`product-${prod.id}`}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border text-start transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#095c5c] dark:border-teal-400 bg-[#f0f7f7] dark:bg-teal-950/60 ring-2 ring-[#095c5c]/20'
                    : 'border-slate-200 dark:border-teal-900/60 bg-[#faf9f5] dark:bg-[#0f1717] hover:border-teal-400'
                }`}
              >
                <BottleIllustration
                  form={prod.form}
                  drugId={prod.drugId}
                  strengthLabel={prod.strengthLabel}
                  active={isSelected}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block leading-snug">
                    {prod.name[language]}
                  </span>
                  <span
                    dir="ltr"
                    className="inline-block px-2 py-0.5 rounded-md text-xs font-extrabold tabular-nums bg-white dark:bg-[#162222] text-[#095c5c] dark:text-teal-300 border border-teal-200 dark:border-teal-800"
                  >
                    {prod.strengthLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottle concentration confirmation step */}
        {result.status !== 'blocked_under_3m' &&
          result.status !== 'blocked_low_weight' &&
          result.status !== 'blocked_ibuprofen_under_6m' && (
            <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#fcf6ef] dark:bg-[#241b12] border border-[#cc843c]/50 cursor-pointer">
              <input
                type="checkbox"
                checked={bottleConfirmed}
                onChange={(e) => setBottleConfirmed(e.target.checked)}
                data-testid="bottle-confirm-checkbox"
                className="mt-1 w-5 h-5 accent-[#095c5c] rounded cursor-pointer shrink-0"
              />
              <span className="text-sm font-bold text-[#1f2a2a] dark:text-amber-100 leading-relaxed">
                {selectedProduct.bottleCheckPrompt[language]}
              </span>
            </label>
          )}
      </section>

      {/* Step 3: Safety Output */}
      {result.status === 'blocked_under_3m' && (
        <section
          role="alert"
          data-testid="urgent-under-3m-alert"
          className="rounded-3xl bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-400 dark:border-rose-700 p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-rose-700 dark:text-rose-300 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-base sm:text-lg text-rose-900 dark:text-rose-100">
                {result.alert.title[language]}
              </h2>
              <p className="text-sm text-rose-900 dark:text-rose-200 leading-relaxed">
                {result.alert.body[language]}
              </p>
              <a
                href={`tel:${result.alert.helplineNumber}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-sm font-bold"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{result.alert.actionLabel[language]}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {result.status === 'blocked_low_weight' && (
        <section
          role="alert"
          className="rounded-3xl bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400 dark:border-amber-700 p-5 sm:p-6 space-y-2"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display font-extrabold text-base text-amber-950 dark:text-amber-100">
                {result.alert.title[language]}
              </h2>
              <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                {result.alert.body[language]}
              </p>
            </div>
          </div>
        </section>
      )}

      {result.status === 'blocked_ibuprofen_under_6m' && (
        <section
          role="alert"
          data-testid="blocked-ibuprofen-alert"
          className="rounded-3xl bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400 dark:border-amber-700 p-5 sm:p-6 space-y-2"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display font-extrabold text-base text-amber-950 dark:text-amber-100">
                {result.alert.title[language]}
              </h2>
              <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                {result.alert.body[language]}
              </p>
            </div>
          </div>
        </section>
      )}

      {result.status === 'awaiting_bottle_confirmation' && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border border-dashed border-[#cc843c] p-5 text-center space-y-1">
          <p className="text-sm font-bold text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar'
              ? 'أكّدي تركيز العبوة في المربع أعلاه لإظهار الجرعة الآمنة بالمليلتر.'
              : 'Confirm your bottle strength above to reveal the safe syringe dose.'}
          </p>
        </section>
      )}

      {result.status === 'ready' && (
        <section
          className="rounded-3xl bg-white dark:bg-[#162222] border-2 border-[#095c5c] dark:border-teal-500 p-5 sm:p-6 shadow-sm space-y-4"
          data-testid="dose-result-card"
        >
          {/* Early redose / 24h cap alerts */}
          {result.earlyDoseWarning && (
            <div
              role="alert"
              className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 flex items-start gap-2.5 text-sm font-bold"
            >
              <Clock className="w-5 h-5 shrink-0 mt-0.5" />
              <span>
                {language === 'ar'
                  ? `تنبيه: تم تسجيل جرعة من ${result.drug.name.ar} قبل ${result.earlyDoseWarning.hoursSinceLast} ساعة. انتظري حتى ${result.earlyDoseWarning.nextSafeAt.toLocaleTimeString('ar-OM', { hour: '2-digit', minute: '2-digit' })} على الأقل.`
                  : `Too soon: a dose of ${result.drug.name.en} was logged ${result.earlyDoseWarning.hoursSinceLast}h ago. Wait until at least ${result.earlyDoseWarning.nextSafeAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}.`}
              </span>
            </div>
          )}

          {result.max24hReachedWarning && (
            <div
              role="alert"
              className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100 text-sm font-bold"
            >
              {language === 'ar'
                ? `تنبيه: تم بلوغ الحد الأقصى (${result.drug.maxDosesPer24h} جرعات) خلال آخر ٢٤ ساعة.`
                : `Limit reached: ${result.drug.maxDosesPer24h} doses already logged in the last 24 hours.`}
            </div>
          )}

          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
                {language === 'ar'
                  ? result.isRange
                    ? 'الجرعة الآمنة (٥ – ١٠ ملغ/كغم)'
                    : 'الجرعة المفردة الآمنة'
                  : result.isRange
                    ? 'Safe Single Dose Range (5–10 mg/kg)'
                    : 'Safe Single Dose'}
              </span>
              <div className="flex items-baseline gap-2 flex-wrap">
                <strong
                  data-testid="dose-ml-output"
                  className="font-display font-black text-3xl sm:text-4xl text-[#095c5c] dark:text-teal-300 tabular-nums"
                >
                  {result.isRange
                    ? `${result.minRoundedMl} – ${result.roundedMl}`
                    : result.roundedMl}{' '}
                  {language === 'ar' ? 'مل' : 'ml'}
                </strong>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                  (
                  {result.isRange
                    ? `${result.minDeliveredMg} – ${result.deliveredMg}`
                    : result.deliveredMg}{' '}
                  mg)
                </span>
              </div>
              {result.isRange && (
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {language === 'ar' ? 'اختاري الجرعة عند الحفظ:' : 'Volume to log:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedRangeBound('min')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer tabular-nums ${
                      selectedRangeBound === 'min'
                        ? 'bg-[#095c5c] text-white border-[#095c5c]'
                        : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-800'
                    }`}
                  >
                    {result.minRoundedMl} {language === 'ar' ? 'مل' : 'ml'} (5 mg/kg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRangeBound('max')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer tabular-nums ${
                      selectedRangeBound === 'max'
                        ? 'bg-[#095c5c] text-white border-[#095c5c]'
                        : 'bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-teal-800'
                    }`}
                  >
                    {result.roundedMl} {language === 'ar' ? 'مل' : 'ml'} (10 mg/kg)
                  </button>
                </div>
              )}
              {result.isCapped && (
                <span className="text-xs font-bold text-[#a86829] dark:text-amber-300 block mt-1">
                  {language === 'ar'
                    ? `تم تثبيت الجرعة عند الحد الأقصى للجرعة الواحدة (${result.drug.maxSingleDoseMg} ملغ)`
                    : `Capped at maximum single dose (${result.drug.maxSingleDoseMg} mg)`}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleLogDose}
              data-testid="log-dose-btn"
              className="px-4 py-2.5 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-sm font-bold cursor-pointer transition-colors"
            >
              {language === 'ar' ? 'تسجيل هذه الجرعة الآن' : 'Log this dose'}
            </button>
          </div>

          {doseSavedBanner && (
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {language === 'ar'
                  ? 'تم حفظ وقت الجرعة على هاتفكِ لتنبيهكِ عند التكرار.'
                  : 'Dose time saved locally to guard against early redosing.'}
              </span>
            </div>
          )}

          <OralSyringeVisual
            volumeMl={result.roundedMl}
            minVolumeMl={result.isRange ? result.minRoundedMl : undefined}
            maxMl={result.product.syringeMaxMl}
            language={language}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900">
              <span className="text-slate-600 dark:text-slate-400 block">
                {language === 'ar' ? 'الفاصل الزمني' : 'Minimum interval'}
              </span>
              <strong className="text-[#1f2a2a] dark:text-slate-100 font-bold">
                {result.drug.recommendedIntervalText[language]}
              </strong>
            </div>
            <div className="p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900">
              <span className="text-slate-600 dark:text-slate-400 block">
                {language === 'ar' ? 'الحد الأقصى في ٢٤ ساعة' : 'Max in 24 hours'}
              </span>
              <strong className="text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums">
                {result.drug.maxDosesPer24h}{' '}
                {language === 'ar' ? 'جرعات' : 'doses'} ({result.max24hMg} mg)
              </strong>
            </div>
            <div className="p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900">
              <span className="text-slate-600 dark:text-slate-400 block">
                {language === 'ar' ? 'الحد الأقصى للجرعة الواحدة' : 'Max single dose'}
              </span>
              <strong className="text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums">
                {result.drug.maxSingleDoseMg} mg
              </strong>
            </div>
          </div>

          {result.cautions && (
            <div className="p-3.5 rounded-2xl bg-[#fcf6ef] dark:bg-[#241b12] border border-[#cc843c]/50 text-xs text-[#1f2a2a] dark:text-amber-100 font-medium leading-relaxed">
              {result.cautions[language]}
            </div>
          )}
        </section>
      )}

      {/* Safety Reminders */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 space-y-2">
        <h3 className="font-display font-bold text-sm text-[#1f2a2a] dark:text-slate-100">
          {language === 'ar' ? 'إرشادات السلامة الدوائية' : 'Medication Safety Checklist'}
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          {policy.generalSafetyRules[language].map((rule, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#095c5c] dark:text-teal-300 font-bold">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Dose History Log */}
      {recentLogs.length > 0 && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 space-y-3">
          <h3 className="font-display font-bold text-sm text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'سجل الجرعات المحفوظ على جهازكِ' : 'Saved Dose Log (On This Device)'}
          </h3>
          <div className="space-y-2">
            {recentLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900 text-xs"
              >
                <div>
                  <strong className="text-[#1f2a2a] dark:text-slate-100 font-bold">
                    {log.drugId === 'paracetamol'
                      ? language === 'ar'
                        ? 'باراسيتامول'
                        : 'Paracetamol'
                      : language === 'ar'
                        ? 'إيبوبروفين'
                        : 'Ibuprofen'}{' '}
                    — <span className="tabular-nums">{log.doseMl} ml</span>
                  </strong>
                  <span className="text-slate-600 dark:text-slate-400 block tabular-nums">
                    {new Date(log.loggedAt).toLocaleString(language === 'ar' ? 'ar-OM' : 'en-GB', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    })}{' '}
                    ({log.weightKg} kg)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteLog(log.id)}
                  className="p-2 text-slate-500 hover:text-rose-600 cursor-pointer"
                  aria-label="Delete dose log"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
