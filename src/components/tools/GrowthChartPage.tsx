import React, { useEffect, useMemo, useState } from 'react';
import { Ruler, Scale, Sparkles, Trash2 } from 'lucide-react';
import {
  db,
  type ChildProfile,
  type GrowthMeasurementPosition,
  type GrowthMeasurementRecord,
} from '../../db/database';
import { useLanguage } from '../../context/LanguageContext';
import { UnderClinicalReviewCard } from '../../content/DraftBadge';
import { calculateChildAges, formatCivilDate, WHO_DAYS_PER_MONTH } from '../../lib/dates';
import {
  evaluateWhoGrowth,
  getWhoCurveSeries,
  valueFromWhoZScore,
  type ChildSex,
  type GrowthIndicatorKey,
} from '../../lib/clinical/whoGrowth';

const Z_CURVES = [
  { z: -1.88079, label: 'P3', color: '#cc843c', dashed: true },
  { z: -1.03643, label: 'P15', color: '#94a3b8', dashed: true },
  { z: 0, label: 'P50', color: '#095c5c', dashed: false },
  { z: 1.03643, label: 'P85', color: '#94a3b8', dashed: true },
  { z: 1.88079, label: 'P97', color: '#cc843c', dashed: true },
];

function WhoSvgChart({
  indicator,
  sex,
  ageMonths,
  currentValue,
  historyPoints,
  language,
}: {
  indicator: GrowthIndicatorKey;
  sex: ChildSex;
  ageMonths: number;
  currentValue: number | null;
  historyPoints: Array<{ ageMonths: number; value: number }>;
  language: 'ar' | 'en';
}) {
  const series = useMemo(() => {
    if (indicator === 'lhfa') {
      const len = getWhoCurveSeries('lhfa', sex, { lhfaMode: 'length' });
      const ht = getWhoCurveSeries('lhfa', sex, { lhfaMode: 'height' });
      // For chart curves 0..24m length, 24..60m height
      return ageMonths < 24 ? len : ht;
    }
    return getWhoCurveSeries(indicator, sex);
  }, [indicator, sex, ageMonths]);

  if (series.length === 0) return null;

  const minMonth = series[0].month;
  const maxMonth = series[series.length - 1].month;
  const p3Vals = series.map((p) => valueFromWhoZScore(-1.88079, p.L, p.M, p.S));
  const p97Vals = series.map((p) => valueFromWhoZScore(1.88079, p.L, p.M, p.S));

  const allVals = [
    ...p3Vals,
    ...p97Vals,
    ...(currentValue && Number.isFinite(currentValue) ? [currentValue] : []),
    ...historyPoints.map((h) => h.value),
  ];
  const minVal = Math.floor(Math.min(...allVals) * 0.95);
  const maxVal = Math.ceil(Math.max(...allVals) * 1.05);

  const w = 340;
  const h = 210;
  const padL = 36;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xOf = (m: number) =>
    padL + ((Math.min(maxMonth, Math.max(minMonth, m)) - minMonth) / Math.max(1, maxMonth - minMonth)) * plotW;
  const yOf = (v: number) =>
    padT + plotH - ((v - minVal) / Math.max(0.1, maxVal - minVal)) * plotH;

  return (
    <div
      dir="ltr"
      className="rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900 p-3 space-y-2"
    >
      <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300 px-1">
        <span>WHO 2006 ({minMonth}–{maxMonth}m)</span>
        <span className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-0.5 bg-[#095c5c] inline-block" /> P50
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-0.5 bg-[#cc843c] inline-block" /> P3 / P97
          </span>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-52"
        role="img"
        aria-label={language === 'ar' ? 'منحنى النمو لمنظمة الصحة العالمية' : 'WHO Growth Percentile Chart'}
      >
        {/* Y grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const val = minVal + t * (maxVal - minVal);
          const y = yOf(val);
          return (
            <g key={t}>
              <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#cbd5e1" strokeOpacity="0.45" />
              <text
                x={padL - 4}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                className="fill-slate-600 dark:fill-slate-300"
              >
                {val.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* X axis ticks */}
        {[minMonth, Math.round((minMonth + maxMonth) / 2), maxMonth].map((m) => (
          <text
            key={m}
            x={xOf(m)}
            y={h - 6}
            textAnchor="middle"
            fontSize="9"
            className="fill-slate-600 dark:fill-slate-300"
          >
            {m}m
          </text>
        ))}

        {/* WHO percentile curves */}
        {Z_CURVES.map((curve) => {
          const d = series
            .map((pt, idx) => {
              const v = valueFromWhoZScore(curve.z, pt.L, pt.M, pt.S);
              return `${idx === 0 ? 'M' : 'L'}${xOf(pt.month).toFixed(1)},${yOf(v).toFixed(1)}`;
            })
            .join(' ');
          return (
            <path
              key={curve.label}
              d={d}
              fill="none"
              stroke={curve.color}
              strokeWidth={curve.label === 'P50' ? '2' : '1.2'}
              strokeDasharray={curve.dashed ? '4 3' : undefined}
            />
          );
        })}

        {/* Saved measurement dots */}
        {historyPoints
          .filter((hp) => hp.ageMonths >= minMonth && hp.ageMonths <= maxMonth)
          .map((hp, i) => (
            <circle
              key={i}
              cx={xOf(hp.ageMonths)}
              cy={yOf(hp.value)}
              r="3.5"
              fill="#095c5c"
              stroke="#ffffff"
              strokeWidth="1.2"
            />
          ))}

        {/* Active measurement dot */}
        {currentValue !== null &&
          Number.isFinite(currentValue) &&
          ageMonths >= minMonth &&
          ageMonths <= maxMonth && (
            <circle
              cx={xOf(ageMonths)}
              cy={yOf(currentValue)}
              r="5.5"
              fill="#cc843c"
              stroke="#ffffff"
              strokeWidth="2"
            />
          )}
      </svg>
    </div>
  );
}

export default function GrowthChartPage() {
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';
  const activeChild = activeProfile?.type === 'child' ? (activeProfile as ChildProfile) : null;

  const computedProfileAges = useMemo(() => {
    if (!activeChild) return null;
    return calculateChildAges(
      activeChild.birthDate,
      activeChild.gestationalAgeAtBirthWeeks,
      activeChild.gestationalAgeAtBirthDays,
      todayDate
    );
  }, [activeChild, todayDate]);

  const [sex, setSex] = useState<ChildSex>(activeChild?.sex ?? 'boy');
  const [ageMonthsInput, setAgeMonthsInput] = useState<string>(() =>
    computedProfileAges ? computedProfileAges.effectiveGrowthMonths.toFixed(1) : '24'
  );
  const [indicator, setIndicator] = useState<GrowthIndicatorKey>('lhfa');
  const [weightKgInput, setWeightKgInput] = useState<string>('12.2');
  const [heightCmInput, setHeightCmInput] = useState<string>('87.8');
  const [headCmInput, setHeadCmInput] = useState<string>('48.3');
  const [position, setPosition] = useState<GrowthMeasurementPosition>('recumbent');
  const [history, setHistory] = useState<GrowthMeasurementRecord[]>([]);

  useEffect(() => {
    if (activeChild && computedProfileAges) {
      setSex(activeChild.sex);
      const effMonths = Number(computedProfileAges.effectiveGrowthMonths.toFixed(1));
      setAgeMonthsInput(String(effMonths));
      setPosition(effMonths < 24 ? 'recumbent' : 'standing');
    }
  }, [activeChild, computedProfileAges]);

  const profileScopeId = activeChild?.id ?? 'standalone-child';

  useEffect(() => {
    let active = true;
    (async () => {
      const rows = await db.growthMeasurements.where('profileId').equals(profileScopeId).toArray();
      rows.sort((a, b) => a.ageDays - b.ageDays);
      if (active) setHistory(rows);
    })();
    return () => {
      active = false;
    };
  }, [profileScopeId]);

  const ageMonths = Number(ageMonthsInput);
  const weightKg = Number(weightKgInput);
  const heightCm = Number(heightCmInput);
  const headCm = Number(headCmInput);
  const computedBmi =
    heightCm > 0 && weightKg > 0 ? Number((weightKg / ((heightCm / 100) * (heightCm / 100))).toFixed(1)) : 0;

  const activeValue =
    indicator === 'wfa'
      ? weightKg
      : indicator === 'lhfa'
        ? heightCm
        : indicator === 'hcfa'
          ? headCm
          : computedBmi;

  const evalResult = useMemo(
    () =>
      evaluateWhoGrowth({
        indicator,
        sex,
        ageMonths,
        value: activeValue,
        measurementPosition: position,
      }),
    [indicator, sex, ageMonths, activeValue, position]
  );

  if (evalResult.status === 'unavailable') {
    return <UnderClinicalReviewCard language={language} />;
  }

  const handleSaveMeasurement = async () => {
    if (!Number.isFinite(ageMonths) || ageMonths < 0) return;
    const record: GrowthMeasurementRecord = {
      id: `growth-${Date.now()}`,
      profileId: profileScopeId,
      recordedAt: formatCivilDate(todayDate),
      ageDays: Math.round(ageMonths * WHO_DAYS_PER_MONTH),
      weightKg: Number.isFinite(weightKg) && weightKg > 0 ? weightKg : undefined,
      heightCm: Number.isFinite(heightCm) && heightCm > 0 ? heightCm : undefined,
      headCm: Number.isFinite(headCm) && headCm > 0 ? headCm : undefined,
      measurementPosition: position,
      createdAt: new Date().toISOString(),
    };
    await db.growthMeasurements.put(record);
    setHistory((prev) => [...prev, record].sort((a, b) => a.ageDays - b.ageDays));
  };

  const handleDeleteMeasurement = async (id: string) => {
    await db.growthMeasurements.delete(id);
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const chartHistoryPoints = history
    .map((h) => {
      const m = h.ageDays / WHO_DAYS_PER_MONTH;
      let val: number | undefined;
      if (indicator === 'wfa') val = h.weightKg;
      else if (indicator === 'lhfa') val = h.heightCm;
      else if (indicator === 'hcfa') val = h.headCm;
      else if (h.weightKg && h.heightCm) {
        val = h.weightKg / ((h.heightCm / 100) * (h.heightCm / 100));
      }
      return val ? { ageMonths: m, value: val } : null;
    })
    .filter((p): p is { ageMonths: number; value: number } => p !== null);

  return (
    <div
      className="max-w-3xl mx-auto space-y-5 pb-8"
      dir={isRtl ? 'rtl' : 'ltr'}
      id="who-growth-page"
    >
      <header className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-100 dark:border-teal-900 p-5 sm:p-6 shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-[#095c5c] text-white flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar'
                  ? 'منحنيات النمو القياسية (منظمة الصحة العالمية)'
                  : 'WHO Child Growth Standards (0–60 Months)'}
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {language === 'ar'
                  ? 'حساب دقيق للمئين ودرجة الانحراف المعياري (LMS) مع مراعاة العمر المصحح للخدج.'
                  : 'Exact WHO LMS z-scores & percentiles with preterm corrected age.'}
              </p>
            </div>
          </div>
        </div>

        {activeChild && computedProfileAges?.useCorrectedAge && computedProfileAges.corrected && (
          <div className="mt-2 p-3 rounded-2xl bg-[#f0f7f7] dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-xs font-bold text-[#095c5c] dark:text-teal-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {language === 'ar'
                ? `مولود خديج (${activeChild.gestationalAgeAtBirthWeeks} أسبوع): يتم التقييم بالعمر المصحح (${computedProfileAges.corrected.completedMonths} شهر) إلى جانب العمر الزمني (${computedProfileAges.chronological.completedMonths} شهر).`
                : `Preterm (${activeChild.gestationalAgeAtBirthWeeks}w): plotted using corrected age (${computedProfileAges.corrected.completedMonths}m) alongside chronological (${computedProfileAges.chronological.completedMonths}m).`}
            </span>
          </div>
        )}
      </header>

      {/* Child parameters + measurements */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {language === 'ar' ? 'الجنس' : 'Sex'}
            </span>
            <div className="grid grid-cols-2 gap-1 bg-[#faf9f5] dark:bg-[#0f1717] p-1 rounded-xl border border-slate-200 dark:border-teal-900">
              {(['boy', 'girl'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSex(s)}
                  data-testid={`sex-${s}`}
                  className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    sex === s
                      ? 'bg-[#095c5c] text-white'
                      : 'text-slate-700 dark:text-slate-300'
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
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'العمر (أشهر)' : 'Age (months)'}
            </span>
            <input
              type="number"
              min={0}
              max={72}
              step={0.5}
              value={ageMonthsInput}
              onChange={(e) => setAgeMonthsInput(e.target.value)}
              data-testid="growth-age-input"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'الوزن (كغم)' : 'Weight (kg)'}
            </span>
            <input
              type="number"
              min={0.5}
              max={40}
              step={0.1}
              value={weightKgInput}
              onChange={(e) => setWeightKgInput(e.target.value)}
              data-testid="growth-weight-input"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'الطول (سم)' : 'Length/Height (cm)'}
            </span>
            <input
              type="number"
              min={30}
              max={140}
              step={0.1}
              value={heightCmInput}
              onChange={(e) => setHeightCmInput(e.target.value)}
              data-testid="growth-height-input"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              {language === 'ar' ? 'محيط الرأس (سم)' : 'Head circumference (cm)'}
            </span>
            <input
              type="number"
              min={25}
              max={60}
              step={0.1}
              value={headCmInput}
              onChange={(e) => setHeadCmInput(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-[#1f2a2a] dark:text-slate-100 font-bold tabular-nums"
            />
          </label>

          <div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {language === 'ar' ? 'وضعية قياس الطول' : 'Length/Height position'}
            </span>
            <div className="grid grid-cols-2 gap-1 bg-[#faf9f5] dark:bg-[#0f1717] p-1 rounded-xl border border-slate-200 dark:border-teal-900">
              {(['recumbent', 'standing'] as const).map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPosition(pos)}
                  data-testid={`position-${pos}`}
                  className={`py-2 px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    position === pos
                      ? 'bg-[#095c5c] text-white'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {pos === 'recumbent'
                    ? language === 'ar'
                      ? 'مستلقياً (< سنتين)'
                      : 'Lying (< 24m)'
                    : language === 'ar'
                      ? 'واقفاً (≥ سنتين)'
                      : 'Standing (≥ 24m)'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Indicator Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            { id: 'lhfa', ar: 'الطول / الارتفاع', en: 'Length / Height' },
            { id: 'wfa', ar: 'الوزن للعمر', en: 'Weight-for-age' },
            { id: 'hcfa', ar: 'محيط الرأس', en: 'Head Circ.' },
            { id: 'bfa', ar: 'مؤشر الكتلة (٢٤+ ش)', en: 'BMI (24m+)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setIndicator(tab.id)}
            data-testid={`indicator-${tab.id}`}
            className={`py-2.5 px-3 rounded-2xl text-xs font-extrabold cursor-pointer border transition-colors ${
              indicator === tab.id
                ? 'bg-[#095c5c] text-white border-[#095c5c]'
                : 'bg-white dark:bg-[#162222] text-[#1f2a2a] dark:text-slate-200 border-slate-200 dark:border-teal-900'
            }`}
          >
            {tab[language]}
          </button>
        ))}
      </div>

      {/* Results + Chart */}
      <section
        className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 sm:p-6 shadow-xs space-y-4"
        data-testid="growth-result-panel"
      >
        {evalResult.status === 'out_of_range' && (
          <p className="text-sm font-bold text-[#a86829] dark:text-amber-300">
            {language === 'ar'
              ? 'منحنيات منظمة الصحة العالمية القياسية تغطي العمر من الولادة حتى ٦٠ شهراً (٥ سنوات). فوق ٦٠ شهراً تُراجع القياسات مع طبيب الصحة المدرسية.'
              : 'WHO Child Growth Standards cover ages 0 to 60 months (5 years). Above 60 months, review measurements with your family physician.'}
          </p>
        )}

        {evalResult.status === 'bmi_under_24m' && (
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
            {language === 'ar'
              ? 'مؤشر كتلة الجسم للعمر يُعرض بدءاً من ٢٤ شهراً. دون السنتين نتابع الوزن والطول ومحيط الرأس.'
              : 'BMI-for-age is displayed from 24 months onward. Below 24 months, follow weight, length, and head circumference.'}
          </p>
        )}

        {evalResult.status === 'ok' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
                  {language === 'ar' ? 'المئين القياسي (WHO Percentile)' : 'WHO Percentile & Z-Score'}
                </span>
                <div className="flex items-baseline gap-2.5">
                  <strong
                    data-testid="growth-percentile-output"
                    className="font-display font-black text-3xl text-[#095c5c] dark:text-teal-300 tabular-nums"
                  >
                    {evalResult.percentile}%
                  </strong>
                  <span
                    dir="ltr"
                    className="text-xs font-bold px-2 py-0.5 rounded-lg bg-[#faf9f5] dark:bg-[#0f1717] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-teal-900 tabular-nums"
                  >
                    Z = {evalResult.zScore}
                  </span>
                </div>
                {evalResult.positionAdjusted && (
                  <span className="text-xs text-slate-600 dark:text-slate-400 block">
                    {language === 'ar'
                      ? `تم تطبيق تعديل WHO الرسمي (±0.7 سم) للتحويل بين الاستلقاء والوقوف (${evalResult.adjustedValue} سم).`
                      : `WHO 0.7 cm recumbent/standing conversion applied (${evalResult.adjustedValue} cm).`}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveMeasurement}
                data-testid="save-growth-btn"
                className="px-4 py-2.5 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-sm font-bold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Ruler className="w-4 h-4" />
                <span>{language === 'ar' ? 'حفظ القراءة' : 'Save reading'}</span>
              </button>
            </div>

            {evalResult.band && (
              <div
                className={`p-4 rounded-2xl border space-y-1 ${
                  evalResult.band.tone === 'calm'
                    ? 'bg-[#f0f7f7] dark:bg-teal-950/60 border-teal-200 dark:border-teal-800 text-[#1f2a2a] dark:text-teal-100'
                    : 'bg-[#fcf6ef] dark:bg-[#241b12] border-[#cc843c]/60 text-[#1f2a2a] dark:text-amber-100'
                }`}
              >
                <strong className="text-sm font-extrabold block">
                  {evalResult.band.title[language]}
                </strong>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {evalResult.band.body[language]}
                </p>
              </div>
            )}

            <WhoSvgChart
              indicator={indicator}
              sex={sex}
              ageMonths={ageMonths}
              currentValue={evalResult.adjustedValue}
              historyPoints={chartHistoryPoints}
              language={language}
            />
          </>
        )}
      </section>

      {/* Saved measurements history */}
      {history.length > 0 && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900/70 p-5 space-y-3">
          <h2 className="font-display font-bold text-sm text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'سجل قياسات النمو (محلياً)' : 'Saved Growth Measurements'}
          </h2>
          <div className="space-y-2">
            {history.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] border border-slate-200 dark:border-teal-900 text-xs"
              >
                <div className="tabular-nums">
                  <strong className="font-bold text-[#1f2a2a] dark:text-slate-100">
                    {(m.ageDays / WHO_DAYS_PER_MONTH).toFixed(1)}{' '}
                    {language === 'ar' ? 'شهر' : 'mo'}
                  </strong>
                  <span className="text-slate-600 dark:text-slate-300 ms-2">
                    {m.weightKg ? `${m.weightKg} kg` : ''}{' '}
                    {m.heightCm ? `• ${m.heightCm} cm` : ''}{' '}
                    {m.headCm ? `• HC ${m.headCm} cm` : ''}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteMeasurement(m.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-600 cursor-pointer"
                  aria-label="Delete growth entry"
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
