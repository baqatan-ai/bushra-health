/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  HelpCircle, 
  Clock, 
  Heart, 
  Activity, 
  Sparkles, 
  ArrowRight, 
  AlertCircle 
} from 'lucide-react';
import { addDays, subMonths } from 'date-fns';
import { useLanguage } from '../context/LanguageContext';
import {
  calculatePregnancyProgress,
  formatCivilDate,
  getMuscatToday,
  parseCivilDate,
} from '../lib/dates';

interface PregnancyDueDateCalculatorProps {
  onSelectWeek?: (week: number) => void;
}

export default function PregnancyDueDateCalculator({ onSelectWeek }: PregnancyDueDateCalculatorProps) {
  const { language, todayDate } = useLanguage();
  const isRtl = language !== 'en';

  // Calculator inputs
  const [calcMethod, setCalcMethod] = useState<'lmp' | 'conception'>('lmp');
  const [inputDate, setInputDate] = useState<string>(() => {
    return formatCivilDate(subMonths(getMuscatToday(), 3));
  });
  const [cycleLength, setCycleLength] = useState<number>(28);

  const calculations = useMemo(() => {
    if (!inputDate) return null;
    try {
      const baseDate = parseCivilDate(inputDate);
      const lmpDate = calcMethod === 'lmp' ? baseDate : addDays(baseDate, -14);
      const prog = calculatePregnancyProgress(
        {
          datingMethod: 'lmp',
          lmpDate: formatCivilDate(lmpDate),
          cycleLengthDays: calcMethod === 'lmp' ? cycleLength : 28,
        },
        todayDate
      );

      const dueDate = parseCivilDate(prog.eddIso);
      const lmpBase = parseCivilDate(prog.effectiveLmpIso);
      const conceptionDate = addDays(lmpBase, 14);
      const firstTrimesterEnd = addDays(lmpBase, 91);
      const secondTrimesterEnd = addDays(lmpBase, 189);

      const formatDate = (date: Date) => {
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString(language === 'en' ? 'en-US' : 'ar-SA', options);
      };

      let currentTrimesterTextEn = '';
      let currentTrimesterTextAr = '';
      if (!prog.isPreConception && !prog.isPostTerm) {
        if (prog.trimester === 1) {
          currentTrimesterTextEn = 'First Trimester (Early Phase)';
          currentTrimesterTextAr = 'الثلث الأول (المرحلة المبكرة)';
        } else if (prog.trimester === 2) {
          currentTrimesterTextEn = 'Second Trimester (Midway Phase)';
          currentTrimesterTextAr = 'الثلث الثاني (المرحلة المتوسطة)';
        } else {
          currentTrimesterTextEn = 'Third Trimester (Late / Preparation)';
          currentTrimesterTextAr = 'الثلث الثالث (المخاض والتهيؤ)';
        }
      }

      const availableWeeks = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40];
      let resolvedTrackerWeek = 4;
      for (const w of availableWeeks) {
        if (prog.weeks >= w) {
          resolvedTrackerWeek = w;
        }
      }

      return {
        dueDate,
        formattedDueDate: formatDate(dueDate),
        gestationalDays: prog.gestationalDays,
        currentWeekNum: prog.weeks,
        currentDaysOffset: prog.days,
        daysRemaining: prog.daysRemaining,
        isFutureStart: prog.isPreConception,
        isPastDue: prog.isPostTerm,
        conceptionDate: formatDate(conceptionDate),
        firstTrimesterEnd: formatDate(firstTrimesterEnd),
        secondTrimesterEnd: formatDate(secondTrimesterEnd),
        currentTrimesterText: language === 'en' ? currentTrimesterTextEn : currentTrimesterTextAr,
        progressPercentage: prog.progressPercent,
        resolvedTrackerWeek,
      };
    } catch {
      return null;
    }
  }, [calcMethod, inputDate, cycleLength, language, todayDate]);

  return (
    <div 
      className="bg-white dark:bg-[#162222] rounded-3xl border border-amber-100 dark:border-amber-900/60 shadow-sm p-6 sm:p-8 space-y-6"
      id="pregnancy-due-date-calculator"
    >
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rose-50 pb-5 ${isRtl ? 'text-end' : 'text-start'}`}>
        <div className="space-y-1">
          <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span className="p-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-lg">
              <Calendar className="w-5 h-5" />
            </span>
            {language === 'en' ? 'Clinical Gestational Age & Due Date Calculator' : 'حاسبة الحمل الطبية وتحديد موعد الولادة المتوقع'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
            {language === 'en' 
              ? 'Calculate your estimated due date, gestational week progression, remaining countdown, and precise clinical trimester milestones.' 
              : 'قومي بحساب التاريخ المتوقع لولادتك، وعمر الحمل الحالي بالأسبوع واليوم بدقة، بالإضافة لمعالم وصور نمو الأثلاث الحملية الثلاث.'}
          </p>
        </div>
        <span className="self-start md:self-center px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-100 dark:border-emerald-900/60">
          {language === 'en' ? 'Medical Guidelines Math' : 'مطابق للمقاييس السريرية'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* INPUT PANEL (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <h4 className={`text-xs font-bold text-slate-700 dark:text-slate-200 tracking-wide uppercase ${isRtl ? 'text-end' : 'text-start'}`}>
            {language === 'en' ? 'Pregnancy Parameters' : 'معطيات تفاصيل الحمل'}
          </h4>

          {/* Calculator Methods Switching */}
          <div className="space-y-2">
            <label className={`text-xs text-slate-600 dark:text-slate-300 font-bold block ${isRtl ? 'text-end' : 'text-start'}`}>
              {language === 'en' ? 'Calculation Source Method:' : 'طريقة الحساب الدقيقة:'}
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-[#0f1717] p-1 rounded-xl border border-slate-100 dark:border-slate-800 select-none">
              <button
                type="button"
                onClick={() => setCalcMethod('lmp')}
                className={`py-2 text-center text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  calcMethod === 'lmp' 
                    ? 'bg-amber-700 text-white shadow-sm' 
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-900'
                }`}
              >
                {language === 'en' ? 'Last Period (LMP)' : 'آخر دورة شهرية'}
              </button>
              <button
                type="button"
                onClick={() => setCalcMethod('conception')}
                className={`py-2 text-center text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  calcMethod === 'conception' 
                    ? 'bg-amber-700 text-white shadow-sm' 
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-900'
                }`}
              >
                {language === 'en' ? 'Conception Date' : 'تاريخ الإخصاب تقريباً'}
              </button>
            </div>
          </div>

          {/* Date Selector input */}
          <div className="space-y-2">
            <label className={`text-xs text-slate-600 dark:text-slate-300 font-extrabold block ${isRtl ? 'text-end' : 'text-start'}`}>
              {calcMethod === 'lmp' 
                ? (language === 'en' ? 'First Day of Last Menstrual Period:' : 'تاريخ أول يوم لآخر دورة شهرية:')
                : (language === 'en' ? 'Estimated Date of Conception:' : 'تاريخ الإخصاب التقريبي لقاحاً:')}
            </label>
            <div className="relative">
              <input
                type="date"
                value={inputDate}
                onChange={(e) => setInputDate(e.target.value)}
                className={`w-full p-3 bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 transition-all ${isRtl ? 'text-end' : 'text-start'}`}
              />
            </div>
          </div>

          {/* Cycle Length (Only for LMP style) */}
          {calcMethod === 'lmp' && (
            <div className="space-y-2">
              <div className={`flex justify-between items-center ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                  {cycleLength} {language === 'en' ? 'days' : 'يوماً'}
                </span>
                <label className="text-xs text-slate-700 dark:text-slate-200 font-bold block">
                  {language === 'en' ? 'Average Menstrual Cycle Length:' : 'متوسط طول الدورة الشهرية لديكِ:'}
                </label>
              </div>
              <input
                type="range"
                min="21"
                max="35"
                value={cycleLength}
                onChange={(e) => setCycleLength(parseInt(e.target.value, 10))}
                className="w-full h-1.5 bg-slate-200 accent-amber-700 rounded-lg cursor-pointer appearance-none"
              />
              <div className="flex justify-between text-[9px] text-slate-400 dark:text-slate-400 font-bold font-mono">
                <span>21 d</span>
                <span>28 d (Default)</span>
                <span>35 d</span>
              </div>
            </div>
          )}

          {/* Clinical Info Box */}
          <div className="p-3 bg-rose-50/50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-2xl flex items-start gap-2.5">
            <HelpCircle className="w-4.5 h-4.5 text-amber-700 dark:text-amber-300 flex-shrink-0 mt-0.5" />
            <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {language === 'en'
                ? 'Standard pregnancy calculations (Naegele’s Rule) assume a typical gestational timeline of 280 days (40 weeks) from the first day of the last menstrual period, modified proactively according to your typical cycle length.'
                : 'تعتمد الحسبة التقليدية الطبية (قاعدة نيغل) بشكل قياسي على مدة ٢٨٠ يوماً (٤٠ أسبوعاً) من اليوم الأول لآخر حيض مع التعديل التلقائي ليتناسب طردياً مع طول دورتك الشهرية الخاصة لتفادي الخطأ.'}
            </p>
          </div>
        </div>

        {/* OUTPUT PANEL (7 cols) */}
        <div className="lg:col-span-7 bg-slate-50/40 rounded-2xl border border-slate-200/60 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
          {calculations ? (
            calculations.isFutureStart ? (
              <div className="flex flex-col items-center justify-center text-center p-8 space-y-3 my-auto">
                <AlertCircle className="w-10 h-10 text-amber-700 dark:text-amber-300 animate-pulse" />
                <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'Invalid or Future Input Date' : 'تاريخ مدخل غير مستحق'}
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                  {language === 'en' 
                    ? 'The selected date is in the future or too recent to calculate gestational progress. Please enter a valid past pregnancy date.' 
                    : 'التاريخ المختار هو تاريخ مستقبلي أو حديث للغاية لحساب عمر كيس الحمل وجنينكِ السليم. يرجى إدخال تاريخ صحيح.'}
                </p>
              </div>
            ) : calculations.isPastDue ? (
              <div className="flex flex-col items-center justify-center text-center p-8 space-y-4 my-auto">
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-2xl">
                  👶
                </div>
                <h5 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'Delightful New Arrival!' : 'مرحباً بالضيف الجديد!'}
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                  {language === 'en' 
                    ? 'The selected date indicates a complete 40+ gestational frame. If you have welcomed your baby, browse our postpartum guides!' 
                    : 'عمر الحمل المدخل يشير إلى اكمال أكثر من ٤٠ أسبوعاً بالكامل والميلاد. يرجى تصفح أدلة الرضاعة والفطام بالمنصة!'}
                </p>
                <div className="text-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 p-3 rounded-xl font-medium text-slate-700 dark:text-slate-200">
                  {language === 'en' ? 'Estimated Birth Date was: ' : 'موعد الميلاد المتوقع كان: ' }
                  <span className="text-amber-700 dark:text-amber-300 font-extrabold">{calculations.formattedDueDate}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Visual Dashboard Card with current progress */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Due Date Output Block */}
                  <div className="bg-white dark:bg-[#162222] border border-amber-100 dark:border-amber-900/60 rounded-2xl p-4.5 flex flex-col justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold block uppercase tracking-wide">
                        {language === 'en' ? 'Estimated Due Date (EDD)' : 'موعد الولادة المتوقع (EDD)'}
                      </span>
                      <strong className="text-sm sm:text-base text-amber-700 dark:text-amber-300 font-black block mt-1.5 leading-snug">
                        {calculations.formattedDueDate}
                      </strong>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-bold font-mono">
                      <Clock className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300" />
                      <span>
                        {calculations.daysRemaining} {language === 'en' ? 'Days remaining' : 'يوماً متبقياً'}
                      </span>
                    </div>
                  </div>

                  {/* Gestational Age Output Block */}
                  <div className="bg-white dark:bg-[#162222] border border-amber-100 dark:border-amber-900/60 rounded-2xl p-4.5 flex flex-col justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold block uppercase tracking-wide">
                        {language === 'en' ? 'Current Gestational Age' : 'العمر الجنيني الحالي'}
                      </span>
                      <strong className="text-base sm:text-lg text-slate-800 dark:text-slate-100 font-black block mt-1 leading-snug">
                        {calculations.currentWeekNum} {language === 'en' ? 'Weeks' : 'أسبوعاً'}
                        {calculations.currentDaysOffset > 0 && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                            {language === 'en' ? ` & ${calculations.currentDaysOffset} Days` : ` و ${calculations.currentDaysOffset} أيام`}
                          </span>
                        )}
                      </strong>
                    </div>
                    <div className="mt-2.5 text-[10px] bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-full font-bold inline-block self-start">
                      {calculations.currentTrimesterText}
                    </div>
                  </div>

                </div>

                {/* Progress bar of pregnancy */}
                <div className="space-y-2">
                  <div className={`flex justify-between items-center text-[10px] font-bold text-slate-500 dark:text-slate-400 ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
                    <span>{calculations.progressPercentage}% {language === 'en' ? 'Complete' : 'مكتمل'}</span>
                    <span>{language === 'en' ? 'Pregnancy Timeline' : 'الخط الزمني للحمل'}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-linear-to-r from-amber-700 to-amber-700 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${calculations.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Trimester Timeline Details */}
                <div className="space-y-3">
                  <h5 className={`text-[11px] font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider ${isRtl ? 'text-end' : 'text-start'}`}>
                    {language === 'en' ? 'Clinical Trimester Milestone Targets' : 'أهداف معالم تقدم الأثلاث السريرية'}
                  </h5>
                  <div className="space-y-2">
                    
                    {/* Conception */}
                    <div className={`flex justify-between items-center p-2.5 bg-white dark:bg-[#162222] rounded-xl border border-slate-100 dark:border-slate-800 text-xs ${isRtl ? 'flex-row-reverse text-end' : 'flex-row text-start'}`}>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{language === 'en' ? 'Est. Conception Date' : 'تاريخ الإخصاب المتوقع'}</span>
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px] font-bold">{calculations.conceptionDate}</span>
                    </div>

                    {/* 1st Trimester */}
                    <div className={`flex justify-between items-center p-2.5 bg-white dark:bg-[#162222] rounded-xl border border-slate-100 dark:border-slate-800 text-xs ${isRtl ? 'flex-row-reverse text-end' : 'flex-row text-start'}`}>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{language === 'en' ? 'First Trimester Ends (Wk 13)' : 'انتهاء الثلث الأول (الأسبوع ١٣)'}</span>
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px] font-bold">{calculations.firstTrimesterEnd}</span>
                    </div>

                    {/* 2nd Trimester */}
                    <div className={`flex justify-between items-center p-2.5 bg-white dark:bg-[#162222] rounded-xl border border-slate-100 dark:border-slate-800 text-xs ${isRtl ? 'flex-row-reverse text-end' : 'flex-row text-start'}`}>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-teal-500 dark:bg-teal-950/50"></span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{language === 'en' ? 'Second Trimester Ends (Wk 27)' : 'انتهاء الثلث الثاني (الأسبوع ٢٧)'}</span>
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px] font-bold">{calculations.secondTrimesterEnd}</span>
                    </div>

                  </div>
                </div>

                {/* Direct Action Connection: Sync current pregnancy week to week-by-week tracker */}
                {onSelectWeek && (
                  <button
                    type="button"
                    onClick={() => onSelectWeek(calculations.resolvedTrackerWeek)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-sm cursor-pointer select-none"
                  >
                    <Sparkles className="w-4.5 h-4.5 text-amber-100" />
                    <span>
                      {language === 'en' 
                        ? `Focus week-by-week tracker on my week: Wk ${calculations.resolvedTrackerWeek}`
                        : `مزامنة متتبع أسابيع الحمل لمستواي الحالي: الأسبوع ${calculations.resolvedTrackerWeek}`}
                    </span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                )}

              </div>
            )
          ) : (
            <div className="text-center p-8 text-slate-400 dark:text-slate-400 text-xs font-semibold my-auto">
              {language === 'en' ? 'Enter your gestational details to generate prediction calculations.' : 'يرجى إدخال البيانات أعلاه للتحقق من حسبة الحمل.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
