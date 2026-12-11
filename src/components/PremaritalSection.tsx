/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  MapPin, 
  Activity, 
  ChevronDown, 
  ChevronUp, 
  Search,
  CheckCircle2,
  Calendar,
  Phone,
  Sparkles,
  BookOpen,
  Users,
  AlertCircle,
  Award,
  Info,
  Layers,
  Heart
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PremaritalSection() {
  const { language } = useLanguage();
  const [activeTestDict, setActiveTestDict] = useState<string | null>(null);
  
  // Educational Academy Tabs State
  const [activeEduTab, setActiveEduTab] = useState<'concept' | 'diseases' | 'compatibility' | 'journey'>('concept');

  // Compatibility Simulator State
  const [partner1State, setPartner1State] = useState<'healthy' | 'carrier' | 'affected'>('healthy');
  const [partner2State, setPartner2State] = useState<'healthy' | 'carrier' | 'affected'>('healthy');

  const getCompatibilityResult = () => {
    // Both healthy
    if (partner1State === 'healthy' && partner2State === 'healthy') {
      return {
        status: 'safe',
        labelAr: 'زواج آمن طبيّاً ممتاز ✨',
        labelEn: 'Clinically Safe Marriage ✨',
        probabilityAr: 'الأطفال الناتجون: سليمون 100% وخالون تماماً من صفة المرض الوراثي بفضل الله.',
        probabilityEn: 'Children: 100% Healthy and completely free of hereditary traits.',
        percentHealthy: 100,
        percentCarrier: 0,
        percentAffected: 0,
        adviceAr: 'لا يواجه الأبناء أي خطر للإصابة أو نقل المرض. زواج ممتاز لبناء عائلة صحية ممتازة ومستقرة.',
        adviceEn: 'No risk for children to carry or present the illness. An ideal match for family preservation.'
      };
    }
    // One healthy, one carrier
    if (
      (partner1State === 'healthy' && partner2State === 'carrier') ||
      (partner1State === 'carrier' && partner2State === 'healthy')
    ) {
      return {
        status: 'safe',
        labelAr: 'زواج آمن طبيّاً (موصى به) ✅',
        labelEn: 'Clinically Safe Marriage (Recommended) ✅',
        probabilityAr: 'الأطفال الناتجون: 50% سليمون تماماً و50% حاملون للمرض (دون أي أعراض أو مشاكل صحية على الإطلاق).',
        probabilityEn: 'Children: 50% Healthy and 50% Carriers (unaffected, asymptomatic).',
        percentHealthy: 50,
        percentCarrier: 50,
        percentAffected: 0,
        adviceAr: 'القاعدة الذهبية من الدليل الإرشادي المعتمد: طرف سليم واحد على الأقل يضمن عائلة خالية تماماً من الأطفال المصابين بمرض نشط. زواج آمن ومبارك.',
        adviceEn: 'Golden Rule: At least one healthy partner guarantees a family completely free of affected children.'
      };
    }
    // One healthy, one affected
    if (
      (partner1State === 'healthy' && partner2State === 'affected') ||
      (partner1State === 'affected' && partner2State === 'healthy')
    ) {
      return {
        status: 'safe',
        labelAr: 'زواج آمن طبيّاً (موصى به دقيقاً) 🛡️',
        labelEn: 'Clinically Safe Marriage 🛡️',
        probabilityAr: 'الأطفال الناتجون: 100% حاملون للمرض (لكنهم أصحاء تماماً ظاهرياً ولا تظهر عليهم أي أعراض ومشاكل طيلة حياتهم).',
        probabilityEn: 'Children: 100% Carriers (healthy looking, completely asymptomatic).',
        percentHealthy: 0,
        percentCarrier: 100,
        percentAffected: 0,
        adviceAr: 'الذرية ستكون حاملة للصفة الطبية لكنها سليمة تماماً ظاهرياً وجسدياً. الزواج آمن طالما كان الشريك الآخر سليماً كلياً من المرض والصفات الوراثية المعتلة.',
        adviceEn: 'Offspring will carry the trait but remain fully healthy/asymptomatic. The marriage is fully safe.'
      };
    }
    // Both carriers
    if (partner1State === 'carrier' && partner2State === 'carrier') {
      return {
        status: 'unsafe',
        labelAr: 'زواج غير آمن طبياً (خطورة عالية) ❌',
        labelEn: 'Clinically Unsafe Marriage (High Risk) ❌',
        probabilityAr: 'الاحتمالات لكل حمل: 25% طفل سليم، 50% طفل حامل للمرض، و25% طفل مصاب بالكامل بنشاط المرض الوراثي وعناية مستمرة.',
        probabilityEn: 'Probability per pregnancy: 25% Healthy, 50% Carrier, 25% Clinically Affected.',
        percentHealthy: 25,
        percentCarrier: 50,
        percentAffected: 25,
        adviceAr: 'تنبيه طبي وقائي هام: احتمال ولادة طفل مصاب هي 25% في كل حمل (أي ليس شرطاً الطفل الأول فقط بل في كل حمل!). يُنصح بشدة بإعادة التقييم الطبي الدقيق والحصول على مشورة وراثية متخصصة.',
        adviceEn: 'Warning: 25% chance of children suffering active illnesses in every pregnancy. Requires genetic counseling.'
      };
    }
    // One affected, one carrier
    if (
      (partner1State === 'affected' && partner2State === 'carrier') ||
      (partner1State === 'carrier' && partner2State === 'affected')
    ) {
      return {
        status: 'unsafe',
        labelAr: 'زواج غير آمن طبياً (خطورة فائقة) ⚠️',
        labelEn: 'Clinically Unsafe Marriage (Extreme Risk) ⚠️',
        probabilityAr: 'الاحتمالات لكل حمل: 50% طفل حامل للمرض، و50% طفل مصاب بالكامل بنشاط فقر الدم المنجلي أو الثلاسيميا الشديدة.',
        probabilityEn: 'Probability per pregnancy: 50% Carrier, 50% Clinically Affected.',
        percentHealthy: 0,
        percentCarrier: 50,
        percentAffected: 50,
        adviceAr: 'تحذير مكرر: نسبة ولادة أطفال مرضى تصل إلى 50% في كل حمل، مما يسبب مضاعفات خطيرة وقاسية على الطفل والأسرة جسدياً واقتصادياً جراء عمليات نقل الدم المستمرة والآلام الحادة للأنيميا.',
        adviceEn: 'Extreme warning: 50% risk of child born with active genetic disorder in every pregnancy. Persistent blood transfers.'
      };
    }
    // Both affected
    if (partner1State === 'affected' && partner2State === 'affected') {
      return {
        status: 'unsafe',
        labelAr: 'زواج غير آمن طبياً (إصابة حتمية 100%) 🚨',
        labelEn: 'Clinically Unsafe Marriage (100% Affected) 🚨',
        probabilityAr: 'الأطفال الناتجون: 100% أطفال مصابون بمرض دم وراثي نشط وحاد جداً وعميق.',
        probabilityEn: 'Children: 100% Clinically Affected with active hereditary disorder directly.',
        percentHealthy: 0,
        percentCarrier: 0,
        percentAffected: 100,
        adviceAr: 'تحذير قاطع وجازم: جميع الأبناء سيكونون مرضى مصابين يحتاجون عمليات نقل هيموجلوبين مستمرة، وآلام مزمنة ومعاناة نفسية وضغطاً عاطفياً ومادياً مستمراً على الأسرة. ينصح بشدة بالعدول وأخذ توجيه طبي كامل وفوري.',
        adviceEn: 'Severe medical warning: All children will suffer active disease, necessitating lifetime blood transfers.'
      };
    }
    return null;
  };

  const medicalTests = [
    {
      id: 'test-1',
      nameAr: 'اختبار خضاب الدم وفحص أمراض الهيموجلوبين',
      nameEn: 'Hemoglobinopathy & Blood Count Test',
      purposeAr: 'يستهدف الكشف الفارق للهيموجلوبين السائد والوقاية من (الثلاسيميا) الكبرى و(الأنيميا المنجلية) الشديدة بالتوريث.',
      purposeEn: 'Screens for thalassemia profiles and severe sickle cell anemia trait transmission.',
      detailAr: 'يفيد هذا الفحص في الكشف عما إذا كان أحد الشريكين أو كلاهما يحمل الصفة الوراثية للأمراض الدموية. إذا كان طرف واحد حاملاً للمرض فلا خطر على الإطلاق للذرية، أما إذا كان كلاهما حاملاً للمرض، فهناك فرصة بنسبة ٢٥٪ لإصابة الأطفال بالمرض، ومن هنا تأتي ضرورة الفحص لتجنب ولادة أطفال مرضى يعانون طيلة حياتهم.',
      detailEn: 'This screening checks if one or both partners carry abnormal genetic blood traits. If only one party is a carrier, offspring are completely safe. If both are carriers, there is a 25% risk that future children will inherit the active disease. Early screening ensures informed decisions to prevent child suffering.'
    },
    {
      id: 'test-2',
      nameAr: 'فحص التهاب الكبد الوبائي (ب) وج (Hepatitis B & C)',
      nameEn: 'Viral Hepatitis B & C Screening',
      purposeAr: 'الكشف عن الفيروسات النشطة والواقية لمنع انتقال العدوى الفيروسية الحادة بين الشريكين وحماية صحة الجنين بالتالي.',
      purposeEn: 'Identifies active liver viral loads to prevent transmission between partners and protect the fetus.',
      detailAr: 'يمكن علاج هذه الفيروسات أو السيطرة عليها كيمائياً قبل حدوث النكاح، وتلقيح الطرف السليم المانع ضد التهاب الكبد ب كإجراء تطعيمي وقائي فوري لتجنب تسلل الفيروس عبر المشيمة للمولود أثناء الولادة.',
      detailEn: 'These viruses can be controlled or treated medically before marriage. Inoculating the healthy partner against Hepatitis B serves as a powerful protective step, avoiding transmission of the virus to the fetus during delivery.'
    },
    {
      id: 'test-3',
      nameAr: 'فحص فيروس نقص المناعة المكتسب (HIV - الإيدز)',
      nameEn: 'Human Immunodeficiency Virus (HIV) Test',
      purposeAr: 'التحري الطبي الشامل والوقاية التامة لسلامة العلاقة الزوجية.',
      purposeEn: 'Comprehensive clinical evaluation ensuring total safety and mutual protection for the couple.',
      detailAr: 'مرض الإيدز من الفيروسات الخطيرة التي تنتقل عبر الدم والعلاقة الحميمة. في حال ثبوت إيجابية التحليل، يتم إحالة الطرفين للاستشارة والمتابعة الطبية الوقائية والبروتوكولات الآمنة للحيلولة دون تفشي الفيروس.',
      detailEn: 'HIV is a critical virus transmitted via hematological or intimate contact. If a test proves positive, partners are referred directly to specialized clinics for protective protocols and counseling to manage safety.'
    }
  ];

  const isRtl = language !== 'en';

  return (
    <div className="space-y-10 py-6" id="premarital-section-container" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Intro Header */}
      <section className={`${isRtl ? 'text-end' : 'text-start'} space-y-2`}>
        <h2 id="premarital-section-main-heading" className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="p-2 bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 rounded-xl">
            <FileText className="w-6 h-6" />
          </span>
          {language === 'en' ? 'Premarital Screening: Protection for Generations' : 'الفحص الطبي قبل الزواج وقاية للأجيال'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          {language === 'en' 
            ? 'A protective health initiative limiting the transmission of genetic blood disorders (Thalassemia & Sickle Cell) alongside acute infectious diseases (Hepatitis B, C, HIV) for a strong, healthy family legacy.' 
            : 'خطوة وقائية تهدف إلى الحد من انتشار بعض أمراض الدم الوراثية (الثلاسيميا والمنجلية) وبعض الأمراض المعدية الحادة (التهاب الكبد ب/ج، نقص المناعة) لبناء أسرة سليمة ومستقبل يملأه الأمان للأطفال.'}
        </p>
      </section>

      <div className="space-y-8">

        {/* PREMARITAL HEALTH AWARENESS ACADEMY (NATIONAL CLINICAL GUIDE) */}
        <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">

          {/* Academy tabs switches */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-slate-50 dark:bg-[#0f1717] p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 select-none">
            <button
              onClick={() => setActiveEduTab('concept')}
              className={`py-2.5 px-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeEduTab === 'concept' 
                  ? 'bg-teal-700 text-white shadow-md font-extrabold' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Importance' : 'الأهمية والمفهوم'}</span>
            </button>
            <button
              onClick={() => setActiveEduTab('diseases')}
              className={`py-2.5 px-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeEduTab === 'diseases' 
                  ? 'bg-teal-700 text-white shadow-md font-extrabold' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Diseases' : 'الأمراض وآثار الإهمال'}</span>
            </button>
            <button
              onClick={() => setActiveEduTab('compatibility')}
              className={`py-2.5 px-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeEduTab === 'compatibility' 
                  ? 'bg-teal-700 text-white shadow-md font-extrabold' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Compatibility Simulator' : 'محاكي التوافق الجيني'}</span>
            </button>
            <button
              onClick={() => setActiveEduTab('journey')}
              className={`py-2.5 px-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeEduTab === 'journey' 
                  ? 'bg-teal-700 text-white shadow-md font-extrabold' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'The 6 Steps' : 'رحلة الخطوات الست'}</span>
            </button>
          </div>

          {/* Active Tab render view container */}
          <div className="mt-4 transition-all duration-300">
            {/* TAB 1: Concept & Importance */}
            {activeEduTab === 'concept' && (
              <div className="space-y-4 transition-opacity text-slate-700 dark:text-slate-200">
                <div className={`p-4 rounded-2xl bg-linear-to-bl from-teal-50/40 dark:from-teal-950/40 dark:to-[#162222] via-white to-transparent border border-teal-100/55 dark:border-teal-900 ${isRtl ? 'text-end' : 'text-start'} space-y-2`}>
                  <h4 className="font-display font-extrabold text-xs sm:text-sm text-teal-900 dark:text-teal-300">
                    {language === 'en' ? 'What is the Premarital Medical Examination?' : 'ما هو الفحص الطبي قبل الزواج؟'}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {language === 'en' 
                      ? 'It is a state-guided initiative requiring a simple blood draw and lab screening for couples before marriage. It aims to identify if either partner carries genetic blood disorders or high-risk infections, ensuring they receive the necessary premarital clinical blueprint and guidelines to protect future generations.'
                      : 'هو ممارسة طبية وقائية تهدف لإجراء تحاليل مخبرية دقيقة لدم المقبلين على الزواج، للتحقق من سلامتهما أو كشف حالات حمل/إصابة ببعض أمراض الدم الوراثية أو الأمراض المعدية الحادة، وتوفير الاستشارة اللازمة للتخطيط لأسرة مستقرة وصحية.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Oman official statistics */}
                  <div className="bg-slate-50/50 dark:bg-[#0f1717] p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="text-xs text-teal-700 dark:text-teal-300 font-bold block">{language === 'en' ? 'Genomic Statistics in Oman' : 'حقائق وإحصائيات انتشار أمراض الدم بالسلطنة'}</span>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <li className="flex items-start gap-1.5">
                        <span className="text-teal-600 dark:text-teal-300 font-bold flex-none">•</span>
                        <span>
                          {language === 'en' 
                            ? 'Sickle Cell Anemia trait (Carrier profile) is high, reaching about 6% of the population.' 
                            : 'تنتشر صفة حامل لمرض فقر الدم المنجلي (الأنيميا المنجلية) بالسلطنة بشكل كبير؛ حيث تصل نسبة حاملي الصفة لحوالي 6%.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-teal-600 dark:text-teal-300 font-bold flex-none">•</span>
                        <span>
                          {language === 'en' 
                            ? 'Beta Thalassemia trait reaches about 2% among children under 5 years old.' 
                            : 'تصل نسبة حاملي صفة الثلاسيميا الوراثية لحوالي 2% من مجموع سكان السلطنة في الفئة العمرية أقل من خمس سنوات.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-teal-600 dark:text-teal-300 font-bold flex-none">•</span>
                        <span>
                          {language === 'en' 
                            ? 'These percentages cannot be reduced without screening and taking qualified advice before marriage.' 
                            : 'لا يمكن خفض هذه النسب الكبيرة وحماية أجيال الغد إلا بالالتزام التام بالفحص قبل الزواج وأخذ المشورة المناسبة.'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Consanguinity and genetics */}
                  <div className="bg-slate-50/50 dark:bg-[#0f1717] p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="text-xs text-teal-700 dark:text-teal-300 font-bold block">{language === 'en' ? 'Consanguinity (Relatives Marriage)' : 'صلة القرابة وبناء الخلية الجينية'}</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {language === 'en'
                        ? 'Consanguinity increases the statistical likelihood of genetic traits matching and transmitting active hereditary diseases. However, it is NOT an exclusive requirement—meaning diseases are very common among non-relatives too. Therefore, health guidelines strongly advise ALL couples to perform screens regardless of biological relationship.'
                        : 'وجود صلة القرابة بين الخطيبين يزيد من فرصة التقاء المورثات المتماثلة لظهور الأمراض الوراثية، ولكنه ليس شرطاً أساسياً لظهورها. فالأخطار قائمة لغير الأقارب أيضاً؛ لذا ينصح بإجراء الفحص لجميع المقبلين دون استثناء لحفظ نسل العائلات.'}
                    </p>
                  </div>
                </div>

                <div className="bg-teal-50/30 dark:bg-teal-950/50 p-4 rounded-xl border border-teal-200 dark:border-teal-900 flex items-center gap-2">
                  <Info className="w-5 h-5 text-teal-600 dark:text-teal-300 flex-none" />
                  <span className="text-[11px] text-teal-800 dark:text-teal-300 font-medium leading-relaxed">
                    {language === 'en'
                      ? 'Did you know? The "carrier" status of a genetic trait is strictly silent and asymptomatic. Carriers are outwardly 100% healthy unless screened.'
                      : 'معلومة مهمة: الشخص الحامل للمرض هو شخص سليم كلياً وظاهرياً بصفة طبيعية ولا يشكو من أي أعراض، ولا يمكن معرفة حمله للمرض إلا بالتحليل المخبري.'}
                  </span>
                </div>
              </div>
            )}

            {/* TAB 2: Covered Diseases & Risks of Neglect */}
            {activeEduTab === 'diseases' && (
              <div className="space-y-4 transition-opacity text-slate-700 dark:text-slate-200">
                {/* Intro message */}
                <div className={`p-3.5 rounded-xl bg-rose-50/40 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 ${isRtl ? 'text-end' : 'text-start'} space-y-1`}>
                  <span className="text-xs text-rose-600 font-bold block">{language === 'en' ? 'Clinical Targets & Severe Risks' : 'الأهداف الإكلينيكية وخطورة إهمال الفحص قبل الزواج'}</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'en' 
                      ? 'Skipping this test may lead to the birth of affected children who live in pain, persistent medical struggles, and constant dependency on hospital facilities.' 
                      : 'يؤدي إهمال الفحص وإقامة زواج غير متوافق جينياً لتعريض حياة الأبناء لأمراض تسبب معاناة شديدة وعمليات نقل دم، وحرمان الأسرة من التدابير الوقائية.'}
                  </p>
                </div>

                {/* Switchable dictionary list inside diseases */}
                <div className="space-y-2">
                  <span className="text-xs text-slate-700 dark:text-slate-200 font-bold block">{language === 'en' ? 'Screened Pathologies Details:' : 'الأمراض الستة التي يتضمنها الفحص:'}</span>
                  {medicalTests.map((t) => {
                    const isOpen = activeTestDict === t.id;
                    return (
                      <div 
                        key={t.id}
                        className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 bg-white dark:bg-[#162222]"
                      >
                        <button
                          onClick={() => setActiveTestDict(isOpen ? null : t.id)}
                          className={`w-full flex items-center justify-between p-3 hover:bg-slate-50 transition-all cursor-pointer ${isRtl ? 'text-end' : 'text-start'} ${
                            isOpen ? 'bg-teal-50/20 dark:bg-teal-950/50' : 'bg-white dark:bg-[#162222]'
                          }`}
                        >
                          <div className={`space-y-0.5 ${isRtl ? 'text-end' : 'text-start'} flex-1`}>
                            <span className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 block">
                              {language === 'en' ? t.nameEn : t.nameAr}
                            </span>
                          </div>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 dark:text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-400" />}
                        </button>

                        {isOpen && (
                          <div className={`p-3 bg-slate-50/60 dark:bg-[#0f1717] border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-1 leading-relaxed ${isRtl ? 'text-end' : 'text-start'}`}>
                            <p className="font-bold text-slate-700 dark:text-slate-200">{language === 'en' ? 'Clinical Purpose:' : 'الغرض من الفحص الكشفي:'}</p>
                            <p>{language === 'en' ? t.purposeEn : t.purposeAr}</p>
                            <p className="font-bold text-slate-700 dark:text-slate-200 mt-2">{language === 'en' ? 'Detailed Medical Context:' : 'تفاصيل سياقية طبية:'}</p>
                            <p>{language === 'en' ? t.detailEn : t.detailAr}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Risk of neglect summary list */}
                <div className="bg-slate-50 dark:bg-[#0f1717] p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <span className="text-xs text-rose-600 font-bold block">
                    {language === 'en' ? 'Severe Consequences on Your Child & Family:' : 'الآثار المترتبة على إصابة طفلي بأحد هذه الأمراض:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 font-bold flex items-center justify-center flex-none mt-0.5 text-[9px]">1</span>
                      <span>{language === 'en' ? 'Severe chronic bodily pain.' : 'آلام جسدية شديدة ومزمنة ترهق جسد الطفل.'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 font-bold flex items-center justify-center flex-none mt-0.5 text-[9px]">2</span>
                      <span>{language === 'en' ? 'Persistent lifetime blood transfusions.' : 'الحاجة لعمليات نقل الدم بشكل مستمر مدى الحياة.'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 font-bold flex items-center justify-center flex-none mt-0.5 text-[9px]">3</span>
                      <span>{language === 'en' ? 'Complications leading to early mortality.' : 'مضاعفات بالغة قد تؤدي إلى الوفاة المبكرة للأبناء.'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 font-bold flex items-center justify-center flex-none mt-0.5 text-[9px]">4</span>
                      <span>{language === 'en' ? 'Psychological distress & desire for isolation.' : 'معاناة نفسية مستمرة وشعور بالذنب ورغبة بالانطواء.'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Compatibility Simulator */}
            {activeEduTab === 'compatibility' && (
              <div className="space-y-4 transition-opacity text-slate-700 dark:text-slate-200">
                <div className={`p-4 rounded-xl bg-teal-50/20 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900 ${isRtl ? 'text-end' : 'text-start'} space-y-1`}>
                  <span className="text-xs text-teal-700 dark:text-teal-300 font-bold block">{language === 'en' ? 'Understanding Genetic Pairing (Genomic Simulator)' : 'فهم وراثة الصفة ومحاكاة التوافق الجيني'}</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'en' 
                      ? 'Choose the carrier status for each spouse to check if the marriage is safe and see the mathematical probability of genetic traits inheritance.' 
                      : 'قومي بتعديل الحالة الصحية للطرفين (الخاطب والمخطوبة) لرؤية نتائج التوافق جينياً والنسب التقريبية للأبناء في كل حمل.'}
                  </p>
                </div>

                {/* INPUT CONTROL DIVISION */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-[#0f1717] p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                  {/* Partner 1 - Husband */}
                  <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <label className="text-xs text-slate-700 dark:text-slate-200 font-bold block flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                      {language === 'en' ? 'Husband (Fiance):' : 'حالة الشريك الأول (الخاطب):'}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold">
                      {(['healthy', 'carrier', 'affected'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setPartner1State(mode)}
                          className={`py-2 px-1 rounded-lg border cursor-pointer select-none transition-all ${
                            partner1State === mode
                              ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                              : 'bg-white dark:bg-[#162222] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {mode === 'healthy' 
                            ? (language === 'en' ? 'Healthy' : 'سليم')
                            : mode === 'carrier'
                              ? (language === 'en' ? 'Carrier' : 'حامل للمرض')
                              : (language === 'en' ? 'Affected' : 'مصاب')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Partner 2 - Wife */}
                  <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <label className="text-xs text-slate-700 dark:text-slate-200 font-bold block flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300" />
                      {language === 'en' ? 'Wife (Fiancee):' : 'حالة الشريك الثاني (المخطوبة):'}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold">
                      {(['healthy', 'carrier', 'affected'] as const).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setPartner2State(mode)}
                          className={`py-2 px-1 rounded-lg border cursor-pointer select-none transition-all ${
                            partner2State === mode
                              ? 'bg-amber-700 text-white border-amber-700 shadow-sm'
                              : 'bg-white dark:bg-[#162222] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {mode === 'healthy' 
                            ? (language === 'en' ? 'Healthy' : 'سليمة')
                            : mode === 'carrier'
                              ? (language === 'en' ? 'Carrier' : 'حاملة للمرض')
                              : (language === 'en' ? 'Affected' : 'مصابة')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* DYNAMIC RESULT RASE - OUTPUT DISPLAY CARD */}
                {getCompatibilityResult() && (
                  <div className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                    getCompatibilityResult()?.status === 'safe'
                      ? 'bg-emerald-50/45 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-slate-800 dark:text-slate-100'
                      : 'bg-rose-50/45 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-slate-800 dark:text-slate-100'
                  } ${isRtl ? 'text-end' : 'text-start'} space-y-4`}>
                    
                    {/* Verdict label */}
                    <div className="flex items-center gap-2">
                      <span className={`p-1.5 rounded-lg flex-none ${
                        getCompatibilityResult()?.status === 'safe' ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200'
                      }`}>
                        <Activity className="w-4 h-4" />
                      </span>
                      <strong className="text-xs sm:text-sm font-extrabold">
                        {language === 'en' ? getCompatibilityResult()?.labelEn : getCompatibilityResult()?.labelAr}
                      </strong>
                    </div>

                    {/* Result and Probability */}
                    <p className="text-xs leading-relaxed font-semibold">
                      {language === 'en' ? getCompatibilityResult()?.probabilityEn : getCompatibilityResult()?.probabilityAr}
                    </p>

                    {/* Children Genotype Probability Bar */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold block uppercase tracking-wide">
                        {language === 'en' ? 'STATISTICAL PROBABILITY PER PREGNANCY:' : 'مستوى نسب احتمالات الأجنة لكل حمل بالوراثة:'}
                      </span>
                      
                      <div className="flex h-5 w-full rounded-lg overflow-hidden border border-white font-mono text-[10px] text-white font-bold text-center">
                        {getCompatibilityResult()!.percentHealthy > 0 && (
                          <div 
                            style={{ width: `${getCompatibilityResult()!.percentHealthy}%` }} 
                            className="bg-emerald-500 dark:bg-emerald-950/40 flex items-center justify-center transition-all duration-300"
                            title="Healthy / سليم"
                          >
                            {getCompatibilityResult()!.percentHealthy}% {language === 'en' ? 'Healthy' : 'سليم'}
                          </div>
                        )}
                        {getCompatibilityResult()!.percentCarrier > 0 && (
                          <div 
                            style={{ width: `${getCompatibilityResult()!.percentCarrier}%` }} 
                            className="bg-amber-400 flex items-center justify-center transition-all duration-300"
                            title="Carrier / حامل"
                          >
                            {getCompatibilityResult()!.percentCarrier}% {language === 'en' ? 'Carrier' : 'حامل'}
                          </div>
                        )}
                        {getCompatibilityResult()!.percentAffected > 0 && (
                          <div 
                            style={{ width: `${getCompatibilityResult()!.percentAffected}%` }} 
                            className="bg-rose-500 dark:bg-rose-950/40 flex items-center justify-center transition-all duration-300 animate-pulse"
                            title="Affected / مصاب"
                          >
                            {getCompatibilityResult()!.percentAffected}% {language === 'en' ? 'Affected' : 'مصاب'}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Guidance detail advice */}
                    <div className={`p-3 rounded-xl border text-[11px] leading-relaxed ${
                      getCompatibilityResult()?.status === 'safe'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-100/40 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-200'
                    }`}>
                      {language === 'en' ? getCompatibilityResult()?.adviceEn : getCompatibilityResult()?.adviceAr}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: Journey steps */}
            {activeEduTab === 'journey' && (
              <div className="space-y-4 transition-opacity text-slate-700 dark:text-slate-200">
                <div className={`p-4 rounded-xl bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 ${isRtl ? 'text-end' : 'text-start'} space-y-1`}>
                  <span className="text-xs text-teal-700 dark:text-teal-300 font-bold block">{language === 'en' ? 'Official National Screening Steps' : 'الوثيقة الإرشادية لخطوات الفحص في سلطنة عمان'}</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'en' 
                      ? 'The verified clinical pipeline recommended for genetic screening.' 
                      : 'دليل الخطوات الست المتكامل الموصى به لإجراء الفحص الطبي واستخراج شهادة فحص الزواج العمانية:'}
                  </p>
                </div>

                {/* Steps tracker UI */}
                <div className="space-y-2 max-h-80 overflow-y-auto pe-1">
                  {[
                    {
                      step: 1,
                      enT: 'Visit Health Center',
                      arT: 'زيارة المركز الصحي المعتمد',
                      enD: 'Visit the designated certified health complex or clinic in your local wilayat.',
                      arD: 'زيارة المركز الصحي الأقرب المعتمد لتقديم خدمة فحوصات الزواج في ولايتك.'
                    },
                    {
                      step: 2,
                      enT: 'Open Clinic Registration File',
                      arT: 'فتح زيارة في عيادة فحص الزواج',
                      enD: 'Access the registration counter to log your premarital screening visit request.',
                      arD: 'التوجه إلى كاونتر الاستقبال لتسجيل وفتح ملف زيارة مخصص للفحص الطبي قبل الزواج.'
                    },
                    {
                      step: 3,
                      enT: 'Doctor Consultation & Blood Draw',
                      arT: 'معاينة الطبيب وأخذ عينة من الدم',
                      enD: 'An authorized clinician reviews records, conducts initial assessments, and draws blood samples for genetic and viral analysis.',
                      arD: 'عقد جلسة معاينة مع الطبيب وسحب عينات الدم المخبرية لدراسة الهيموجلوبين واستبعاد الفيروسات.'
                    },
                    {
                      step: 4,
                      enT: 'Return for Results',
                      arT: 'مراجعة المجمع الصحي للنتيجة',
                      enD: 'Attend the scheduled clinical review to retrieve your formal laboratory outcomes.',
                      arD: 'الرجوع ومراجعة المركز الصحي في الموعد المحدد للحصول على النتائج المخبرية المعتمدة.'
                    },
                    {
                      step: 5,
                      enT: 'Counseling & Referral (If needed)',
                      arT: 'التحويل إلى المختصين لتلقي المشورة',
                      enD: 'If test results raise incompatibility concerns, partners are referred directly to genetic counselors to guide decision-making.',
                      arD: 'في الحالات غير الآمنة جينياً، يتم التحويل فوراً لعيادات الاستشارة الوراثية لتوجيه الشريكين بوعي مع طبيب مختص.'
                    },
                    {
                      step: 6,
                      enT: 'Generate & Receive Screening Certificate',
                      arT: 'الحصول على شهادة الفحص ورمز تطبيق شفاء',
                      enD: 'Download your certified health passport from the Health Center or instantly via the "Shifa" application.',
                      arD: 'الحصول على وثيقة وشهادة الفحص الطبي الرسمية من المركز أو مباشرة عبر تطبيق "شفاء" للهواتف.'
                    }
                  ].map((s) => (
                    <div 
                      key={s.step} 
                      className={`flex items-start gap-3 p-3 bg-white dark:bg-[#162222] border border-slate-200 dark:border-slate-800 rounded-xl hover:border-teal-200 transition-all ${isRtl ? 'text-end' : 'text-start'}`}
                    >
                      <div className="w-6 h-6 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-bold border border-teal-200 dark:border-teal-900 flex items-center justify-center flex-none text-xs">
                        {s.step}
                      </div>

                      <div className="space-y-0.5">
                        <h5 className="font-bold text-xs text-slate-800 dark:text-slate-100">
                          {language === 'en' ? s.enT : s.arT}
                        </h5>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-normal">
                          {language === 'en' ? s.enD : s.arD}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
