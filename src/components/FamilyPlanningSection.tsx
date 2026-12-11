/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  AlertTriangle,
  Info,
  Heart,
  Sparkles,
  Shield,
  Layers,
  Baby,
  Users,
  CheckCircle2,
  HelpCircle,
  Activity,
  ArrowRight
} from 'lucide-react';
import { OvulationResult } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { calculateCycleSummary } from '../lib/dates';

export default function FamilyPlanningSection() {
  const { language, todayDate } = useLanguage();
  const [lastPeriod, setLastPeriod] = useState<string>('2026-12-01');
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [ovulationResult, setOvulationResult] = useState<OvulationResult | null>(null);
  
  // Interactive Spacing Academy state
  const [activePlanningTab, setActivePlanningTab] = useState<'concept' | 'importance' | 'methods'>('concept');

  const handleCalculate = () => {
    if (!lastPeriod) return;
    try {
      const summary = calculateCycleSummary(lastPeriod, cycleLength, todayDate);
      setOvulationResult({
        nextPeriodDate: summary.nextPeriodIso,
        ovulationDate: summary.ovulationIso,
        fertileStart: summary.fertileStartIso,
        fertileEnd: summary.fertileEndIso,
        pregnancyTestDate: summary.nextPeriodIso,
      });
    } catch {
      setOvulationResult(null);
    }
  };

  useEffect(() => {
    handleCalculate();
  }, [lastPeriod, cycleLength]);

  const isRtl = language !== 'en';

  const spacingTabs = [
    { id: 'concept', labelAr: 'مفهوم المباعدة', labelEn: 'Spacing Concept', icon: Info },
    { id: 'importance', labelAr: 'أهمية المباعدة', labelEn: 'Why It Matters', icon: Heart },
    { id: 'methods', labelAr: 'وسائل المباعدة المختلفة', labelEn: 'Spacing Methods', icon: Layers },
  ];

  return (
    <div className="space-y-10 py-6" id="family-planning-section-container" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Page Title */}
      <section className={`${isRtl ? 'text-end' : 'text-start'} space-y-2`}>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-xl">
            <Calendar className="w-6 h-6" />
          </span>
          {language === 'en' ? 'Family Planning & Spacing' : 'التخطيط الأسري'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          {language === 'en'
            ? 'Access smart, clinical-grade trackers to calculate fertile windows and ovulation days, mapping secure pediatric birth intervals to maintain maternal wellbeing.'
            : 'دعم صحتكِ الإنجابية الممنهجة باتخاذ قرارات صحية، حساب فترات مباعدة المواليد الموصى بها، وتتبع أيام التبويض القصوى والخصوبة بدقة بيولوجية عالية لتعزيز فرص الحمل السليم أو التباعد الطبيعي.'}
        </p>
      </section>

      {/* THREE MOCK-UP INTERACTIVE WINDOWS (TABS) */}
      <div className="bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 justify-center sm:justify-start">
          {spacingTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activePlanningTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActivePlanningTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-amber-700 text-white shadow-sm' 
                    : 'bg-white dark:bg-[#162222] text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-amber-700 dark:text-amber-300'}`} />
                <span>{language === 'ar' ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* WINDOW 1: Spacing Concept */}
        {activePlanningTab === 'concept' && (
          <div className="bg-white dark:bg-[#162222] rounded-2xl p-5 sm:p-7 border border-slate-100 dark:border-slate-800 shadow-xs space-y-5 transition-opacity">
            <div className="flex items-center gap-3">
              <span className="p-2.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-xl">
                <Info className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'The Medical Concept of Birth Spacing' : 'مفهوم المباعدة بين الولادات'}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-400">
                  {language === 'en' ? 'National Medical Guidelines & Definition' : 'التعريف الطبي المعتمد في البرامج الوطنية'}
                </p>
              </div>
            </div>

            <div className="bg-amber-50/50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 rounded-2xl p-5 text-amber-950 dark:text-amber-300 text-sm sm:text-base leading-relaxed font-medium relative">
              <span className="absolute -top-3.5 end-6 bg-amber-700 text-white text-[10px] uppercase font-bold py-0.5 px-2.5 rounded-full">
                {language === 'en' ? 'Definition' : 'التعريف المعتمد'}
              </span>
              <p className="text-start">
                {language === 'en'
                  ? '“Birth Spacing is leaving an adequate, clinically recommended period – not less than 3 years (36 months) – between each pregnancy and the next, by using any of the safe and effective spacing methods provided in healthcare institutions to ensure the mother fully restores her health and wellbeing.”'
                  : '«المباعدة بين الولادات هي عبارة عن ترك فترة زمنية مناسبة لا تقل عن ثلاث سنوات (٣٦ شهراً) بين كل حمل وآخر، وذلك باستخدام إحدى وسائل المباعدة الآمنة والفعالة المتوفرة في المؤسسات الصحية لضمان استعادة الأم لعافيتها بالكامل.»'}
              </p>
            </div>

            <div className="pt-2">
              <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 bg-slate-50/40">
                <h4 className="font-bold text-xs sm:text-sm text-slate-700 dark:text-slate-200 flex items-center gap-1.5 mb-1.5">
                  <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
                  {language === 'en' ? 'The Golden 3-Year Standard' : 'قاعدة الـ ٣ سنوات الذهبية'}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'en'
                    ? 'Recommended gap is at least 3 years to prevent maternal anemia, pelvic floor distress, and high-risk pregnancies that trigger premature delivery.'
                    : 'الفترة الموصى بها هي ٣ سنوات كحد أدنى لحماية الأم من فقر الدم الغذائي ونقص الكالسيوم وإعطاء الرحم فرصة للتعافي التام وبناء مخزون غني بالمعادن الأساسية.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* WINDOW 2: Importance of Spacing */}
        {activePlanningTab === 'importance' && (
          <div className="bg-white dark:bg-[#162222] rounded-2xl p-5 sm:p-7 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6 transition-opacity">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                {language === 'en' ? 'Impact & Deep Importance of Spacing' : 'أهمية المباعدة (للأم والطفل والأسرة)'}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-400">
                {language === 'en' ? 'Reduces maternal mortality by up to 44%' : 'تساهم في خفض معدلات وفيات الأمهات بنسبة ٤٤٪'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* For Mother */}
              <div className="bg-rose-50/30 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-rose-100 dark:bg-rose-950/60 text-rose-600 rounded-lg">
                    <Heart className="w-4 h-4" />
                  </span>
                  <h4 className="font-display font-bold text-sm text-rose-800 dark:text-rose-200">
                    {language === 'en' ? 'For the Mother' : 'الأهمية للأم'}
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  <li>
                    {language === 'en' 
                      ? 'Reduces overall maternal morbidity and risks in childbirth.' 
                      : 'تخفيض نسبة المراضة والوفيات الناتجة عن الحمل والولادة.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Helps recover physical energy and body stores of Calcium & Iron.'
                      : 'فرصة لاستعادة كامل صحتها وعافيتها وتعويض مخازن الحديد والكالسيوم.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Combats postpartum stress, fatigue, and hormonal depletion.'
                      : 'وقاية الأم من الإجهاد البدني والضغوط النفسية واستعادة قوامها.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Enables better medical management of blood sugar/hypertension.'
                      : 'التحكم الإيجابي الممتاز بالأمراض المزمنة (كالسكري وارتفاع ضغط الدم).'}
                  </li>
                </ul>
              </div>

              {/* For Child */}
              <div className="bg-emerald-50/30 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 rounded-lg">
                    <Baby className="w-4 h-4" />
                  </span>
                  <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-300">
                    {language === 'en' ? 'For the Child' : 'الأهمية للطفل'}
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  <li>
                    {language === 'en'
                      ? 'Secures longer, undisturbed breastfeeding (at least 6mo exclusive).'
                      : 'تمنح الطفل فرصة كافية من الرضاعة الطبيعية أطول مدة ممكنة.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Significantly minimizes premature birth & low birth weight.'
                      : 'تخفيض مخاطر الولادة المبكرة وولادة أطفال ناقصي الوزن والذكاء.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Prevents chronic infant stunting (which rises with short gaps).'
                      : 'تخفيض نسبة حدوث التقزم وسوء التغذية ومخاطر النزلات المعوية.'}
                  </li>
                </ul>
              </div>

              {/* For Father & Family */}
              <div className="bg-amber-50/30 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 rounded-lg">
                    <Users className="w-4 h-4" />
                  </span>
                  <h4 className="font-display font-bold text-sm text-amber-800 dark:text-amber-300">
                    {language === 'en' ? 'For Father & Family' : 'الأهمية للأب والأسرة'}
                  </h4>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  <li>
                    {language === 'en'
                      ? 'Promotes sufficient parental focus and high-quality tutoring.'
                      : 'تمكين الأبوين من توفير الرعاية الكافية والتربية والتوعية الطبية.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Reduces mental and physical fatigue for both busy parents.'
                      : 'حماية الأب ورب الأسرة من الإرهاق الذهني والجسدي لخدمة عياله.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Supports family budgeting to cover expenses comfortably.'
                      : 'مساعدة رب الأسرة على تحمل النفقات والتعليم وحياة معيشية أفضل.'}
                  </li>
                  <li>
                    {language === 'en'
                      ? 'Assures a quiet, cooperative, and emotionally stable household.'
                      : 'تأسيس بيئة أسرية دافئة، هادئة، ومستقرة، صالحة لوقاية أجيال الغد.'}
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* WINDOW 3: Spacing Methods Matrix */}
        {activePlanningTab === 'methods' && (
          <div className="bg-white dark:bg-[#162222] rounded-2xl p-5 sm:p-7 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6 transition-opacity">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-300 rounded-xl">
                  <Layers className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                    {language === 'en' ? 'The Medical Birth Spacing Methods' : 'وسائل المباعدة المختلفة'}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-400">
                    {language === 'en' ? 'Hormonal, mechanical, and natural resources' : 'جميع الوسائل متوفرة بالمراكز الصحية وتعتمد على ملائمتك الصحية'}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold bg-slate-900 text-white px-2.5 py-1 rounded-full uppercase">
                {language === 'en' ? 'Available Free of Charge' : 'تقدم مجاناً'}
              </span>
            </div>

            {/* Methods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Method 1: Implant */}
              <div className="border border-amber-100 dark:border-amber-900/60 rounded-3xl p-5 sm:p-6 bg-amber-50/5 dark:bg-amber-950/40 hover:border-amber-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? 'Ultra-High Efficacy' : 'فعالية قصوى حديثة'}
                    </span>
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-amber-100 dark:border-amber-900/60">
                      ٣ {language === 'en' ? 'Years' : 'سنوات'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Subcutaneous Implant (The Capsule)' : 'الغرسة تحت الجلد (الكبسولة)'}
                  </h4>
                  
                  <div className="mb-4 bg-amber-50/50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200/40 dark:border-amber-900/60 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبية'}
                    </span>
                    <span className="text-amber-700 dark:text-amber-300 font-extrabold text-lg sm:text-lg block leading-tight mt-0.5">
                      ٩٩.٩٪
                    </span>
                    <span className="text-[9px] text-amber-700 dark:text-amber-300 block">
                      {language === 'en' ? 'One of the most secure modern spacing options' : 'من أكثر الوسائل الحديثة مأمونية ووقاية'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'A small flexible matchstick-sized tube release progestin, inserted easily under local anesthesia in minutes.' 
                      : 'عبارة عن أنبوب مرن صغير وحجم عود الكبريت يُركب تحت الجلد بالذراع تحت تخدير موضعي بسيط في دقائق معدودة.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'Key Benefits & Medical Pros' : 'أبرز الفوائد الطبية والمزايا:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? 'Eradicates risk of daily habit or timing slips' : 'تزيل تماماً خطر السهو والنسيان أو الالتزام اليومي.'}
                      </li>
                      <li>
                        {language === 'en' ? '100% safe for breastfeeding moms (under 6 months too)' : 'آمنة وصالحة تماماً للمرضعات والطفل الرضيع.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Fast onset within 24 hours of placement' : 'سريعة المفعول وتبدأ عملها الوقائي خلال ٢٤ ساعة فقط.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Immediate fertility return upon medical remove' : 'رجوع فوري ملموس للخصوبة مباشرة ومجرد إزالتها.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Method 2: Copper IUD */}
              <div className="border border-teal-100 dark:border-teal-900 rounded-3xl p-5 sm:p-6 bg-teal-50/5 dark:bg-teal-950/50 hover:border-teal-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? 'Hormone-Free Physical' : 'حديثة فيزيائية آمنة'}
                    </span>
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-300 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-teal-100 dark:border-teal-900">
                      ٨ - ١٠ {language === 'en' ? 'Years' : 'سنوات'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Copper Intrauterine Device (IUD)' : 'اللولب النحاسي'}
                  </h4>
                  
                  <div className="mb-4 bg-teal-50/50 dark:bg-teal-950/50 p-2.5 rounded-xl border border-teal-200/40 dark:border-teal-900 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبية'}
                    </span>
                    <span className="text-teal-700 dark:text-teal-300 font-extrabold text-lg sm:text-xl block leading-tight mt-0.5">
                      ٩٩.٧٪
                    </span>
                    <span className="text-[9px] text-teal-500 block">
                      {language === 'en' ? 'Ultra long-acting mechanical barrier design' : 'حماية ميكانيكية فائقة الأمد وممتدة لمنع الحمل'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'Small flexible T-shaped plastic device coated in copper placed in uterus by a health specialist.' 
                      : 'قطعة بلاستيكية صغيرة مغطاة بالنحاس في حجم عقلة الإصبع تضعها الطبيبة المختصة بالرحم بآلية آمنة.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'Key Benefits & Medical Pros' : 'أبرز الفوائد الطبية والمزايا:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? '100% estrogen-free (zero mood swings or weight gain)' : 'خلّو تام من الهرمونات (لا يسبب غثيان أو تقلب للمزاج).'}
                      </li>
                      <li>
                        {language === 'en' ? 'Extremely durable, cost-effective long-gap service' : 'صلاحية فائقة الطول للراغبات بالمباعدة لغاية ١٠ سنوات.'}
                      </li>
                      <li>
                        {language === 'en' ? 'No influence on milk volume or supply quality' : 'لا يؤثر أبداً على كمية الحليب أو الرضاعة الطبيعية.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Instant fertility restoration when uninstalled' : 'إمكانية إزالته بسهولة بالعيادة لاستعادة الخصوبة الفورية.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Method 3: Injection */}
              <div className="border border-rose-100 dark:border-rose-900/60 rounded-3xl p-5 sm:p-6 bg-rose-50/5 dark:bg-rose-950/40 hover:border-rose-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? 'Quarterly Shot' : 'هرمونية ربع سنوية'}
                    </span>
                    <span className="text-xs font-bold text-rose-600 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-rose-100 dark:border-rose-900/60">
                      ٣ {language === 'en' ? 'Months' : 'أشهر'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Depo-Provera Injection' : 'إبرة المباعدة (الديبوبروفيرا)'}
                  </h4>
                  
                  <div className="mb-4 bg-rose-50/50 dark:bg-rose-950/40 p-2.5 rounded-xl border border-rose-200/40 dark:border-rose-900/60 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبية'}
                    </span>
                    <span className="text-rose-700 dark:text-rose-200 font-extrabold text-lg sm:text-xl block leading-tight mt-0.5">
                      ٩٩٪+
                    </span>
                    <span className="text-[9px] text-rose-500 block">
                      {language === 'en' ? 'Intramuscular dose for convenient timing' : 'جرعة عضلية تعطى بانتظام للحماية المريحة'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'An intramuscular injection of progestin administered every 3 months. Prevents the monthly release of eggs.' 
                      : 'حقنة في العضل تحتوي على هرمون البروجسترون وتعطى بانتظام كل ثلاثة أشهر لمنع حدوث التبويض.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'Key Benefits & Medical Pros' : 'أبرز الفوائد الطبية والمزايا:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? 'Highly discreet contraception option' : 'درجة خصوصية وراحة ممتازة دون تتبع يومي الحبوب.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Ideal for patients with diabetes or blood pressure' : 'مناسبة جداً للمصابات بالسكري أو ارتفاع ضغط الدم.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Protects cervix from pelvic inflammation (PID)' : 'تساعد في الحماية من سرطان الرحم والتهاب الحوض.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Decreases painful sickle cell anemia crises' : 'تقلل بصورة ملحوظة من نوبات الأنيميا المنجلية.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Method 4: Combined Pills */}
              <div className="border border-teal-100 dark:border-teal-900 rounded-3xl p-5 sm:p-6 bg-teal-50/5 dark:bg-teal-950/50 hover:border-teal-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? 'Dual Hormone Oral' : 'هرمونية ثنائية مرنة'}
                    </span>
                    <span className="text-xs font-bold text-teal-600 dark:text-teal-300 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-teal-100 dark:border-teal-900">
                      {language === 'en' ? 'Daily' : 'يومي مؤقت'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Combined Oral Contraceptive Pills' : 'الحبوب ثنائية الهرمون'}
                  </h4>
                  
                  <div className="mb-4 bg-teal-50/50 dark:bg-teal-950/50 p-2.5 rounded-xl border border-teal-200/40 dark:border-teal-900 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبية'}
                    </span>
                    <span className="text-teal-700 dark:text-teal-300 font-extrabold text-lg sm:text-xl block leading-tight mt-0.5">
                      ٩٩.٧٪
                    </span>
                    <span className="text-[9px] text-teal-600 dark:text-teal-300 block">
                      {language === 'en' ? 'With perfect schedule adherence' : 'مع الالتزام بالوقت اليومي والتناول المنتظم'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'Pills containing double Estrogen and Progesterone. Prevents ovaries from producing eggs.' 
                      : 'أقراص سهلة الاستعمال تحتوي على هرموني الإستروجين والبروجستيرون تمنع نضوج وتطوير البويضة.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'Key Benefits & Medical Pros' : 'أبرز الفوائد الطبية والمزايا:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? 'Regulates cycles, curtails heavy heavy bleeding' : 'تنظيم الدورة الشهرية وتخفيف آلام وتشنجات دورتكِ.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Protects against endometrial and ovarian cancer' : 'حماية ممتازة معتمدة ضد سرطان المبيض والرحم.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Reduces symptoms of ovarian cysts & acne' : 'تخفف تكيسات المبايض المسببة لتساقط الشعر وحب الشباب.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Alleviates endometriosis pelvis severity & pain' : 'تحد من آلام بطانة الرحم المهاجرة والنزيف غير المنتظم.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Method 5: Progesterone POP */}
              <div className="border border-orange-100 rounded-3xl p-5 sm:p-6 bg-orange-50/5 hover:border-orange-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? 'Nursing Friendly POP' : 'هرمونية أحادية مخصصة'}
                    </span>
                    <span className="text-xs font-bold text-orange-600 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-orange-100">
                      {language === 'en' ? 'Daily' : 'يومي مؤقت'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Progesterone-Only Mini-Pills (POP)' : 'الحبوب أحادية الهرمون'}
                  </h4>
                  
                  <div className="mb-4 bg-orange-50/50 p-2.5 rounded-xl border border-orange-200/40 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبية'}
                    </span>
                    <span className="text-orange-700 font-extrabold text-lg sm:text-xl block leading-tight mt-0.5">
                      ٩٩.٧٪
                    </span>
                    <span className="text-[9px] text-orange-500 block">
                      {language === 'en' ? 'Optimized for first 6 months postpartum' : 'معدة بشكل مثالي تماماً لشهور الرضاعة الستة الأولى'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'Mini-pills contain progestin only, preventing pregnancy by thickening cervical mucus.' 
                      : 'حبوب منع الحمل المصغرة التي تحتوي على هرمون البروجستيرون فقط لتكثيف غشاء ومخاط عنق الرحم.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'Key Benefits & Medical Pros' : 'أبرز الفوائد الطبية والمزايا:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? 'Perfect for nursing moms < 6 months' : 'آمنة وصديقة جداً لغدة الحليب ولا تؤثر على الرضيع.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Fast performance within 24 hours of first pills' : 'ذات مفعول فائق السرعة وجاهزة للعمل الطبي بـ ٢٤ ساعة.'}
                      </li>
                      <li>
                        {language === 'en' ? 'No estrogen-induced vascular clotting risks' : 'خالية من الإستروجين وتصلح لموانع الجلطات والدم.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Quick ovulation resumption upon discontinuation' : 'عودة فورية كاملة للتبويض فور الرغبة والحمل.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Method 6: LAM Exclusive Nursing */}
              <div className="border border-emerald-100 dark:border-emerald-900/60 rounded-3xl p-5 sm:p-6 bg-emerald-50/5 dark:bg-emerald-950/40 hover:border-emerald-300 transition-all flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex justify-between items-center mb-3.5">
                    <span className="text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {language === 'en' ? '100% Behavioral' : 'طبيعية فسيولوجية'}
                    </span>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 bg-white/80 dark:bg-[#162222]/90 px-2 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-900/60">
                      ٦ {language === 'en' ? 'Months' : 'أشهر كحد أقصى'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-2">
                    {language === 'en' ? 'Lactational Amenorrhea Method (LAM)' : 'الرضاعة الطبيعية المطلقة'}
                  </h4>
                  
                  <div className="mb-4 bg-emerald-50/50 dark:bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-200/40 dark:border-emerald-900/60 text-center">
                    <span className="text-slate-400 dark:text-slate-400 text-[10px] block font-bold uppercase tracking-wider">
                      {language === 'en' ? 'Clinical Protection Rate' : 'معدل الحماية والفعالية الطبيعية'}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-extrabold text-lg sm:text-xl block leading-tight mt-0.5">
                      ٩٨٪
                    </span>
                    <span className="text-[9px] text-emerald-500 block">
                      {language === 'en' ? 'Under 4 strict, non-negotiable conditions' : 'عند الاستيفاء المطلق والأكيد للشروط الأربعة مجتمعة'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {language === 'en' 
                      ? 'Natural temporary spacing using high prolactin from frequent suckling to block ovulation.' 
                      : 'المباعدة الطبيعية القائمة على إرضاع الطفل مكثفاً لرفع هرمون الحليب (البرولاكتين) وتثبيط التبويض.'}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3.5">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 block uppercase">
                      {language === 'en' ? 'The 4 Strict Conditions Requirement' : 'الشروط الأربعة اللازمة لنجاحها:'}
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>
                        {language === 'en' ? 'Total absence of menstruation return' : 'عدم عودة الدورة الشهرية للأم بشكل كلي.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Infant age absolutely under 6 months' : 'ألا يتجاوز عمر الطفل الرضيع ستة أشهر.'}
                      </li>
                      <li>
                        {language === 'en' ? 'Exclusive, frequent nursing day & night' : 'رضاعة ليل نهار مكثفة (١٠-١٢ مرة أولاً ثم ٨-١٠ مرات).'}
                      </li>
                      <li>
                        {language === 'en' ? 'Strictly zero feed supplements or water' : 'عدم إدخال أي طعام مكمل أو سوائل أخرى تماماً.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* General Advice */}
            <div className="bg-amber-50/50 dark:bg-amber-950/40 rounded-2xl p-4 border border-amber-100 dark:border-amber-900/60 text-amber-900 dark:text-amber-300 text-xs flex gap-2.5 items-start mt-4">
              <Sparkles className="w-4 h-4 text-amber-500 flex-none mt-0.5" />
              <div>
                <p className="font-bold mb-1">
                  {language === 'en' ? 'Medical Consultation & BLUE CARD:' : 'صرف بطاقة المراجعة والبطاقة الزرقاء:'}
                </p>
                <p className="leading-relaxed">
                  {language === 'en'
                    ? 'Omani clinics issue a tracking "Blue Card" for spacing follow-ups. Speak to local primary care clinicians to find the choice fit for your exact wellness state.'
                    : 'توجهكِ لأقرب مؤسسة رعاية أولية يضمن لكِ عمل الفحوصات الطبية اللازمة، تسليمكِ «البطاقة الزرقاء» لصحة ومتابعة المباعدة، وتحديد الوسيلة الملائمة لطبيعتك الهرمونية وبنيتكِ الجسدية.'}
                </p>
              </div>
            </div>

          </div>
        )}

      </div>

      <div className="max-w-3xl mx-auto w-full">
        
        {/* OVULATION CALCULATOR */}
        <div className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100">
              {language === 'en' ? 'Clinical Ovulation & Fertile Period Calculator' : 'حاسبة أيام التبويض والخصوبة الدورية'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
              <label className="text-xs text-slate-600 dark:text-slate-300 font-bold block">
                {language === 'en' ? 'Start Date of Your Last Menstrual Period:' : 'تاريخ بدء أول أيام آخر دورة شهرية:'}
              </label>
              <input 
                type="date"
                value={lastPeriod}
                onChange={(e) => setLastPeriod(e.target.value)}
                className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 p-3 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-700 text-inherit"
              />
            </div>

            <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
              <label className="text-xs text-slate-600 dark:text-slate-300 font-bold block">
                {language === 'en' ? 'Average Length of Your Cycle (Days):' : 'متوسط طول دورتكِ الشهرية بالأيام:'}
              </label>
              <select
                value={cycleLength}
                onChange={(e) => setCycleLength(Number(e.target.value))}
                className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 p-3 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-700 text-inherit"
              >
                {[21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35].map(day => (
                  <option key={day} value={day}>
                    {day} {language === 'en' ? `Days (${day === 28 ? 'Standard 28' : ''})` : `يوماً (المعتاد ${day === 28 ? '٢٨ يوم' : ''})`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Display cards */}
          {ovulationResult && (
            <div className="space-y-5 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                {/* Ovulation Date */}
                <div className={`bg-amber-50/75 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 rounded-2xl p-4 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold block uppercase">
                    {language === 'en' ? 'Targeted Ovulation Day' : 'يوم التبويض المتوقع'}
                  </span>
                  <span className="font-display font-black text-lg text-amber-800 dark:text-amber-300">{ovulationResult.ovulationDate}</span>
                  <p className="text-[10px] text-amber-700 dark:text-amber-300 mt-1">
                    {language === 'en' ? 'Most likely date for ovaries egg release window.' : 'اليوم الأكثر قابلية لإطلاق البويضة في المبيض.'}
                  </p>
                </div>

                {/* Fertile window */}
                <div className={`bg-emerald-50/75 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 rounded-2xl p-4 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-300 font-bold block uppercase">
                    {language === 'en' ? 'Max Fertile Window (5 Days)' : 'نافذة الخصوبة القصوى (٥ أيام)'}
                  </span>
                  <span className="font-display font-bold text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 block mt-1">
                    {language === 'en' ? 'To' : 'من'} {ovulationResult.fertileStart} {language === 'en' ? 'to' : 'إلى'} {ovulationResult.fertileEnd}
                  </span>
                  <p className="text-[10px] text-emerald-500/85 mt-1">
                    {language === 'en' ? 'Optimal days for achieving successful pregnancy results.' : 'الأيام المثلى لحصول الحمل بفرص بالغة الطبية.'}
                  </p>
                </div>

                {/* Next Period */}
                <div className={`bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold block">
                    {language === 'en' ? 'Next Projected Menstruation' : 'تاريخ الدورة الشهرية القادمة المتوقع'}
                  </span>
                  <span className="font-display font-bold text-base text-slate-700 dark:text-slate-200">{ovulationResult.nextPeriodDate}</span>
                  <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-1">
                    {language === 'en' ? 'Expected restart of your next cycle.' : 'تاريخ فوات الدورة وبداية دورة الهرمونات الجديدة.'}
                  </p>
                </div>

                {/* Preg test */}
                <div className={`bg-rose-50/30 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-2xl p-4 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <span className="text-[10px] text-rose-600 font-bold block">
                    {language === 'en' ? 'Safe Home Pregnancy Test Day' : 'موعد الفحص المنزلي للحمل'}
                  </span>
                  <span className="font-display font-bold text-base text-rose-700 dark:text-rose-200">{ovulationResult.pregnancyTestDate}</span>
                  <p className="text-[10px] text-rose-500 mt-1">
                    {language === 'en' ? 'Safe timeframe to avoid confusing check signals.' : 'اليوم المأمون لإعطاء نتائج دقيقة لشرائط الحمل المنزلي.'}
                  </p>
                </div>

              </div>

              {/* Informative advice */}
              <div className="p-3.5 bg-yellow-50/60 border border-yellow-100 rounded-2xl text-xs text-yellow-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-500 flex-none mt-0.5" />
                <p className="leading-relaxed text-start">
                  <strong>{language === 'en' ? 'Clinical Advisory Note: ' : 'مذكرة وقائية طبية: '}</strong>
                  {language === 'en' 
                    ? 'This mathematical tool assumes high cycle regularity. Never substitute professional consultations, saliva scans, or digital luteinizing hormone (LH) tests with mathematical averages.'
                    : 'تعتمد هذه الحاسبة الرياضية على دورات شهرية منتظمة ومستقرة، ولا تعوض بالمطلق استشارة الطبيبة النسائية أو استخدام شرائح فحص اللعاب والبول الرقمية لتأكيد مستويات ارتفاع هرمون (LH).'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
