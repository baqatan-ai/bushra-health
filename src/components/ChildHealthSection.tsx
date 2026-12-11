/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Baby, 
  CheckCircle2, 
  Calendar, 
  Scale, 
  TrendingUp, 
  Trash2, 
  AlertTriangle, 
  BellRing,
  Ear,
  Info,
  HelpCircle,
  Shield,
  ShieldCheck,
  Activity,
  Sparkles,
  Heart,
  Stethoscope,
  Users,
  FileText,
  GraduationCap,
  Apple,
  Dna,
  HeartHandshake,
  Brain,
  Briefcase,
  Search,
  Check,
  Eye,
  Maximize2,
  X
} from 'lucide-react';
import { VACCINATION_SCHEDULE, DEVELOPMENTAL_MILESTONES } from '../data/staticData';
import { VaccineItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import AutismScreeningSection from './AutismScreeningSection';

export default function ChildHealthSection() {
  const { language } = useLanguage();
  const [vaccines, setVaccines] = useState<Array<VaccineItem & { isTaken: boolean }>>([]);
  const [alertSubscribed, setAlertSubscribed] = useState(false);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertPhone, setAlertPhone] = useState('');


  // National Newborn Screening Program Dashboard Tab state
  const [screeningActiveTab, setScreeningActiveTab] = useState<'overview' | 'blood' | 'hearing' | 'faq'>('overview');

  // Omani Child Health Record (Pink Card) Portal active tab state
  const [pinkCardActiveTab, setPinkCardActiveTab] = useState<'card_info' | 'vaccines' | 'growth' | 'autism_screening'>('card_info');

  // Checked state for Omani vaccine milestones (10 items)
  const [checkedOmaniVaccines, setCheckedOmaniVaccines] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('child_oman_vaccines_taken_log');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const toggleOmaniVaccine = (id: string) => {
    const updated = { ...checkedOmaniVaccines, [id]: !checkedOmaniVaccines[id] };
    setCheckedOmaniVaccines(updated);
    localStorage.setItem('child_oman_vaccines_taken_log', JSON.stringify(updated));
  };

  // Vaccine Brochure FAQ/Safety state
  const [vaccineActiveInfoTab, setVaccineActiveInfoTab] = useState<'safety' | 'postponement' | 'contraindications' | 'side-effects'>('safety');

  // Lightbox zoom state for Pink Card cover
  const [isCoverZoomed, setIsCoverZoomed] = useState(false);

  // Load vaccine taken states from localstorage (migrated in Phase 3)
  useEffect(() => {
    const savedVac = localStorage.getItem('child_vaccines_log');
    if (savedVac) {
      try {
        setVaccines(JSON.parse(savedVac));
      } catch (e) {
        initVaccines();
      }
    } else {
      initVaccines();
    }
  }, []);

  const initVaccines = () => {
    const list = VACCINATION_SCHEDULE.map(v => ({ ...v, isTaken: false }));
    setVaccines(list);
    localStorage.setItem('child_vaccines_log', JSON.stringify(list));
  };

  const handleToggleVaccine = (id: string) => {
    const updated = vaccines.map(v => 
      v.id === id ? { ...v, isTaken: !v.isTaken } : v
    );
    setVaccines(updated);
    localStorage.setItem('child_vaccines_log', JSON.stringify(updated));
  };

  const handleAlertSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertPhone && !alertEmail) return;
    setAlertSubscribed(true);
    setTimeout(() => {
      setAlertEmail('');
      setAlertPhone('');
    }, 4500);
  };

  // Child common emergency conditions
  const babyEmergencyConditions = [
    {
      title: language === 'en' ? 'Infant Gastroesophageal Reflux (Spit-Up)' : 'ارتجاع المريء لحديثي الولادة',
      desc: language === 'en' 
        ? 'Extremely common physiological condition caused by an immature lower esophageal sphincter, encouraging milk spit-up after breastfeeding.' 
        : 'حالة شائعة للغاية وناتجة عن عدم نضوج صمام المريء السفلي بالكامل، مما يسهل ارتجاع الحليب المكتنز بعد التغذية.',
      tips: language === 'en' 
        ? [
            'Feed your infant in a slightly upright, tilted position, never flat.',
            'Ensure thorough burping at least twice during feeds and upon completion calmly.',
            'Keep your baby upright on your shoulders for 20-30 minutes after feeds.'
          ]
        : [
            'أرضعي طفلك وهو في وضعية مستقومة مائلة قليلاً للجلوس وليس التسطيح كلياً.',
            'احرصي المطلق على تقريع وجشاء الطفل (Burping) مرتين على الأقل خلال الرضعة وبعد الانتهاء كلياً.',
            'أبقِي طفلك في وضع قائم محمول على كتفك لمدة ٢٠-٣٠ دقيقة بعد كل رضعة.'
          ]
    },
    {
      title: language === 'en' ? 'Infantile Colic & Trapped Gas' : 'الغازات والمغص والانتفاخات لديهم',
      desc: language === 'en'
        ? 'Typical during early months, characterized by intense high-pitched crying for several hours daily (mostly during late afternoon or evening cycles).'
        : 'يبدأ غالباً في الشهور الأولى، وعلامته البكاء الصراخي الممتد لعدة ساعات يومياً بمعدلات مسائية متكررة دون عارض ظاهر.',
      tips: language === 'en'
        ? [
            'Perform calm "bicycle leg" movements to gently guide trapped wind out.',
            'Provide warm abdominal massages in clockwise circles using pure almond oil.',
            'Never give the infant traditional folk remedies (such as Batil, nutmeg, etc.) or unauthorized medicines (like gripe water and herbal teas). Avoid applying perfumes, kohl, or mahlab due to toxic lead contamination.'
          ]
        : [
            'مارسي للطفل تمرين الدراجة بساقيه بلين للضغط بلطف طرد المغص والغازات خارج جسمه.',
            'اعملي تدليكاً دافئاً لهادم البطن باتجاه عقارب الساعة بزيت اللوز أو زيت الأطفال النقي.',
            'يجب عدم إعطاء الطفل أية أدوية شعبية (كالباطل والجوزة وغيرها) أو أدوية طبية (كماء الغريب وشاي الأطفال). وعدم وضع العطر أو الكحل أو المحلب، أو غيره من الوصفات الشعبية للطفل لاحتوائها على مادة الرصاص.'
          ]
    },
    {
      title: language === 'en' ? 'Teething Milestones & Sore Gum Relief' : 'جدول بزوغ الأسنان والتخفيف المنزلي',
      desc: language === 'en'
        ? 'Occurs between months 6 to 8. Triggers drooling, low-grade temperature fluctuations, chewing on solid corners, and natural irritability.'
        : 'يبدأ غالباً ما بين الشهر السادس إلى الثامن، ويفجر أعراضاً مثل زيادة إفراز اللعاب، فرط السخونة الطفيفة، العض المستمر والغضب الطبيعي البالغ.',
      tips: language === 'en'
        ? [
            'Provide a chilled rubber teether (cooled in the fridge, never frozen).',
            'Soothe irritated gums with a clean finger wrapped in a cold, moist cloth.',
            'Utilize pediatric Paracetamol calculated by weight to help them rest overnight.'
          ]
        : [
            'قدمي للطفل عضاضة مطاطية طبيبة باردة (مكثفة بالثلاجة وليس المجمد) لشحذ اللثة الملتهبة.',
            'امسحي لثة وليدك برفق مستعينين بإصبع نظيف ملفوف بشاش مبلل بارد وناعم.',
            'مسموح استخدام مسكن باراسيتامول بجرعته المحسوبة لتسكين وجع عظام اللثة ليلاً.'
          ]
    }
  ];

  // Vaccine translation mapping helper
  const getVaccineText = (id: string, defaultName: string, defaultStage: string, defaultDiseases: string, defaultNotes: string) => {
    if (language !== 'en') {
      return { name: defaultName, ageStage: defaultStage, diseases: defaultDiseases, notes: defaultNotes };
    }
    const dict: Record<string, { name: string, ageStage: string, diseases: string, notes: string }> = {
      'vac-birth': {
        name: 'Birth Immunizations (BCG & HepB)',
        ageStage: 'At Birth Only',
        diseases: 'Tuberculosis (TB) and Hepatitis B networks',
        notes: 'Single intradermal BCG vaccine paired with Hepatitis B muscular immunization.'
      },
      'vac-month-2': {
        name: '2-Month Vaccines (Hexavalent & Oral)',
        ageStage: '2 Months',
        diseases: 'Diphtheria, Tetanus, Pertussis, Polio, Hib, HepB, Pneumococcal & Rotavirus',
        notes: 'Includes intramuscular shots and oral drops preventing infant rotavirus diarrhea.'
      },
      'vac-month-4': {
        name: '4-Month Vaccines (Pentavalent Boosters)',
        ageStage: '4 Months',
        diseases: 'Second doses of Diphtheria, Pertussis, Tetanus, Polio, Hib, Pneumococcal, and Rotavirus',
        notes: 'Critical booster shots to strengthen vaccine antibodies memory.'
      },
      'vac-month-6': {
        name: '6-Month Vaccines (Three Basic Rounds)',
        ageStage: '6 Months',
        diseases: 'Polio (IPV & OPV), Diphtheria, Pertussis, Tetanus, Hib, HepB, and Oral Polio drops',
        notes: 'Sustained muscular defense round alongside oral polio drops.'
      },
      'vac-month-9': {
        name: '9-Month Measles Immunization',
        ageStage: '9 Months',
        diseases: 'Measles and Meningococcal strains',
        notes: 'Subcutaneous injection protects against dangerous measles cycles.'
      },
      'vac-month-12': {
        name: '1-Year Boosters (MMR & Pneumo)',
        ageStage: '12 Months (1 Year)',
        diseases: 'Measles, Mumps, Rubella (MMR) and Pneumococcal booster doses',
        notes: 'MMR Subcutaneous shot combined with vital Pneumococcal conjugate booster.'
      }
    };
    return dict[id] || { name: defaultName, ageStage: defaultStage, diseases: defaultDiseases, notes: defaultNotes };
  };

  // Milestone translation mapping helper
  const getMilestoneText = (index: number, mile: any) => {
    if (language !== 'en') {
      return {
        ageRange: mile.ageRangeAr,
        motor: mile.motorAr,
        language: mile.languageAr,
        social: mile.socialAr
      };
    }
    const data = [
      {
        ageRange: "Months 2-3",
        motor: "Lifts head briefly while resting on tummy, begins stretching and open fingers control.",
        language: "Makes peaceful cooing/gurgling sounds, turns head and reacts toward loud noises.",
        social: "Gives spontaneous smiles to parents, establishes sustained social eye contacts."
      },
      {
        ageRange: "Months 4-6",
        motor: "Balances and rolls over from tummy to back, grabs light toys, sits with minimal support.",
        language: "Babbles with repetitive consonant noises (like ba-ba, da-da, ma-ma) in excitement.",
        social: "Enjoys visual games like peek-a-boo, expresses laughter and reacts to mirror reflections."
      },
      {
        ageRange: "Months 7-9",
        motor: "Sits entirely unsupported, crawls on tummy, pulls body upwards to hold furniture.",
        language: "Understands simple warnings like 'No', waves hands to signal goodbye.",
        social: "May show shyness or fear around stranger faces; remains heavily attached to mother."
      },
      {
        ageRange: "Months 10-12",
        motor: "Cruises sideways holding furniture, stands unsupported briefly, takes first footsteps.",
        language: "Speaks first recognizable words (like Mama or Dada) and imitates animal tones.",
        social: "Expresses clear toy interests, plays hand clapping games, waves repeatedly."
      }
    ];
    return data[index] || { ageRange: mile.ageRangeAr, motor: mile.motorAr, language: mile.languageAr, social: mile.socialAr };
  };

  const isRtl = language !== 'en';

  return (
    <div className="space-y-10 py-6" id="child-health-section-container" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Title + Child Card Quick-Nav Bar */}
      <section className="space-y-4 text-start">
        <div className="space-y-2">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span className="p-2 bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-300 rounded-xl">
              <Baby className="w-6 h-6" />
            </span>
            {language === 'en' ? 'Child Health Card & Trackers' : 'بطاقة صحة الطفل ومتابعة النمو والتطعيمات'}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {language === 'en'
              ? 'Access the Child Health Record (Pink/Blue Card), official WHO growth curves, weight-based fever dosing, and early developmental screening.'
              : 'سجل صحة الطفل (البطاقة الوردية والزرقاء)، جدول اللقاحات، منحنيات النمو القياسية (WHO)، وحاسبة جرعة الحرارة الآمنة.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/tools/growth"
            className="px-4 py-2 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            {language === 'en' ? 'WHO Growth Chart' : 'منحنى النمو WHO'}
          </Link>
          <Link
            to="/tools/fever-dose"
            className="px-4 py-2 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            {language === 'en' ? 'Safe Fever Dose' : 'حاسبة جرعة الحرارة'}
          </Link>
          <Link
            to="/tools/autism-screening"
            className="px-4 py-2 rounded-xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-800 text-[#095c5c] dark:text-teal-300 text-xs sm:text-sm font-bold hover:border-[#095c5c]"
          >
            {language === 'en' ? '18m M-CHAT-R Screen' : 'فحص التوحد المبكر (١٨ ش)'}
          </Link>
        </div>
      </section>


      {/* NATIONAL NEWBORN SCREENING PROGRAM (البرنامج الوطني لفحص المواليد) */}
      <section className="bg-gradient-to-b from-teal-50/60 dark:from-teal-950/40 dark:to-[#162222] to-white rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6" id="newborn-screening-program-registry">
        
        {/* Module Header block */}
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-teal-100/60 dark:border-teal-900 pb-5 ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="space-y-1">
            <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <span className="p-1 text-teal-600 dark:text-teal-300">
                <Shield className="w-6 h-6 animate-pulse" />
              </span>
              {language === 'en' ? 'The National Newborn Screening Program' : 'البرنامج الوطني الشامل لفحص المواليد الجدد'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              {language === 'en' 
                ? 'Early preventive detection of metabolic, endocrine gland disorders, and sensorineural hearing loss in infants.'
                : 'دليل الكشف الوقائي المبكر عن الأمراض الأيضية واعتلال الغدد الصماء ونقص السمع الحسي العصبي لحديثي الولادة بسلطنة عُمان.'}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <div className="bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 rounded-2xl p-3 text-center min-w-24 shadow-2xs">
              <span className="text-2xl font-black text-teal-700 dark:text-teal-300 font-mono block">٢٦</span>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 font-bold block">{language === 'en' ? 'Disorders Detected' : 'مرضاً يتم كشفه'}</span>
            </div>
            <div className="bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 rounded-2xl p-3 text-center min-w-24 shadow-2xs">
              <span className="text-2xl font-black text-teal-700 dark:text-teal-300 font-mono block">٢٢</span>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 font-bold block">{language === 'en' ? 'Biochemical Markers' : 'مؤشراً كيميائياً'}</span>
            </div>
          </div>
        </div>

        {/* Screening Tab Navigation */}
        <div className="flex bg-slate-100 dark:bg-slate-800/70 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-800 overflow-x-auto select-none gap-1 scrollbar-none">
          <button
            onClick={() => setScreeningActiveTab('overview')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-center whitespace-nowrap ${
              screeningActiveTab === 'overview' 
                ? 'bg-white dark:bg-[#162222] text-teal-800 dark:text-teal-300 shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            {language === 'en' ? 'Overview & Goals' : 'نظرة عامة وأهداف البرنامج'}
          </button>
          
          <button
            onClick={() => setScreeningActiveTab('blood')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-center whitespace-nowrap ${
              screeningActiveTab === 'blood' 
                ? 'bg-white dark:bg-[#162222] text-teal-800 dark:text-teal-300 shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            {language === 'en' ? 'Blood Test (26 Disorders)' : 'فحص الدم (الـ ٢٦ مرضاً الأيضي)'}
          </button>

          <button
            onClick={() => setScreeningActiveTab('hearing')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-center whitespace-nowrap ${
              screeningActiveTab === 'hearing' 
                ? 'bg-white dark:bg-[#162222] text-teal-800 dark:text-teal-300 shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            {language === 'en' ? 'Hearing Screening & Signs' : 'فحص السمع الوطني والمؤشرات'}
          </button>

          <button
            onClick={() => setScreeningActiveTab('faq')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-center whitespace-nowrap ${
              screeningActiveTab === 'faq' 
                ? 'bg-white dark:bg-[#162222] text-teal-800 dark:text-teal-300 shadow-xs' 
                : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
            }`}
          >
            {language === 'en' ? 'Parent Guide & Omani Law' : 'دليل الوالدين وقانون الطفل'}
          </button>
        </div>

        {/* TAB CONTENTS WITH ANIMATION */}
        <div className="mt-6">
          
          {/* TAB 1: OVERVIEW & GOALS */}
          {screeningActiveTab === 'overview' && (
            <motion.div
              key="screening-overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className={`space-y-4 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <h4 className="font-display font-black text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <span className="p-1 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-300 block">
                      <Sparkles className="w-5 h-5" />
                    </span>
                    {language === 'en' ? 'Preventive Vision of Newborn Screening' : 'الرؤية الوقائية لتكامل برنامج رعاية المواليد'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {language === 'en'
                      ? 'The Newborn Screening initiative is Oman\'s national defensive line protecting infants from hidden metabolic and genetic anomalies. Tested immediately post-natal, this screening identifies silent threats before clinical phenotypes surface, giving children standard healthy development coordinates.'
                      : 'يمثل البرنامج الوطني العُماني خط الدفاع الأول لحماية فلذات الكبد من الأمراض الجينية والتمثيلية النادرة. يُجرى الفحص بعد الولادة بهدف تحري المشكلات الصحية الخفية قبل غزوها لخلايا الرضيع، مما يعطي كادر الرعاية فرصة ذهبية لرسم وتطبيق العلاج والمحافظة على حياته.'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {language === 'en'
                      ? 'Many of these clinical conditions are genetic and show absolutely zero outward symptoms initially. Prompt diagnosis permits life-saving dietary adjustments and targeted medical workflows.'
                      : 'تكمن تخصصية الفحوصات في الكشف عن أمراض وراثية مستترة تماماً لا تُظهر أي عوارض سريعة عند الولادة؛ حيث قد تبدو بنية طفلك معتدلة تماماً وخالية من الأمراض، بينما يصاب بأعطال أيضية خطرة لاحقاً إذا لم يتم التدخل في الوقت المناسب.'}
                  </p>
                </div>

                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4">
                  <span className="text-[10px] bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-extrabold px-2.5 py-1 rounded-lg block w-max uppercase tracking-wider">
                    {language === 'en' ? 'Core Strategic Goals' : 'الأهداف الاستراتيجية الكبرى للفحص'}
                  </span>
                  
                  <div className="space-y-3.5">
                    {[
                      {
                        titleAr: "التشخيص الاستباقي المبكر",
                        titleEn: "Early Proactive Detection",
                        descAr: "تشخيص وعزل الاضطرابات قبل نشوء أي مضاعفات حيوية أو عصبية قد يصعب تداركها طبياً.",
                        descEn: "Identify hidden anomalies before symptoms surface, halting irreversible organ or brain damage."
                      },
                      {
                        titleAr: "الحد من الإعاقات العقلية والجسدية",
                        titleEn: "Preventing Intellectual & Growth Disabilities",
                        descAr: "التدخل السريع لإنقاذ المهارات الذهنية واللغوية للطفل وتفادي اضطراب النمو الطفولي المباغت.",
                        descEn: "Save physiological and cognitive attributes from permanent delay due to severe hypothyroidism."
                      },
                      {
                        titleAr: "الوقاية من الوفاة الطفولية المفاجئة",
                        titleEn: "Preventing Unexpected Infant Mortality",
                        descAr: "دعم خلايا المواليد المعرضة للهبوط الأيضي الحاد أو تضخم السموم المتسارع المؤديان للوفاة.",
                        descEn: "Detect critical toxicity or rapid metabolic collapses that can result in unexpected sudden deaths."
                      },
                      {
                        titleAr: "رعاية السمع والاندماج الاجتماعي",
                        titleEn: "Optimizing Communication & Social Integration",
                        descAr: "توفير معينات سمعية ممتازة بأول ٦ أشهر لنمو مهارات النطق السليمة كأقرانهم الأصحاء.",
                        descEn: "Fit hearing aids or cochlear implants prior to 6 months to secure natural speech development."
                      }
                    ].map((g, idx) => (
                      <div key={idx} className={`flex gap-3 items-start ${isRtl ? 'text-end' : 'text-start'}`}>
                        <span className="w-5 h-5 rounded-full bg-teal-100/90 dark:bg-teal-950/70 text-[10px] font-black font-mono text-teal-700 dark:text-teal-300 flex items-center justify-center flex-none mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="space-y-0.5">
                          <strong className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                            {language === 'en' ? g.titleEn : g.titleAr}
                          </strong>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light leading-snug">
                            {language === 'en' ? g.descEn : g.descAr}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: BLOOD CHEMISTRY TEST & 26 DISEASES */}
          {screeningActiveTab === 'blood' && (
            <motion.div
              key="screening-blood"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Heel Prick description */}
              <div className="bg-teal-50/40 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900 rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
                <div className={`md:col-span-2 space-y-2 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <span className="text-[10px] bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 font-extrabold px-2.5 py-1 rounded-full uppercase inline-block">
                    {language === 'en' ? 'The Heel Prick Sample Method' : 'آلية الفحص: عينة كعب القدم'}
                  </span>
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                    {language === 'en' ? 'Why drops are collected from the baby\'s heel?' : 'لماذا يؤخذ فحص دم المواليد من كعب القدم؟'}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-light">
                    {language === 'en'
                      ? 'Within 24 to 48 hours after birth and before discharging from the hospital, a trained medical nurse collects a few drops of blood onto a special filter card by gently pricking the baby\'s heel. This local site is highly ideal and safe, accommodating rich microcirculation channels with minimum trauma to the infant.'
                      : 'خلال ٢٤ إلى ٤٨ ساعة بعد الولادة مباشرة وقبل خروج المولود من المستشفى، تقوم القابلة أو الممرضة بجمع قطرات دم قليلة على كرت فلتر معقم عن طريق وخزة بسيطة للغاية بكعب قدم الطفل. هذه المنطقة هي المكان المثالي والآمن طبياً؛ لوفرة الشعيرات الدموية الغنية وسهولة سحب العينة بأدنى أثر عصبي أو وجع للرضيع مقارنة بغيرها.'}
                  </p>
                </div>
                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl text-center space-y-1 shadow-2xs">
                  <span className="text-xs text-teal-600 dark:text-teal-300 font-extrabold uppercase tracking-wider block">
                    {language === 'en' ? 'Optimal Timing' : 'التوقيت النموذجي'}
                  </span>
                  <strong className="text-base sm:text-lg font-black text-slate-800 dark:text-slate-100 font-mono block">
                    ٤٨ - ٢٤ {language === 'en' ? 'Hours' : 'ساعة بعد الولادة'}
                  </strong>
                  <p className="text-[10px] text-slate-400 dark:text-slate-400 font-light leading-relaxed">
                    {language === 'en' ? 'Crucial sample timeframe to ensure accurate metabolite levels.' : 'فترة حرجة لدقة تراكيز المواد الأيضية بالجسم.'}
                  </p>
                </div>
              </div>

              {/* Two categories of diseases */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Family A: Metabolic */}
                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 hover:border-teal-200 transition-colors space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-xl bg-orange-50 text-orange-600 block">
                      <Activity className="w-5 h-5" />
                    </span>
                    <h4 className="font-display font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {language === 'en' ? 'Inborn Metabolic Disorders' : 'أمراض التمثيل الغذائي والاضطرابات الأيضية'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                    {language === 'en'
                      ? 'Inherited genetic mutations causing severe inefficiency of one or more basic metabolic reactions. Leads to toxic accumulation of intermediates or critical depletion of vital products.'
                      : 'أمراض وراثية وخلل جيني يؤدي لضعف أو عجز كفاءة واحدة أو أكثر من التفاعلات الكيميائية بجسم المولود. ينتج عنها تراكم معطل للسموم الأيضية أو نقص المغذيات الأساسية والمواد الحيوية.'}
                  </p>
                  
                  <div className="border-t border-slate-50 pt-3 space-y-2">
                    <span className="text-[10px] text-orange-600 font-bold block bg-orange-50/50 px-2.5 py-1 rounded-lg w-fit">
                      {language === 'en' ? 'Clinical Examples Included:' : 'أمثلة تغطيها الفحوصات الطبية الوطنية المعتمدة:'}
                    </span>
                    <div className="text-xs text-slate-700 dark:text-slate-200 space-y-1 leading-relaxed font-medium">
                      <p>• {language === 'en' ? 'Phenylketonuria (PKU) - Severe amino acid buildup' : 'مرض الفينيل كيتونيوريا (التراكم السام للأحماض الأمينية)'}</p>
                      <p>• {language === 'en' ? 'Urea Cycle Disorders - Dangerous ammonia accumulation' : 'اضطرابات دورة اليوريا (تراكم الأمونيا السامة في الدم والقمة العصبية)'}</p>
                      <p>• {language === 'en' ? 'Organic Acidemias & Fatty Acid Oxidation defects' : 'أحماض الدم العضوية واعتلالات أكسدة الأحماض الدهنية'}</p>
                    </div>
                  </div>
                </div>

                {/* Family B: Endocrine */}
                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 hover:border-teal-200 transition-colors space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-300 block">
                      <Shield className="w-5 h-5" />
                    </span>
                    <h4 className="font-display font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {language === 'en' ? 'Endocrine Function Disorders' : 'أمراض واعتلالات الغدد الصماء والهرمونات'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                    {language === 'en'
                      ? 'Inborn or Congenital abnormalities affecting levels of hormones absolutely necessary for the body\'s natural growth, metabolism, and organic functions.'
                      : 'اعتلالات أو عيوب خلقية وتصنيعية تعيق إفراز أو تحفيز الهرمونات الضرورية لنمو الطفل، تنظيم طاقته وتحريك العمليات الوظيفية لأجزاء البنيان.'}
                  </p>
                  
                  <div className="border-t border-slate-50 pt-3 space-y-2">
                    <span className="text-[10px] text-teal-600 dark:text-teal-300 font-bold block bg-teal-50/50 dark:bg-teal-950/50 px-2.5 py-1 rounded-lg w-fit">
                      {language === 'en' ? 'Clinical Examples Included:' : 'أمثلة تغطى بالكامل بالبرنامج الوطني:'}
                    </span>
                    <div className="text-xs text-slate-700 dark:text-slate-200 space-y-1 leading-relaxed font-medium">
                      <p>• {language === 'en' ? 'Congenital Hypothyroidism - Inhibits infant neurological growth' : 'قصور الغدة الدرقية الخلقي (معوق أساسي للذكاء والنمو الدماغي)'}</p>
                      <p>• {language === 'en' ? 'Congenital Adrenal Hyperplasia (CAH) - Gland hormone defects' : 'اعتلال الغدة الكظرية الخلقي (اختلال السوائل والأملاح والنمو الغددي)'}</p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 3: HEARING SCREENING */}
          {screeningActiveTab === 'hearing' && (
            <motion.div
              key="screening-hearing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* OAE Hearing description */}
              <div className="bg-gradient-to-br from-teal-50/50 dark:from-teal-950/40 dark:to-[#162222] to-teal-50/30 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/70 flex items-center justify-center text-teal-700 dark:text-teal-300 flex-none">
                    <Ear className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                      {language === 'en' ? 'Oman National Infant Hearing Screening Protocol' : 'البرنامج الوطني المتطور لفحص السمع لديهم'}
                    </h4>
                    <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold uppercase tracking-wider block">
                      {language === 'en' ? 'Otoacoustic Emissions (OAE) Technology' : 'تقنية قياس الانبعاث الصوتي من القوقعة'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-light">
                  {language === 'en'
                    ? 'In parallel with chemical blood markers, a simple non-invasive hearing check is performed for all newborns in the maternity unit. A delicate soft probe is placed inside each ear singly. By playing quiet clicking tones, the device automatically triggers and records the sound echoing back from the baby\'s healthy inner ear (cochlea). It is quick, pain-free, and highly precise.'
                    : 'بالتوازي مع الفحوصات الكيميائية للدم، يُجرى فحص سمع مجاني لجميع الأطفال حديثي الولادة وهم في جناح الولادة قبل خروجهم. يتم الفحص عبر وضع مجس طبي صغير وناعم في أذن الطفل بالتناوب، وإطلاق ذبذبات خفيفة ليقوم الجهاز فورياً برصد ارتداد «الانبعاث الصوتي من القوقعة». فحص لطيف، ذكي، سريع وبلا أي ألم.'}
                </p>

                {/* Hearing outcomes roadmap */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-2">
                    <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-md inline-block">
                      {language === 'en' ? 'Positive Result (Pass)' : 'النتيجة الإيجابية (اجتياز طبيعي)'}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                      {language === 'en'
                        ? 'Indicates normal clinical hearing. However, mothers must continuously watch the infant’s speech, as hearing loss can be acquired later due to meningitis or dynamic ear infections.'
                        : 'تشير إلى سلامة السمع الطبيعي للطفل حالياً ويرخص بالخروج. لكن يجب على الأم متابعة تطور مهاراته اللغوية بوعي؛ لوجود نقص سمع قد يكتسب لاحقاً بسبب وعكات صحية أو التهابات الأذن.'}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-2">
                    <span className="text-[10px] bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-extrabold px-2.5 py-0.5 rounded-md inline-block">
                      {language === 'en' ? 'Negative Result (Refer / Fail)' : 'النتيجة السلبية (إعادة فحص / استدعاء)'}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                      {language === 'en'
                        ? 'A "fail" on OAE does NOT mean the child is deaf; vernix fluid can block the ear. It mandates a routine re-screening at 6 weeks. If negative again, a direct referral to diagnostic audiologists is made.'
                        : 'عدم وجود انبعاث صادر لا يعني أبداً الصمم؛ فقد تكون بضع سوائل الولادة العالقة تسد مجرى الأذن. يستدعي ذلك إعادة الفحص دورياً عند عمر ٦ أسابيع. وإذا استمرت السلبية يتم التحويل العاجل لأمراض السمع.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Red flags & Causes checklist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Red Flags Card */}
                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                  <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5 text-rose-700">
                    <AlertTriangle className="w-4.5 h-4.5" />
                    {language === 'en' ? 'Warning Signs of Hearing Loss' : 'المؤشرات التحذيرية لضعف السمع (علامات حمراء للأم)'}
                  </h5>
                  <p className="text-[11px] text-slate-400 dark:text-slate-400 font-light leading-relaxed">
                    {language === 'en' ? 'Mothers should consult their pediatrician instantly if they observe any of the following indices.' : 'يجب عليك استشارة الطبيب فوراً ومراجعة عيادة السمعيات إذا لاحظتِ أياً من العوارض الآتية:'}
                  </p>

                  <div className="text-xs text-slate-700 dark:text-slate-200 space-y-2 leading-relaxed font-medium">
                    <p>• {language === 'en' ? 'The infant does not startle or respond to their name when called.' : 'عدم التفاف أو استجابة الطفل أو جفله عند مناداته باسمه أو حدوث أصوات مفاجئة.'}</p>
                    <p>• {language === 'en' ? 'Delayed or absent speech milestone - no words like "mama/baba" by age 1.' : 'التأخر التام في النطق واللسان (عدم التلفظ بكلمات بسيطة واضحة مثل بابا/ماما بانتهاء عامه الأول).'}</p>
                    <p>• {language === 'en' ? 'Speaking in an abnormally loud voice or constantly raising the TV/mobile volume.' : 'الميل المستمر للتحدث بصراخ وصوت مرتفع جداً، أو رفع تراكيز أصوات آلات التلفاز والمذياع.'}</p>
                    <p>• {language === 'en' ? 'Persistent daydreaming, visual spacing out, or severe lack of concentration.' : 'شرود الذهن المتكرر والسرحان الطفولي الدائم، وتراجع ملحوظ في التحصيل وتلقي التوجيه.'}</p>
                  </div>
                </div>

                {/* Common Causes Card */}
                <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                  <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5 text-teal-700">
                    <Info className="w-4.5 h-4.5" />
                    {language === 'en' ? 'Common Causes of Pediatric Hearing Deficits' : 'الأسباب الرئيسية لضعف السمع لدى الرضّع'}
                  </h5>
                  <p className="text-[11px] text-slate-400 dark:text-slate-400 font-light leading-relaxed">
                    {language === 'en' ? 'Early tracking helps address these clinical vulnerabilities successfully.' : 'معاهدة الأسباب بالتشخيص المبكر يحمي طفلك؛ ومن مسببات ضعف السمع الشائعة:'}
                  </p>

                  <div className="text-xs text-slate-700 dark:text-slate-200 space-y-2 leading-relaxed font-normal">
                    <p>• <strong className="font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Infections during Pregnancy:' : 'الأمراض المعدية للحامل:'}</strong> {language === 'en' ? 'Rubella (German measles) or cytomegalovirus in mothers.' : 'إصابة الأم بنوع من الفيروسات أو الحصبة الألمانية أثناء أشهر الحمل الأولى.'}</p>
                    <p>• <strong className="font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Natal Vulnerabilities:' : 'صعوبات ما بعد الولادة:'}</strong> {language === 'en' ? 'Premature delivery, extremely low birth weight, or neonatal hypoxia (lack of oxygen).' : 'الولادة المبتسرة (الخدج)، التدني العالي للوزن، أو حدوث هبوط بنسب الأكسجين أثناء تعسر مخاض الولادة.'}</p>
                    <p>• <strong className="font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Acquired Illnesses:' : 'عدوى فسيولوجية لاحقة:'}</strong> {language === 'en' ? 'Developing infantile Meningitis or severe recurrent middle-ear infections.' : 'إصابة المولود بالتهاب السحايا الحاد أو صديد وجفاف الأذن الوسطى.'}</p>
                    <p>• <strong className="font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Genetic Coordinates:' : 'عوامل جينية عائلية:'}</strong> {language === 'en' ? 'Heritable genetic hearing faults passed down family configurations.' : 'طفرات جينية متوارثة عبر تزاوج الأقارب أو الحالات الوراثية بالعائلة.'}</p>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 4: PARENT GUIDE & OMANI CHILD LAW */}
          {screeningActiveTab === 'faq' && (
            <motion.div
              key="screening-faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Omani Child Law Callout - Left */}
                <div className="md:col-span-5 bg-gradient-to-br from-rose-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-3 bg-rose-600/30 text-rose-300 font-extrabold text-[10px] rounded-md tracking-wider uppercase">
                      {language === 'en' ? 'Official Omani Decree' : 'مرسوم سلطاني سامٍ وقانون ملزم'}
                    </span>
                  </div>
                  
                  <h4 className="font-display font-black text-sm sm:text-base leading-snug">
                    {language === 'en' ? 'Royal Child Law (Article 21) on Testing Refusal' : 'قانون الطفل العماني - المادة (٢١) وحظر رفض الفحص'}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    {language === 'en'
                      ? 'The Newborn Screening program is a vital national initiative. Under Omani Child Law (Article 21), families or legal guardians are required to perform all necessary medical tests for their child. If a parent refuses, immediate legal action according to Omani Child Law is pursued.'
                      : 'الكشف الوقائي المبكر ليس اختياراً عشوائياً، بل هو حق أصيل منحه المجتمع لطفلك المولد. إذ تؤكد المادة (٢١) من قانون الطفل العُماني على التزام أولياء الأمور والأوصياء بإجراء كافة الفحوصات والتحصينات الطبية الإلزامية المقررة وطنياً. وفي حال رفض إجراء الفحص، ستقوم الجهات الطبية باتخاذ التدابير والإجراءات القانونية اللازمة حمايةً للطفل.'}
                  </p>

                  <div className="border shadow-xs border-rose-500/20 bg-rose-500/5 dark:bg-rose-950/40 p-3.5 rounded-2xl text-[11px] text-rose-300/90 leading-relaxed font-medium border-dashed">
                    ⚠️ {language === 'en' ? 'Health is an inalienable right of the child. Early detection is a legal duty guarding their cognitive and physical structures.' : 'الصحة والنمو السليم حق أساسي ومصان للطفل ولا يجوز لولي الأمر حرمان ابنه منه بامتناع عاطفي أو غير معلن.'}
                  </div>
                </div>

                {/* FAQ details - Right */}
                <div className="md:col-span-7 bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 space-y-6">
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    {language === 'en' ? 'Parental FAQs & Test Result Delivery Protocols' : 'تفاصيل تسليم النتائج والأسئلة الشائعة للأسر'}
                  </h4>

                  <div className="space-y-5">
                    {[
                      {
                        qAr: "كيف يمكنني معرفة نتائج الكشف الطبي؟",
                        qEn: "How will I receive the screening results?",
                        aAr: "لا تقلقي؛ في حال كانت النتيجة طبيعية «سلبية المرض»، فمن السياسة الطبية المعتمدة عدم التواصل مع الأهل طمأنينةً وتبسيطاً للإجراء. بينما يتم التواصل معك تليفونياً واستدعاء المولود للعيادة فقط في أربع حالات روتينية محددة:\n١. أخذ العينة قبل مرور ٢٥ ساعة من الولادة.\n٢. النتيجة الأولية غير حاسمة أو غير دقيقة.\n٣. كمية الدم الأولية بكعب القدم غير كافية للتحليل المخبري.\n٤. النتيجة الأولية إيجابية وتستدعي التشخيص السريع.",
                        aEn: "If the result is normal (negative for disorders), the hospital will NOT contact the family to avoid stress. You will only be contacted dynamically if: 1. The sample was drawn before 24 hours post-birth. 2. The initial result was inconclusive. 3. Blood volume was insufficient for lab testing. 4. The initial result was positive."
                      },
                      {
                        qAr: "ماذا يعني تواصل المستشفى معي لإعادة الفحص أو النتيجة الإيجابية المبدئية؟",
                        qEn: "What does an initial positive result mean?",
                        aAr: "تذكري جيداً: الكشف المبدئي هو مجرد مسح وقائي للتحري والفرز، وليس تشخيصاً تأكيدياً بالقطعية. طلب الإعادة لا يعني الإطلاق أن طفلك مصاب. لا تفزعي؛ الفريق الطبي سيتواصل معك للتنسيق، وتجديد أخذ عينة بالعيادة المتخصصة، وتثبيت وتوفير حمية غذائية أو أدوية تعويضية سريعة تضمن كليا سلامة صحة الطفل.",
                        aEn: "Remember that the preliminary test is a screening step, never a definitive diagnosis. It does not mean your child is affected. The specialized clinic will simply run advanced clinical evaluations to confirm or rule out the anomaly, supporting you with secure dietary or replacement therapy if needed."
                      },
                      {
                        qAr: "هل تعني النتيجة السليمة (السلبية) أن طفلي محمي كلياً طيلة العمر؟",
                        qEn: "Does a negative screen guarantee lifetime safety?",
                        aAr: "يكتشف البرنامج حالياً ٢٦ مرضاً محدداً تظهر مبكراً بالأسابيع الأولى للوليد. الأشكال الطفيفة جداً من الاضطرابات الأيضية، أو غيرها من الأمراض التي تقع خارج نطاق المؤشرات الـ ٢٢ المعتمدة لا يشملها الفحص المسبق. لذلك استمري دوماً في زيارة طبيب الأطفال مع رصد مستويات العافية ومعدل الحركة والسمع والوزن.",
                        aEn: "The program screens for 26 of the most vital disorders that manifest early. Milder forms or other clinical conditions outside the scope of the 22 biochemical markers set may not be detected. Always prioritize routine pediatric follow-ups throughout childhood."
                      }
                    ].map((item, idx) => (
                      <div key={idx} className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                        <strong className="text-xs font-black text-slate-800 dark:text-slate-100 block flex gap-2 items-center">
                          <HelpCircle className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
                          <span>{language === 'en' ? item.qEn : item.qAr}</span>
                        </strong>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light whitespace-pre-line ps-6">
                          {language === 'en' ? item.aEn : item.aAr}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </div>
      </section>

      {/* OMANI CHILD HEALTH RECORD (PINK CARD - البطاقة الصحية الوردية) PORTAL */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6" id="oman-pink-card-portal">
        {/* Portal Header */}
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5 ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="space-y-1.5">
            <span className="text-[10px] bg-rose-500/10 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              {language === 'en' ? 'Integrated Pink Card Portal' : 'بوابة سجل صحة الطفل الوطني (البطاقة الوردية)'}
            </span>
            <h3 className="font-display font-bold text-lg sm:text-2xl text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <FileText className="w-5.5 h-5.5 text-rose-500" />
              {language === 'en' ? 'Oman Child Health Book & Schedule Guide' : 'دليل سجل صحة الطفل والتحصينات'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl font-light">
              {language === 'en' 
                ? 'Check vaccination statuses, follow essential nutrition tables, and monitor head circumference or BMI classifications from the card.'
                : 'راجعي التحصينات المعتمدة، تتبعي كميات وجدول الغذاء والنمو البدني، ومعدلات تطور الرضيع مباشرة طبقاً للدليل الصحي المعتمد لرعاية الطفل.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">
              {language === 'en' ? 'National Schedule' : 'الجدول الوطني للتحصينات'}:
            </span>
            <span className="text-[10px] bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-extrabold px-3 py-1.5 rounded-full inline-flex items-center gap-1 border border-emerald-200/50 dark:border-emerald-900/60">
              🛡️ {language === 'en' ? 'Updated 2026 National Schedule' : 'تحديث الجدول الوطني المعتمد ٢٠٢٦'}
            </span>
          </div>
        </div>

        {/* Portal navigation tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800/70 p-1 rounded-2xl border border-slate-200/50 overflow-x-auto select-none gap-1 scrollbar-none font-bold">
          {[
            { key: 'card_info', titleAr: 'سجل صحة الطفل وأهميته', titleEn: 'Record & Importance', icon: FileText },
            { key: 'vaccines', titleAr: 'جدول التطعيمات المعتمد', titleEn: 'Official Immunizations', icon: Calendar },
            { key: 'growth', titleAr: 'متابعة نمو ومنحنيات الطفل', titleEn: 'Growth Classification', icon: TrendingUp },
            { key: 'autism_screening', titleAr: 'مسح التوحد M-CHAT/R', titleEn: 'Autism M-CHAT/R Screening', icon: Brain }
          ].map(tab => {
            const TabIcon = tab.icon;
            const isActive = pinkCardActiveTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setPinkCardActiveTab(tab.key as any)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap min-w-[130px] ${
                  isActive
                    ? 'bg-white dark:bg-[#162222] text-rose-950 dark:text-rose-200 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? 'text-rose-500' : 'text-slate-400 dark:text-slate-400'}`} />
                <span>{language === 'en' ? tab.titleEn : tab.titleAr}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Contents */}
        <motion.div
          key={pinkCardActiveTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6 pt-2"
        >
          {pinkCardActiveTab === 'card_info' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Cover Card Graphics - LEFT 5 cols */}
              <div className="lg:col-span-5 space-y-4">
                {/* Official Child Health Record Card Display */}
                <div className="relative group rounded-3xl overflow-hidden border border-rose-200/80 dark:border-rose-900/60 shadow-md bg-white dark:bg-[#162222]">
                  <div className="w-full overflow-hidden bg-rose-50/40 dark:bg-rose-950/40 p-2 sm:p-3 relative">
                    <img
                      src="/assets/images/pink_card_cover.jpeg"
                      alt={
                        language === 'en'
                          ? 'Official Child Health Record Card (Pink Card) - Sultanate of Oman'
                          : 'البطاقة الرسمية لسجل صحة الطفل (البطاقة الوردية) - سلطنة عمان'
                      }
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain rounded-2xl shadow-xs border border-rose-200/70 dark:border-rose-900/60 group-hover:scale-102 transition-transform duration-300 cursor-pointer"
                      onClick={() => setIsCoverZoomed(true)}
                    />

                    {/* Badge Overlay */}
                    <div className={`absolute top-4 ${isRtl ? 'end-4' : 'start-4'} z-10 flex items-center gap-2`}>
                      <span className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide backdrop-blur-md shadow-sm bg-rose-600/90 text-white">
                        {language === 'en' ? 'Official Pink Card' : 'البطاقة الوردية الرسمية'}
                      </span>
                    </div>

                    {/* Click-to-Zoom Button */}
                    <button
                      type="button"
                      onClick={() => setIsCoverZoomed(true)}
                      className={`absolute bottom-4 ${isRtl ? 'start-4' : 'end-4'} z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold backdrop-blur-md bg-black/70 hover:bg-black/90 text-white transition-all shadow-md cursor-pointer`}
                      title={language === 'en' ? 'Click to inspect high-resolution official card' : 'انقر لمعاينة وتكبير البطاقة بدقة عالية'}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Enlarge Card' : 'تكبير ومعاينة البطاقة'}</span>
                    </button>
                  </div>

                  {/* Summary Footer Below Cover */}
                  <div className="p-4 bg-gradient-to-b from-white to-rose-50/30 border-t border-rose-100/60 dark:border-rose-900/60">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">
                        {language === 'en' ? 'Document Type:' : 'نوع الوثيقة:'}
                      </span>
                      <strong className="text-rose-900 dark:text-rose-200 font-bold">
                        {language === 'en' ? 'Child Health Record (Pink Card)' : 'سجل صحة الطفل (البطاقة الوردية)'}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informative side panel - RIGHT 7 cols */}
              <div className={`lg:col-span-7 space-y-6 ${isRtl ? 'text-end' : 'text-start'}`}>
                {/* Introduction & Details */}
                <div className="space-y-2.5">
                  <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 text-sm sm:text-base border-b border-rose-50 pb-2">
                    🛡️ {language === 'en' ? 'Child Health Record Issuance & Tracking Scope' : 'تفاصيل إصدار سجل صحة الطفل والمتابعة'}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-light">
                    {language === 'en'
                      ? 'The standard Child Health Record (officially known as the "Pink/Blue Card") is a vital lifetime medical folder issued in Oman for every child at birth from the hospital where delivery occurs. Before maternal discharge, this physical folder is secured by parents, and a white duplication copy is dispatched directly to the primary health center located in the absolute physical residency area of the toddler.'
                      : 'سجل صحة الطفل هو وثيقة صحية وسيادية وطنية تصدر لكل طفل عند الولادة مباشرة من المستشفى التي تضع فيها الأم مولودها، وتعطى للأم كدليل تاريخي لعمر طفلها قبل خروجها من المستشفى. كما تُرسل نسخة مباشرة من هذه البطاقة (النسخة البيضاء) إلى المؤسسة الصحية الأولية الموجودة في مكان إقامة الطفل الفعلية.'}
                  </p>
                  <p className="text-[11px] bg-rose-50/40 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200 p-3 rounded-xl border border-rose-100 dark:border-rose-900/60 font-medium">
                    📍 {language === 'en'
                      ? 'Follow-up Period: Post completing 2 completed years of age, the infant is required to visit primary clinics at least once every 6 months to secure meticulous tracking of general health, diet, and psychosocial updates.'
                      : 'دورية التقييم: بعد إكمال السنتين الأولى من عمر الطفل، يتم تقييم صحته ونموه على الأقل مرة كل ستة أشهر لمتابعة منحنيات الصحة البدنية والنفسية والاجتماعية.'}
                  </p>
                </div>

                {/* Four Main Pillars of Importance */}
                <div className="space-y-3">
                  <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 text-sm sm:text-base border-b border-rose-50 pb-2">
                    📌 {language === 'en' ? 'Core Importance & Strict Compliance Guidelines' : 'أهمية سجل صحة الطفل والمتابعة والمحافظة عليه'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        titleAr: 'متابعة دقيقة وتسهيل العلاج',
                        titleEn: 'Dynamic Healthcare Support',
                        pAr: 'يساعد الطبيب والممرض في المتابعة الدقيقة لكل تفاصيل وتطورات صحة طفلك في كل زيارة.',
                        pEn: 'Assists clinicians in reviewing vital records, ensuring zero medical oversight during diagnostics.'
                      },
                      {
                        titleAr: 'توفير نصائح كافية لكِ',
                        titleEn: 'Comprehensive Advice for Mothers',
                        pAr: 'توفير أفضل مستويات الرعاية وتعليمات التغذية والعناية المطلوبة بوعي.',
                        pEn: 'Secures continuous advisory steps guiding the mother on customized feeding and toddler safety.'
                      },
                      {
                        titleAr: 'سري',
                        titleEn: 'Strictly Confidential',
                        pAr: 'تعتبر البيانات والمعلومات المدونة في هذا السجل سرية وخاصة بصحة الطفل، وتستخدم حصراً للرعاية الطبية والمتابعة الصحية.',
                        pEn: 'All data and health records in this booklet are strictly confidential and used exclusively for pediatric medical follow-up.'
                      },
                      {
                        titleAr: 'شرط تسجيل المدرسة (هام جداً ⚠️)',
                        titleEn: 'Required for School Registration',
                        pAr: 'تُطلب هذه البطاقة والوثيقة رسمياً كوثيقة إلزامية ورئيسية للقبول لدخول المدارس بسلطنة عمان.',
                        pEn: 'The Pink/Blue Booklet is strictly mandatory to complete primary school registration in Oman.'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-slate-50 dark:bg-[#0f1717] border border-slate-200/50 p-3 rounded-2xl space-y-1 sm:space-y-1.5 hover:bg-slate-100/55 transition-colors">
                        <strong className="text-xs font-black text-slate-900 dark:text-slate-100 block flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-rose-500 dark:bg-rose-950/40 rounded-full shrink-0" />
                          <span>{language === 'en' ? item.titleEn : item.titleAr}</span>
                        </strong>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-light">
                          {language === 'en' ? item.pEn : item.pAr}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Important Caution Page 34 */}
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/30 border border-amber-300/45 p-4 rounded-3xl space-y-2">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-300 animate-pulse shrink-0" />
                    <h5 className="text-xs sm:text-sm font-black text-amber-950 dark:text-amber-300 uppercase">
                      {language === 'en' ? 'Important Warning for Parents' : 'تنبيه وإضافة هامة جداً لجميع الأمهات والآباء'}
                    </h5>
                  </div>
                  <ul className="text-xs text-amber-900 dark:text-amber-300 leading-relaxed font-medium list-disc list-inside space-y-1 ps-2">
                    <li>
                      {language === 'en' 
                        ? 'Always bring this booklet on EVERY single medical visit to any clinic, institution, or hospital, even if the appointment is unrelated to vaccination courses.'
                        : 'احرصي حرصًا تماً وعناية على إحضار بطاقة سجل صحة طفلك في كافة زياراتكِ للمؤسسات الصحية والمستشفيات، حتى في غير أوقات التطعيم المحددة لإدخال أي تحديثات.'}
                    </li>
                    <li>
                      {language === 'en' 
                        ? 'Keep this booklet highly secured and preserved from potential wetness or damage to avoid details loss.'
                        : 'احفظي هذه البطاقة جيداً في مكان جاف وآمن وجنبها التلف والبلل لأهميتها البالغة لمستقبل طفلكِ الصحي والدراسي.'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {pinkCardActiveTab === 'vaccines' && (
            <div className="space-y-6">
              {/* Counter status banner */}
              <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-md">
                <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] bg-rose-500/20 dark:bg-rose-950/40 text-rose-300 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-rose-400/30">
                      {language === 'en' ? 'Official 2026 National Circular' : 'التعميم الطبي الوطني المعتمد لعام ٢٠٢٦'}
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 dark:bg-emerald-950/40 text-emerald-300 font-bold px-2.5 py-1 rounded-full border border-emerald-400/30">
                      {language === 'en' ? '12 Milestones • 28 Items' : '١٢ مرحلة عمرية • ٢٨ جرعة وفحص'}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-white">
                    {language === 'en' 
                      ? 'National Childhoods Immunization Schedule 2026' 
                      : 'الجدول الوطني للتحصينات لسلطنة عُمان - تحديث ٢٠٢٦'}
                  </h4>
                  <p className="text-xs text-slate-300 font-normal max-w-2xl leading-relaxed">
                    {language === 'en' 
                      ? 'Track and check all compulsory childhood vaccines according to the latest official national schedule including Meningococcal, Varicella, and Seasonal Influenza.'
                      : 'تتبعي وعلّمي الجرعات المستلمة لطفلكِ وفق أحدث تعميم طبي وطني معتمد بسلطنة عُمان مع إدراج الحمى الشوكية والجدري المائي والإنفلونزا الموسمية.'}
                  </p>
                </div>

                <div className="text-xs bg-white/15 dark:bg-[#162222]/90 text-white font-black px-4 py-3 rounded-2xl whitespace-nowrap self-start sm:self-center border border-white/20 shadow-inner flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {language === 'en' ? 'Completed: ' : 'تم استلام: '}
                    <strong className="text-emerald-300 text-sm font-mono">{Object.values(checkedOmaniVaccines).filter(Boolean).length}</strong> / 28
                  </span>
                </div>
              </div>

              {/* 2026 Circular Key Innovations Callout Banner */}
              <div className="bg-gradient-to-br from-amber-50 via-rose-50/40 to-emerald-50/40 border border-amber-200/80 dark:border-amber-900/60 rounded-3xl p-5 sm:p-6 shadow-xs">
                <div className={`space-y-3 ${isRtl ? 'text-end' : 'text-start'}`}>
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-xl bg-amber-500 dark:bg-amber-950/40 text-white shrink-0 shadow-xs">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <h5 className="font-display font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                      {language === 'en' 
                        ? 'Key Additions & Changes in the Official 2026 Circular' 
                        : 'أبرز الإضافات والتحديثات في التعميم الطبي الوطني الجديد ٢٠٢٦'}
                    </h5>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                    <div className="bg-white/90 dark:bg-[#162222]/90 border border-amber-200/70 dark:border-amber-900/60 rounded-2xl p-3.5 space-y-1 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-bold text-xs">
                        <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-950/40"></span>
                        {language === 'en' ? 'Meningococcal' : 'الحمى الشوكية السحائية'}
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                        {language === 'en' 
                          ? 'New core vaccine added at 12 months protecting against invasive Neisseria meningitis.' 
                          : 'إدراج لقاح الحمى الشوكية عند عمر 12 شهراً لحماية الجهاز العصبي والدماغ من التهاب السحايا النيسري.'}
                      </p>
                    </div>

                    <div className="bg-white/90 dark:bg-[#162222]/90 border border-amber-200/70 dark:border-amber-900/60 rounded-2xl p-3.5 space-y-1 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-bold text-xs">
                        <span className="w-2 h-2 rounded-full bg-amber-700"></span>
                        {language === 'en' ? 'Varicella (2 Doses)' : 'الجدري المائي (جرعتان)'}
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                        {language === 'en' 
                          ? 'Dose 1 introduced at 13 months, and Dose 2 at 4 years ensuring complete pre-school immunity.' 
                          : 'إدراج الجرعة الأولى عند 13 شهراً والجرعة الثانية عند 4 سنوات لحماية مستدامة قبل سن الدخول المدرسي.'}
                      </p>
                    </div>

                    <div className="bg-white/90 dark:bg-[#162222]/90 border border-rose-200/70 dark:border-rose-900/60 rounded-2xl p-3.5 space-y-1 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-200 font-bold text-xs">
                        <span className="w-2 h-2 rounded-full bg-rose-500 dark:bg-rose-950/40"></span>
                        {language === 'en' ? 'Seasonal Influenza' : 'الإنفلونزا الموسمية'}
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                        {language === 'en' 
                          ? 'Annual flu vaccine introduced across 4 milestones: 9m, 24m (2y), 3 years, and 4 years.' 
                          : 'إدراج لقاح الإنفلونزا الموسمية السنوي في ٤ محطات: 9 أشهر، سنتان (24 شهراً)، 3 سنوات، و4 سنوات.'}
                      </p>
                    </div>

                    <div className="bg-white/90 dark:bg-[#162222]/90 border border-teal-200/70 dark:border-teal-900 rounded-2xl p-3.5 space-y-1 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-teal-700 dark:text-teal-300 font-bold text-xs">
                        <span className="w-2 h-2 rounded-full bg-teal-700"></span>
                        {language === 'en' ? 'Restructured Milestones' : 'إعادة ضبط المحطات'}
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                        {language === 'en' 
                          ? 'PCV Booster + Hep A 1st Dose at 15 months; Hep A 2nd Dose consolidated at 24 months.' 
                          : 'تثبيت منشط المكورات والجرعة الأولى للكبد أ عند 15 شهراً، والجرعة الثانية للكبد أ عند عمر 24 شهراً.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vaccines timeline checklist organized by age stage */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                  {
                    ageAr: 'عند الولادة (حديث الولادة)',
                    ageEn: 'At Birth (Newborn)',
                    color: 'rose', 
                    items: [
                      {
                        id: 'om-birth-bcg',
                        nameAr: 'لقاح السل / الدرن (BCG)',
                        nameEn: 'Tuberculosis (BCG) Vaccine',
                        diseasesAr: 'الدرن (السل) الرئوي المهدد لحياة حديثي الولادة',
                        diseasesEn: 'Tuberculosis (TB) severe neonatal infections',
                        detailsAr: 'حقنة تحت الجلد في الكتف الأيسر للوليد فور الولادة بالمستشفى.',
                        detailsEn: 'Single intradermal shot in the left shoulder prior to maternity discharge.'
                      },
                      {
                        id: 'om-birth-hepb',
                        nameAr: 'الالتهاب الكبدي الوبائي ب (Hepatitis B)',
                        nameEn: 'Hepatitis B (Birth Dose)',
                        diseasesAr: 'فيروس التهاب الكبد الوبائي (ب) وحفظ وظائف الكبد',
                        diseasesEn: 'Hepatitis B viral liver network protection',
                        detailsAr: 'حقنة عضلية في الفخذ الأيمن خلال أول ٢٤ ساعة من ولادته لحفظ الكبد.',
                        detailsEn: 'Intramuscular shot in the right thigh within 24 hours of delivery.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند إتمام شهرين (60 يوماً)',
                    ageEn: 'At 2 Months Complete',
                    color: 'teal',
                    items: [
                      {
                        id: 'om-m2-hexa1',
                        nameAr: 'اللقاح السداسي الأول (Hexavalent-1)',
                        nameEn: 'Hexavalent-1 (DTP-HepB-Hib-IPV)',
                        diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، المستدمية النزلية ب، شلل الأطفال الحقني المعطل (IPV)',
                        diseasesEn: 'Diphtheria, Tetanus, Pertussis, HepB, Hib, and Inactivated Polio (IPV)',
                        detailsAr: 'حقنة عضلية في الفخذ توفر مناعة سداسية شاملة للأجهزة الحيوية.',
                        detailsEn: 'Intramuscular dose incorporating polio IPV for fundamental systemic defense.'
                      },
                      {
                        id: 'om-m2-rota1',
                        nameAr: 'لقاح فيروس الروتا الأول (Rotavirus-1)',
                        nameEn: 'Rotavirus-1 Vaccine',
                        diseasesAr: 'النزلات المعوية الفيروسية الحادة والإسهال الشديد والجفاف',
                        diseasesEn: 'Acute rotaviral gastroenteritis and severe dehydration',
                        detailsAr: 'قطرات سائلة فموية لطيفة تحمي بطانة الجهاز الهضمي والأمعاء.',
                        detailsEn: 'Oral liquid droplets protecting child gut mucosal lining.'
                      },
                      {
                        id: 'om-m2-pcv1',
                        nameAr: 'لقاح المكورات الرئوية الأول (PCV-1)',
                        nameEn: 'Pneumococcal Conjugate (PCV-1)',
                        diseasesAr: 'التهاب الرئتين، النزلات الصدرية البكتيرية، والتهاب الأذن الوسطى',
                        diseasesEn: 'Pneumonia streptococcal infections and acute otitis media',
                        detailsAr: 'حقنة عضلية مهمة جداً لحفظ صحة الرئتين ومنع مضاعفات النزلات الصدرية.',
                        detailsEn: 'Provides specific coverage against respiratory bacterial pathogens.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند إتمام 4 أشهر (120 يوماً)',
                    ageEn: 'At 4 Months Complete',
                    color: 'sky',
                    items: [
                      {
                        id: 'om-m4-hexa2',
                        nameAr: 'اللقاح السداسي الثاني (Hexavalent-2)',
                        nameEn: 'Hexavalent-2 (DTP-HepB-Hib-IPV)',
                        diseasesAr: 'الجرعة التعزيزية للدفتيريا، الكزاز، السعال الديكي، الكبد ب، المستدمية، شلل الأطفال المعطل',
                        diseasesEn: 'Booster for DTP, HepB, Hib, and Inactivated Polio (IPV)',
                        detailsAr: 'حقنة عضلية لتعزيز الأجسام المضادة وتثبيت الاستجابة المناعية للطفل.',
                        detailsEn: 'Second booster dose supporting antibody memory development.'
                      },
                      {
                        id: 'om-m4-rota2',
                        nameAr: 'لقاح فيروس الروتا الثاني (Rotavirus-2)',
                        nameEn: 'Rotavirus-2 Vaccine',
                        diseasesAr: 'مواصلة الوقاية ضد فيروسات الروتا المسببة للإسهال والنزلة المعوية',
                        diseasesEn: 'Rotavirus-induced gastrointestinal diarrhea infections',
                        detailsAr: 'قطرات فموية سائلة مكملة لرفع مناعة الجهاز الهضمي ومقاومة الفيروس.',
                        detailsEn: 'Second round of gentle oral drops ensuring digestive safety.'
                      },
                      {
                        id: 'om-m4-pcv2',
                        nameAr: 'لقاح المكورات الرئوية الثاني (PCV-2)',
                        nameEn: 'Pneumococcal Conjugate (PCV-2)',
                        diseasesAr: 'بكتيريا المكورات العقدية والتهابات الصدر والرئتين والأذن',
                        diseasesEn: 'Streptococcus pneumoniae invasive pulmonary and ear strains',
                        detailsAr: 'حقنة عضلية لرفع كفاءة الحماية المناعية الرئوية ضد البكتيريا.',
                        detailsEn: 'Second pneumococcal conjugate consolidation shot.'
                      },
                      {
                        id: 'om-m4-opv1',
                        nameAr: 'لقاح شلل الأطفال الفموي الأول (OPV-1)',
                        nameEn: 'Oral Polio Vaccine (OPV-1)',
                        diseasesAr: 'شلل الأطفال المعوي وحماية المجتمع من انتقال الفيروس',
                        diseasesEn: 'Poliovirus transmission and gut mucosal immunity',
                        detailsAr: 'قطرات سائلة توضع مباشرة في فم الطفل لتعزيز مناعة الأمعاء.',
                        detailsEn: 'Direct oral droplets establishing robust gut mucosal protection.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند إتمام 6 أشهر (180 يوماً)',
                    ageEn: 'At 6 Months Complete',
                    color: 'indigo',
                    items: [
                      {
                        id: 'om-m6-penta1',
                        nameAr: 'اللقاح الخماسي الأول (Pentavalent-1)',
                        nameEn: 'Pentavalent-1 (Penta-1)',
                        diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، الالتهاب الكبدي ب، والمستدمية النزلية ب',
                        diseasesEn: 'Diphtheria, Tetanus, Pertussis, HepB, and Haemophilus Influenzae Type B',
                        detailsAr: 'حقنة عضلية تكميلية أساسية لحماية جهاز الطفل المناعي من البكتيريا العنيفة.',
                        detailsEn: 'Fundamental protective shot shielding against severe bacterial infections.'
                      },
                      {
                        id: 'om-m6-opv2',
                        nameAr: 'لقاح شلل الأطفال الفموي الثاني (OPV-2)',
                        nameEn: 'Oral Polio Vaccine (OPV-2)',
                        diseasesAr: 'الوقاية المزدوجة والمستمرة ضد شلل الأطفال المعوي المعوق',
                        diseasesEn: 'Interruption of poliovirus transmission chains',
                        detailsAr: 'قطرات مائية فموية لذيذة الطعم لتعزيز الأجسام المضادة في باطن الأمعاء الدقيقة.',
                        detailsEn: 'Highly effective oral droplets boosting gut antibody titers.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند إتمام 9 أشهر',
                    ageEn: 'At 9 Months Complete',
                    color: 'amber',
                    items: [
                      {
                        id: 'om-m9-hb',
                        nameAr: 'فحص خضاب الدم (الهيموجلوبين)',
                        nameEn: 'Hemoglobin Screening (Routine Blood Test)',
                        diseasesAr: 'الكشف عن حالات فقر الدم (الأنيميا) السريرية ونقص الحديد المبكر لضبط مسار التغذية',
                        diseasesEn: 'Detection of pediatric anemia and early iron-deficiency risks',
                        detailsAr: 'فحص مخبري دوري وسريع يؤخذ بوخزة كعب بسيطة لقياس نسبة حديد الدم ونمو الخلايا.',
                        detailsEn: 'Fast medical blood diagnostic monitoring iron index and nutrition.'
                      },
                      {
                        id: 'om-m9-flu',
                        nameAr: 'لقاح الإنفلونزا الموسمية (Seasonal Influenza)',
                        nameEn: 'Seasonal Influenza Vaccine (2026)',
                        diseasesAr: 'فيروسات الإنفلونزا الموسمية والتهابات الشعب الهوائية الحادة ومضاعفات الصدر',
                        diseasesEn: 'Seasonal influenza A & B viruses and respiratory complications',
                        detailsAr: 'تحديث وطني ٢٠٢٦: جرعة عضلية هامة أُدرجت حديثاً لحماية الجهاز التنفسي للرضيع.',
                        detailsEn: 'Key 2026 addition: pediatric intramuscular flu shot protecting infant respiratory tract.',
                        isNew2026: true
                      }
                    ]
                  },
                  {
                    ageAr: 'عند إتمام سنة كاملة (12 شهراً)',
                    ageEn: 'At 1 Year (12 Months Complete)',
                    color: 'purple',
                    items: [
                      {
                        id: 'om-m12-mening',
                        nameAr: 'لقاح الحمى الشوكية السحائية (Meningococcal)',
                        nameEn: 'Meningococcal Meningitis Vaccine (2026)',
                        diseasesAr: 'الحمى الشوكية (التهاب السحايا النيسري Meningococcal الخطير والمهدد للدماغ والحياة)',
                        diseasesEn: 'Invasive Meningococcal meningitis (Neisseria meningitidis)',
                        detailsAr: 'تحديث وطني تاريخي ٢٠٢٦: لقاح أساسي يحمي الدماغ والأغشية السحائية والجهاز العصبي للطفل.',
                        detailsEn: 'Major 2026 milestone: crucial shot safeguarding child brain and central nervous system.',
                        isNew2026: true
                      },
                      {
                        id: 'om-m12-mmr1',
                        nameAr: 'اللقاح الثلاثي الفيروسي الأول (MMR-1)',
                        nameEn: 'MMR-1 (Measles, Mumps, Rubella)',
                        diseasesAr: 'الحصبة، النكاف، والحصبة الألمانية (الحميرة)',
                        diseasesEn: 'Measles, Mumps, and Rubella childhood viral infections',
                        detailsAr: 'حقنة تحت الجلد لتدريب جهاز المناعة على مقاومة الفيروسات السارية ومضاعفاتها.',
                        detailsEn: 'First MMR shot delivering primary systemic viral immunity.'
                      },
                      {
                        id: 'om-m12-vita',
                        nameAr: 'كبسولة فيتامين أ المركزة (Vitamin A 100k IU)',
                        nameEn: 'Vitamin A (100,000 IU) Supplement',
                        diseasesAr: 'الوقاية من ضعف الإبصار والعشى الليلي ودعم صحة شبكية العين والأغشية المخاطية',
                        diseasesEn: 'Child vision protection and mucosal epithelial barrier health',
                        detailsAr: 'جرعة فموية مركزة (١٠٠ ألف وحدة دولية) تُفرغ مباشرة في فم الطفل بالمؤسسة الصحية.',
                        detailsEn: 'High-dose oral Vitamin A drops administered at the health center.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر 13 شهراً',
                    ageEn: 'At 13 Months',
                    color: 'orange',
                    items: [
                      {
                        id: 'om-m13-penta2',
                        nameAr: 'اللقاح الخماسي الثاني (Pentavalent-2)',
                        nameEn: 'Pentavalent-2 (Penta-2)',
                        diseasesAr: 'منشط الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، والمستدمية النزلية ب',
                        diseasesEn: 'Booster for DTP, HepB, and Haemophilus Influenzae Type B',
                        detailsAr: 'حقنة عضلية لتعزيز الأجسام المضادة ومواصلة الحماية ضد الأمراض الخمسة.',
                        detailsEn: 'Intramuscular booster dose sustaining 5-in-1 protective barriers.'
                      },
                      {
                        id: 'om-m13-varicella1',
                        nameAr: 'لقاح الجدري المائي الجرعة الأولى (Varicella 1st Dose)',
                        nameEn: 'Varicella (Chickenpox) 1st Dose (2026)',
                        diseasesAr: 'مرض الجدري المائي (العنقز)، الحمى الفيروسية، والطفح الجلدي البثوري ومضاعفاته',
                        diseasesEn: 'Varicella-zoster virus (Chickenpox) and blister rash complications',
                        detailsAr: 'تحديث وطني تاريخي ٢٠٢٦: الجرعة الأولى للوقاية من مرض الجدري المائي الساري بين الأطفال.',
                        detailsEn: 'Major 2026 addition: first dose preventing acute childhood chickenpox infections.',
                        isNew2026: true
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر 15 شهراً',
                    ageEn: 'At 15 Months',
                    color: 'blue',
                    items: [
                      {
                        id: 'om-m15-pcvboost',
                        nameAr: 'منشط المكورات الرئوية (PCV Booster)',
                        nameEn: 'Pneumococcal (PCV) Booster',
                        diseasesAr: 'تعزيز طويل الأمد ضد النزلات الصدرية الرئوية البكتيرية والتهابات الأذن والسحايا',
                        diseasesEn: 'Long-term immunity against invasive pneumococcal pulmonary strains',
                        detailsAr: 'حقنة عضلية منشطة وفق إعادة الجدولة المعتمدة لعام ٢٠٢٦ ضمن الجدول الوطني.',
                        detailsEn: 'Intramuscular booster aligned with the updated 2026 national schedule.'
                      },
                      {
                        id: 'om-m15-hepa1',
                        nameAr: 'لقاح التهاب الكبد الوبائي أ الجرعة الأولى (Hepatitis A 1st Dose)',
                        nameEn: 'Hepatitis A 1st Dose (Hep A-1)',
                        diseasesAr: 'فيروس التهاب الكبد الوبائي الفيروسي (أ) المنقول عبر الطعام والشراب والملامسة',
                        diseasesEn: 'Hepatitis A food/water-borne viral infection liver protection',
                        detailsAr: 'حقنة عضلية تؤسس لحماية الكبد وتكوين الأجسام المضادة المستدامة.',
                        detailsEn: 'Intramuscular dose establishing foundational lifelong liver defense.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر 18 شهراً (سنة ونصف)',
                    ageEn: 'At 18 Months (1.5 Years)',
                    color: 'fuchsia',
                    items: [
                      {
                        id: 'om-m18-mmrboost',
                        nameAr: 'منشط اللقاح الثلاثي الفيروسي (MMR Booster)',
                        nameEn: 'MMR Booster (Measles, Mumps, Rubella)',
                        diseasesAr: 'تثبيت المناعة المكتسبة ضد الحصبة والنكاف والحصبة الألمانية لمدى الحياة',
                        diseasesEn: 'Lifelong secondary fortification against Measles, Mumps, and Rubella',
                        detailsAr: 'حقنة منشطة تحت الجلد ترفع نسبة الأجسام المضادة وتمنع تفشي الفيروسات.',
                        detailsEn: 'Subcutaneous booster dose ensuring durable viral protection.'
                      },
                      {
                        id: 'om-m18-opvboost',
                        nameAr: 'منشط لقاح شلل الأطفال الفموي (OPV Booster)',
                        nameEn: 'Oral Polio Vaccine Booster (OPV Booster)',
                        diseasesAr: 'شلل الأطفال المعوي وتأكيد المناعة المجتمعية التامة للطفل',
                        diseasesEn: 'Poliovirus eradication and enhanced gut mucosal shield',
                        detailsAr: 'قطرات فموية داعمة ومكملة لمناعة الأمعاء الدقيقة للطفل.',
                        detailsEn: 'Oral droplets maintaining solid mucosal barrier in digestive tract.'
                      },
                      {
                        id: 'om-m18-vita',
                        nameAr: 'كبسولة فيتامين أ المركزة (Vitamin A 200k IU)',
                        nameEn: 'Vitamin A (200,000 IU) Supplement',
                        diseasesAr: 'دعم قوة النمو، البصر، سلامة شبكية العين، ومكافحة أمراض الطفولة ونقص الفيتامينات',
                        diseasesEn: 'High-potency visual acuity and developmental immune booster',
                        detailsAr: 'جرعة فموية مركزة مضاعفة (٢٠٠ ألف وحدة دولية) تُفرغ مباشرة بالفم.',
                        detailsEn: 'Concentrated oral high-dose Vitamin A (200,000 IU) administered at clinic.'
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر سنتين (24 شهراً)',
                    ageEn: 'At 24 Months Complete (2 Years)',
                    color: 'emerald',
                    items: [
                      {
                        id: 'om-m24-hepa2',
                        nameAr: 'لقاح التهاب الكبد الوبائي أ الجرعة الثانية (Hepatitis A 2nd Dose)',
                        nameEn: 'Hepatitis A 2nd Dose (Hep A-2)',
                        diseasesAr: 'الوقاية التامة والدائمة مدى الحياة من فيروس التهاب الكبد الوبائي (أ)',
                        diseasesEn: 'Lifelong total protection against Hepatitis A virus',
                        detailsAr: 'الجرعة الثانية والمتممة لسلسلة التحصين ضد التهاب الكبد الوبائي أ لحفظ الكبد.',
                        detailsEn: 'Second and final dose completing the Hepatitis A series for lifelong immunity.'
                      },
                      {
                        id: 'om-m24-flu',
                        nameAr: 'لقاح الإنفلونزا الموسمية (Seasonal Influenza)',
                        nameEn: 'Seasonal Influenza Vaccine (2 Years Dose)',
                        diseasesAr: 'فيروسات الإنفلونزا الموسمية والتهابات الصدر والشعب الهوائية ونزلات البرد الحادة',
                        diseasesEn: 'Seasonal influenza protection for toddlers as social contacts expand',
                        detailsAr: 'تحديث وطني ٢٠٢٦: جرعة سنوية لحماية الطفل في عمر السنتين مع بدء الاختلاط ومجتمعات اللعب.',
                        detailsEn: '2026 national schedule update: annual flu shot for toddlers to reduce severe respiratory infections.',
                        isNew2026: true
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر 3 سنوات',
                    ageEn: 'At 3 Years',
                    color: 'rose',
                    items: [
                      {
                        id: 'om-y3-flu',
                        nameAr: 'لقاح الإنفلونزا الموسمية (Seasonal Influenza)',
                        nameEn: 'Seasonal Influenza Vaccine (3 Years Dose)',
                        diseasesAr: 'الحماية السنوية ضد فيروسات الإنفلونزا ومضاعفات الجهاز التنفسي والالتهابات الرئوية',
                        diseasesEn: 'Annual seasonal flu protection against pediatric respiratory illness',
                        detailsAr: 'تحديث وطني ٢٠٢٦: جرعة سنوية تقي الطفل قبيل مرحلة ما قبل المدرسة ورياض الأطفال ودور الحضانة.',
                        detailsEn: '2026 national schedule update: annual seasonal immunization protecting nursery/pre-K children.',
                        isNew2026: true
                      }
                    ]
                  },
                  {
                    ageAr: 'عند عمر 4 سنوات',
                    ageEn: 'At 4 Years',
                    color: 'violet',
                    items: [
                      {
                        id: 'om-y4-varicella2',
                        nameAr: 'لقاح الجدري المائي الجرعة الثانية (Varicella 2nd Dose)',
                        nameEn: 'Varicella (Chickenpox) 2nd Dose (2026)',
                        diseasesAr: 'استكمال مناعة الجدري المائي (العنقز) ومنع انتشاره في البيئة المدرسية',
                        diseasesEn: 'Complete Varicella protection securing long-term school-entry immunity',
                        detailsAr: 'تحديث وطني تاريخي ٢٠٢٦: الجرعة الثانية والمتممة لضمان حماية الطفل الدائمة قبل الدخول المدرسي.',
                        detailsEn: 'Key 2026 milestone: second dose completing chickenpox immunity prior to primary school.',
                        isNew2026: true
                      },
                      {
                        id: 'om-y4-flu',
                        nameAr: 'لقاح الإنفلونزا الموسمية (Seasonal Influenza)',
                        nameEn: 'Seasonal Influenza Vaccine (4 Years Dose)',
                        diseasesAr: 'الوقاية السنوية من سلالات الإنفلونزا المنتشرة ونزلات البرد الحادة ومضاعفات الصدر',
                        diseasesEn: 'Annual seasonal influenza coverage for preschool-aged children',
                        detailsAr: 'تحديث وطني ٢٠٢٦: جرعة الإنفلونزا السنوية في عمر ٤ سنوات لتأمين بيئة مدرسية صحية.',
                        detailsEn: '2026 national schedule update: annual seasonal flu vaccination protecting school starters.',
                        isNew2026: true
                      }
                    ]
                  }
                ].map((group) => {
                  const allTaken = group.items.every(v => !!checkedOmaniVaccines[v.id]);
                  const someTaken = group.items.some(v => !!checkedOmaniVaccines[v.id]);
                  return (
                    <div 
                      key={group.ageEn}
                      className={`relative border rounded-3xl p-5 sm:p-6 hover:shadow-xs transition-all flex flex-col space-y-4 ${
                        allTaken 
                          ? 'border-emerald-300 bg-emerald-50/20 dark:bg-emerald-950/40 shadow-2xs' 
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#162222] hover:border-slate-300 shadow-2xs'
                      }`}
                    >
                      {/* Age Label Header */}
                      <div className="flex justify-between items-center bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-3 rounded-2xl">
                        <div className="flex items-center gap-2.5">
                          <span className={`w-3 h-3 rounded-full shrink-0 ${
                            group.color === 'rose' ? 'bg-rose-500 dark:bg-rose-950/40' :
                            group.color === 'teal' ? 'bg-teal-500 dark:bg-teal-950/50' :
                            group.color === 'sky' ? 'bg-teal-700' :
                            group.color === 'indigo' ? 'bg-teal-700' :
                            group.color === 'amber' ? 'bg-amber-500 dark:bg-amber-950/40' :
                            group.color === 'purple' ? 'bg-amber-700' :
                            group.color === 'orange' ? 'bg-orange-500' :
                            group.color === 'blue' ? 'bg-teal-700' :
                            group.color === 'fuchsia' ? 'bg-amber-700' :
                            group.color === 'emerald' ? 'bg-emerald-500 dark:bg-emerald-950/40' :
                            'bg-teal-700'
                          }`} />
                          <h4 className="font-display font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                            {language === 'en' ? group.ageEn : group.ageAr}
                          </h4>
                        </div>
                        
                        <div>
                          {allTaken ? (
                            <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full font-black bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center gap-1 shadow-2xs">
                              <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                              {language === 'en' ? 'Completed' : 'مكتمل بالكامل 🌟'}
                            </span>
                          ) : someTaken ? (
                            <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full font-black bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-900/60">
                              {language === 'en' ? 'In Progress' : 'مستلم جزئياً ⏳'}
                            </span>
                          ) : (
                            <span className="text-[10px] sm:text-xs px-3 py-1 rounded-full font-bold bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                              {language === 'en' ? 'Pending' : 'قيد الانتظار'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Vaccines within this age group */}
                      <div className="space-y-3.5">
                        {group.items.map((v) => {
                          const isTaken = !!checkedOmaniVaccines[v.id];
                          const hasNew2026Badge = (v as any).isNew2026;
                          return (
                            <div 
                              key={v.id}
                              onClick={() => toggleOmaniVaccine(v.id)}
                              className={`flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer select-none ${
                                isTaken 
                                  ? 'bg-emerald-50/30 dark:bg-emerald-950/40 border-emerald-300 text-slate-500 dark:text-slate-400' 
                                  : hasNew2026Badge
                                    ? 'bg-gradient-to-r from-amber-50/40 via-white to-white border-amber-300/80 hover:border-amber-400 hover:shadow-2xs'
                                    : 'bg-white dark:bg-[#162222] border-slate-200 dark:border-slate-800 hover:bg-slate-50/60 hover:border-slate-300 hover:shadow-2xs'
                              }`}
                            >
                              <div className="flex-none mt-1">
                                {isTaken ? (
                                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 fill-emerald-100 text-emerald-600 dark:text-emerald-300 shrink-0" />
                                ) : (
                                  <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg border-2 border-slate-300 dark:border-slate-800 block bg-white dark:bg-[#162222] hover:border-emerald-500 transition-colors shrink-0"></span>
                                )}
                              </div>

                              <div className="space-y-1.5 flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h5 className={`text-xs sm:text-sm font-black leading-snug ${isTaken ? 'line-through text-slate-400 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                                    {language === 'en' ? v.nameEn : v.nameAr}
                                  </h5>
                                  {hasNew2026Badge && (
                                    <span className="text-[9px] sm:text-[10px] bg-amber-500 dark:bg-amber-950/40 text-white font-extrabold px-2 py-0.5 rounded-md shadow-2xs inline-flex items-center gap-1">
                                      <span>🌟</span>
                                      <span>{language === 'en' ? '2026 National Update' : 'تحديث جديد ٢٠٢٦'}</span>
                                    </span>
                                  )}
                                </div>
                                
                                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                  <strong className="text-slate-800 dark:text-slate-100 font-bold">{language === 'en' ? 'Target Pathogens: ' : 'الأمراض الواقية: '}</strong> 
                                  {language === 'en' ? v.diseasesEn : v.diseasesAr}
                                </p>
                                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                                  <strong className="text-slate-700 dark:text-slate-200 font-medium">{language === 'en' ? 'Method: ' : 'طريقة الإعطاء: '}</strong> 
                                  {language === 'en' ? v.detailsEn : v.detailsAr}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {pinkCardActiveTab === 'growth' && (
            <div className="space-y-6">
              {/* Color classification blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    color: 'emerald',
                    zoneAr: 'المنطقة الخضراء',
                    zoneEn: 'Green Zone (Normal Range)',
                    titleAr: 'معدل طبيعي مستقر',
                    titleEn: 'Optimal Healthy Growth',
                    pAr: 'دليل رسمي ريادي على نمو طفلك بمعدل صحي مثالي وسليم، ويستدعي الثناء والاستمرار على غذائه المعتاد.',
                    pEn: 'Indicates the infant lies in a completely safe, balanced physical development zone.'
                  },
                  {
                    color: 'amber',
                    zoneAr: 'المنطقة البرتقالية',
                    zoneEn: 'Orange Zone (Moderate)',
                    titleAr: 'هزال متوسط ومتابعة',
                    titleEn: 'Moderate Wasting Alert',
                    pAr: 'يعني أن الطفل يقع في نطاق هزال متوسط، ويتطلب مراجعة إضافية من الأم للتغذية والاعتماد على نصائح الغذاء الصحي.',
                    pEn: 'Signals moderate underweight. Demands dietary reviews and increased nutritional density care.'
                  },
                  {
                    color: 'rose',
                    zoneAr: 'المنطقة الحمراء',
                    zoneEn: 'Red Zone (Severe)',
                    titleAr: 'هزال شديد (خطورة عالية ⚠️)',
                    titleEn: 'Severe Wasting (Critical ⚠️)',
                    pAr: 'مرحلة خطرة تستلزم عناية واهتماماً فائقين ونقل فوري للمراجعة الطبية ووضع خطة مكثفة لتغيير الغذاء ورصد المشاكل العضوية.',
                    pEn: 'Critical acute wasting risk. Demands rapid multi-disorder scans and a structured clinical treatment regimen.'
                  },
                  {
                    color: 'pink',
                    zoneAr: 'المنطقة الوردية',
                    zoneEn: 'Pink Zone (Obesity)',
                    titleAr: 'زيادة وزن وسمنة مفرطة',
                    titleEn: 'Obesity & Overweight',
                    pAr: 'تدل على سمنة تتطلب متابعة منتظمة وبدقة في عيادات التغذية لتفادي الإصابة بالسكري وباقي مضاعفات الطفولة مستقبلاً.',
                    pEn: 'Exceeding standards. Requires scheduled pediatric diet plans to prevent early pediatric diabetes.'
                  }
                ].map((zone, idx) => (
                  <div key={idx} className={`border border-slate-100 dark:border-slate-800 p-4.5 rounded-3xl space-y-2.5 shadow-2xs ${
                    zone.color === 'emerald' ? 'bg-emerald-50/20 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-300' :
                    zone.color === 'amber' ? 'bg-amber-50/20 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-300' :
                    zone.color === 'rose' ? 'bg-rose-50/20 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200' :
                    'bg-amber-50/15 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-300'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                        zone.color === 'emerald' ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300' :
                        zone.color === 'amber' ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300' :
                        zone.color === 'rose' ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200' :
                        'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300'
                      }`}>
                        {language === 'en' ? zone.zoneEn : zone.zoneAr}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h5 className="text-xs sm:text-sm font-black">{language === 'en' ? zone.titleEn : zone.titleAr}</h5>
                      <p className="text-[11px] leading-relaxed font-light">{language === 'en' ? zone.pEn : zone.pAr}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Physical examinations info (Eyes, Heart, Hips, Head) */}
              <div className="bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-1.5 border-b border-slate-200/50 pb-3">
                  <Stethoscope className="w-5 h-5 text-slate-700 dark:text-slate-200 shrink-0" />
                  <h4 className="font-display font-extrabold text-[12px] sm:text-sm text-slate-800 dark:text-slate-100 uppercase">
                    {language === 'en' ? 'Critical Routine Clinical Checkups' : 'تفاصيل الفحص الطبي الدوري المطلوب بالكتيب'}
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      id: 'eye_check',
                      titleAr: 'فحص عيني الرضيع وحواسه',
                      titleEn: 'Visual & Sensory Tests',
                      descAr: 'للتحقق التام والكامل من سلامة نظر الطفل واستقامة محاور العين وعدم وجود أي عوارض للحول أو انسداد القنوات الروتينية.',
                      descEn: 'Meticulous checkups ensuring correct optical alignment and absence of any structural eye anomalies.'
                    },
                    {
                      id: 'heart_check',
                      titleAr: 'فحص دقات ونشاط القلب والصدر',
                      titleEn: 'Cardiovascular Assessment',
                      descAr: 'يستمع الطبيب عبر السماعة لنغمة دقات القلب للتحقق من سلامة الأوعية الدموية وعدم وجود أي أصوات ترفيقية خلقية لتفادي أمراض الشرايين.',
                      descEn: 'Meticulous auscultation checking rhythmic heartbeat parameters and ruling out congenital murmur symptoms.'
                    },
                    {
                      id: 'hip_check',
                      titleAr: 'فحص مفصل ورك الرضيع (تفادي الخلع)',
                      titleEn: 'Hip Joint Check (DDH Screening)',
                      descAr: 'يتم دورياً تحريك مفاصل الحوض لضمان خلو الطفل من خلع الوركين الخلقي أو وجود أي قصور في تماثل الأطراف وحركتها الدائرية.',
                      descEn: 'Critical screening for Developmental Dysplasia of the Hip (DDH), keeping pelvic rotation optimal.'
                    },
                    {
                      id: 'head_check',
                      titleAr: 'رسم وقياس محيط الرأس ونمو الدماغ',
                      titleEn: 'Head Circumference & Brain Metric',
                      descAr: 'رسم البيانات على المنحنى للتأكد المطلق من نمو الدماغ والجمجمة بصورة طبيعية وسريعة بالشهور الأولى دون زيادة أو نقصان غير مفسر.',
                      descEn: 'Tracks cranial growth index precisely, establishing normal cerebral development.'
                    },
                    {
                      id: 'length_age',
                      titleAr: 'منحنى طول الطفل لعمره (طرد التقزم)',
                      titleEn: 'Length-for-Age Stunting Screen',
                      descAr: 'يُوظف للتأكد من عدم وجود أي حالات توقف للنمو الطولي أو الكشف المبكر والقطعي لحالات التقزم الوراثي بذكاء وسهولة.',
                      descEn: 'Early diagnosis checks ensuring normal structural growth velocity and eliminating stunting risks.'
                    }
                  ].map((exam, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#162222] border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex items-start gap-3 shadow-2xs">
                      <div className="p-2 bg-rose-50 dark:bg-rose-950/40 text-rose-500 rounded-xl shrink-0">
                        <span className="text-[10px] sm:text-xs font-black font-sans">0{idx+1}</span>
                      </div>
                      <div className="space-y-0.5 pointer-events-none">
                        <h5 className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-100">{language === 'en' ? exam.titleEn : exam.titleAr}</h5>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-light">{language === 'en' ? exam.descEn : exam.descAr}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {pinkCardActiveTab === 'autism_screening' && (
            <div className="space-y-6">
              <AutismScreeningSection language={language} isRtl={isRtl} />
            </div>
          )}
        </motion.div>
      


        {/* INTERACTIVE OMAN MOH CLINICAL IMMUNIZATION BROCHURE WIDGET (أطفالنا أمانة - دليل تساؤلات وحقائق التطعيم) */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-6">
          
          <div className="bg-gradient-to-br from-teal-50/60 dark:from-teal-950/40 dark:to-[#162222] to-emerald-50/30 rounded-3xl p-5 sm:p-6 border border-teal-100/50 dark:border-teal-900">
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isRtl ? 'text-end' : 'text-start'}`}>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-3 py-1 rounded-md uppercase tracking-wide">
                    {language === 'en' ? 'National Health Educational Brochure' : 'النشرة التثقيفية الصحية الوطنية المعتمدة'}
                  </span>
                  <span className="text-[10px] text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 font-bold px-2 py-1 rounded-md">
                    #أطفالنا_أمانة
                  </span>
                </div>
                <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100 flex items-center gap-1.5 mt-1">
                  <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-300 shrink-0" />
                  {language === 'en' ? 'Immunizations: Questions & Facts Guide' : 'تحصين الأطفال: دليل تساؤلات وحقائق اللقاحات'}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl font-light">
                  {language === 'en' 
                    ? 'Explore certified clinical information on vaccine safety, temporary delay factors, absolute contraindications, and normal physical symptoms.'
                    : 'استكشفي المضمون الطبي المعتمد في الأدلة الإرشادية الوطنية حول أمان اللقاحات، مواضع التأجيل المؤقت، موانع استلام التطعيم الجينية والسريرية، وتفسير الأعراض المصاحبة.'}
                </p>
              </div>

              {/* High impact stat from page 2 */}
              <div className="bg-white dark:bg-[#162222] border border-emerald-100 dark:border-emerald-900/60 p-3 rounded-2xl flex items-center gap-3 shadow-2xs hover:shadow-2xs transition-shadow shrink-0">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 flex items-center justify-center font-bold font-mono text-sm">
                  3M
                </div>
                <div className="text-[10px] space-y-0.5 leading-tight">
                  <strong className="text-slate-800 dark:text-slate-100 font-bold block">{language === 'en' ? 'Saved Lives Annually' : 'إنقاذ أرواح الأطفال'}</strong>
                  <span className="text-slate-400 dark:text-slate-400 block font-light">{language === 'en' ? 'Vaccines preserve 2 to 3M lives' : 'التحصين ينقذ ٢ - ٣ ملايين طفل سنوياً'}</span>
                </div>
              </div>
            </div>

            {/* Newsletter navigation tabs */}
            <div className="flex bg-slate-100/80 dark:bg-slate-800/70 p-1 rounded-2xl border border-slate-200/40 overflow-x-auto select-none gap-1 scrollbar-none mt-5">
              {[
                { key: 'safety', titleAr: 'تعريف وأمان اللقاح', titleEn: 'Safety & Definition' },
                { key: 'postponement', titleAr: 'حالات تأجيل اللقاح', titleEn: 'Postponement Factors' },
                { key: 'contraindications', titleAr: 'موانع أخذ اللقاح', titleEn: 'Contraindications' },
                { key: 'side-effects', titleAr: 'الأعراض الجانبية', titleEn: 'Expected Side Effects' }
              ].map(subTab => (
                <button
                  key={subTab.key}
                  onClick={() => setVaccineActiveInfoTab(subTab.key as any)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all cursor-pointer text-center whitespace-nowrap ${
                    vaccineActiveInfoTab === subTab.key
                      ? 'bg-white dark:bg-[#162222] text-emerald-800 dark:text-emerald-300 shadow-2xs'
                      : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
                  }`}
                >
                  {language === 'en' ? subTab.titleEn : subTab.titleAr}
                </button>
              ))}
            </div>

            {/* Interactive Tab Content Display */}
            <div className="mt-5 bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs">
              
              {/* SUBTAB 1: Safety & Definition */}
              {vaccineActiveInfoTab === 'safety' && (
                <motion.div
                  key="brochure-safety"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 text-xs font-light text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <div className="flex items-start gap-3">
                    <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5">
                      <Shield className="w-5 h-5" />
                    </span>
                    <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                      <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                        {language === 'en' ? 'What are Vaccines & are they completely safe?' : 'ما هي اللقاحات؟ وهل هي آمنة لفلذات أكبادنا؟'}
                      </h5>
                      <p>
                        {language === 'en'
                          ? 'Vaccines are biological doses crafted according to the highest global safety metrics. They contain products that stimulate the body\'s natural defenses (immune system) to prepare and train them to fight severe infections efficiently.'
                          : 'اللقاحات هي جرعات من منتجات طبية آمنة ومطورة بكفاءة وفقاً لأقصى معايير السلامة العالمية، تعطى للأطفال لحمايتهم بنسب كاملة من الأمراض الخطيرة الفتاكة. وتعمل فسيولوجياً على تحفيز وتدريب الدفاعات الطبيعية (الجهاز المناعي) في أجسامهم؛ لتهيئها لمكافحة الأمراض والعدوى بفاعلية قصوى.'}
                      </p>
                      <p className="bg-emerald-50/40 dark:bg-emerald-950/40 p-3 rounded-xl border border-emerald-100/50 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-300 font-normal">
                        🛡️ {language === 'en' ? 'Under Omani Child Law Article 19: Immunization is an absolute legal right of Omani children.' : 'المادة (١٩) من قانون الطفل العُماني: يُعد التطعيم والتحصين حقاً أصيلاً ومقدساً من حقوق طفلك بالدولة لتعزيز خط عافيته ووقايته من الأوبئة، ويتعيّن على أولياء الأمور الالتزام بالمواعيد الرسمية.'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* SUBTAB 2: Postponement Conditions */}
              {vaccineActiveInfoTab === 'postponement' && (
                <motion.div
                  key="brochure-postponement"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <span className="text-[10px] bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-extrabold px-2.5 py-0.5 rounded-md inline-block">
                      {language === 'en' ? 'Temporary Delays Only' : 'تأجيل مؤقت وليس منعاً'}
                    </span>
                    <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                      {language === 'en' ? 'When should you temporarily postpone child vaccination?' : 'متى يستدعي الأمر الطبي تأجيل استلام التحصين؟'}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-light">
                      {language === 'en'
                        ? 'Under certain metabolic or inflammatory stresses, your pediatrician will recommend postponing the vaccine appointment until recovery:'
                        : 'في بعض الحالات الطارئة، ينصح الأطباء بتأجيل موعد التطعيم مؤقتاً لفسح المجال لتعافي الجسم، ثم تلتزم الأسرة بجدولة الزيارة للمركز الصحي فوراً بعد زوال الأعراض:'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {[
                      {
                        titleAr: "ارتفاع درجة الحرارة",
                        titleEn: "High Fever",
                        descAr: "عند معانقة جسد طفلك حرارة عالية تزيد عن الحدود الطبيعية المعهودة.",
                        descEn: "When the infant suffers a significantly elevated temperature before the appointment."
                      },
                      {
                        titleAr: "الإصابة بمرض حاد",
                        titleEn: "Acute Severe Illness",
                        descAr: "النزلات والوعكات الصحّية الشديدة التي تتطلب كفاءة الجسم للتعافي الفوري.",
                        descEn: "Severe acute infections or major active physiological illnesses."
                      },
                      {
                        titleAr: "العلاجات المثبطة للمناعة",
                        titleEn: "Immunosuppressive Therapy",
                        descAr: "تلقي الطفل لعلاجات كيميائية أو إشعاعية تعيق مؤقتاً كفاءة خلايا المناعة لديه.",
                        descEn: "When the child is clinically undergoing active chemotherapy or radiotherapy cycles."
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-amber-50/20 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60 p-3.5 rounded-xl space-y-1 text-center">
                        <span className="text-[11px] font-black text-amber-800 dark:text-amber-300 block">
                          {language === 'en' ? item.titleEn : item.titleAr}
                        </span>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal font-light">
                          {language === 'en' ? item.descEn : item.descAr}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* SUBTAB 3: Absolute Contraindications */}
              {vaccineActiveInfoTab === 'contraindications' && (
                <motion.div
                  key="brochure-contraindications"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <span className="text-[10px] bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-extrabold px-2.5 py-0.5 rounded-md inline-block">
                      {language === 'en' ? 'Clinical Absolute Contraindications' : 'موانع حقيقية تمنع أخذ اللقاح وتستدعي استشارة الطبيب فورا'}
                    </span>
                    <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                      {language === 'en' ? 'When is vaccine administration prohibited?' : 'ما هي الموانع الحقيقية التي تمنع قطعيّاً إعطاء اللقاح للطفل في الحال؟'}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-light">
                      {language === 'en'
                        ? 'These are strict clinical conditions where specific standard vaccines should not be given due to potential risks, requiring custom-tailored medical actions:'
                        : 'هذه الحالات تُعد موانع طبية حقيقية وصارمة تمنع أخذ اللقاح وتتطلب من الكادر الطبي الكف الفوري ودراسة البدائل الحيوية المصممة خصيصاً لحماية الطفل:'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                         titleAr: "حساسية شديدة من تحصين سابق",
                         titleEn: "Severe Allergy to Prior Dose",
                         descAr: "حدوث ردة فعل تحسسية مفرطة وشديدة بعد استلام جرعة تحصين سابقة لوليدكِ.",
                         descEn: "Experiencing an anaphylactic or intense systemic alert reaction from a previous dose of the same vaccine."
                      },
                      {
                         titleAr: "حساسية لمكونات اللقاح",
                         titleEn: "Severe Allergenic Component Reaction",
                         descAr: "حساسية حادة ومثبتة سريرياً لأحد المركبات العضوية أو الإضافية المكونة للقاح نفسه.",
                         descEn: "Known severe clinical allergic reactions directly tied to any auxiliary elements inside the vaccine."
                      },
                      {
                         titleAr: "أعطال وأمراض نقص المناعة",
                         titleEn: "Immunodeficiency Diseases",
                         descAr: "مواليد يعانون من متلازمات نقص المناعة الخلوية الوراثية أو المكتسبة المنهكة للخط الدفاعي.",
                         descEn: "Infants suffering from severe heritable or pathological immunodeficiency conditions or syndromes."
                      },
                      {
                         titleAr: "اضطرابات عصبية نشطة كالتشنجات والصرع",
                         titleEn: "Active Neurological / Seizure Disorders",
                         descAr: "تضرر الرضيع بأمراض عصبية نشطة غير مستقرة مثل التشنجات المتكررة والصرع النشط غير المعالج.",
                         descEn: "Children exhibiting dynamic unstable neurological patterns or uncontrolled pediatric epilepsy/seizures."
                      }
                    ].map((item, idx) => (
                      <div key={idx} className={`flex gap-3 items-start bg-rose-50/20 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 p-3.5 rounded-xl ${isRtl ? 'text-end' : 'text-start'}`}>
                        <span className="p-1 px-2.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 font-mono text-xs font-black shrink-0 mt-0.5">
                          !
                        </span>
                        <div className="space-y-0.5">
                          <strong className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                            {language === 'en' ? item.titleEn : item.titleAr}
                          </strong>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-light leading-snug">
                            {language === 'en' ? item.descEn : item.descAr}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* SUBTAB 4: Side Effects */}
              {vaccineActiveInfoTab === 'side-effects' && (
                <motion.div
                  key="brochure-side-effects"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <span className="text-[10px] bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 font-extrabold px-2.5 py-0.5 rounded-md inline-block">
                      {language === 'en' ? 'Normal Physical Reactions' : 'تفاعل طبيعي آمن للجسد'}
                    </span>
                    <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                      {language === 'en' ? 'Does showing mild side effects mean vaccines are unsafe?' : 'هل ظهور أعراض بعد التطعيم يعني أن التطعيم غير آمن للطفل؟'}
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-light">
                      {language === 'en'
                        ? 'Absolutely not! Post-vaccine reactions signify that your child\'s defense system is actively building protective shields and antibodies. Standard mild side effects include:'
                        : 'بالتأكيد لا! هذه الأعراض البسيطة والمؤقتة هي دليل صحي رائد يدل على أن جهاز طفلك المناعي يستثار بنجاح ويبني الدروع والأجسام المضادة الواقية لتأمين سلامته وطول عمره. وتزول بلا أثر:'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                    {[
                      { ar: "ارتفاع بسيط بالحرارة", en: "Mild Fever" },
                      { ar: "صداع وتوتر طفيف", en: "Headache / Fussiness" },
                      { ar: "ألم بالمفاصل والعضلات", en: "Muscle & Joint Pain" },
                      { ar: "ألم واحمرار موضع الإبرة", en: "Injection Site Redness" },
                      { ar: "طفح جلدي عابر", en: "Transient Skin Rash" }
                    ].map((eff, index) => (
                      <div key={index} className="bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-center space-y-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-950/40 inline-block" />
                        <strong className="text-[10px] sm:text-[11px] font-black text-slate-800 dark:text-slate-100 block leading-tight">
                          {language === 'en' ? eff.en : eff.ar}
                        </strong>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* WHO GROWTH CHARTS LINK CARD (Replaced legacy linear math in Phase 1) */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-teal-200 dark:border-teal-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="growth-tracker-widget">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#095c5c] dark:text-teal-300" />
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              {language === 'en' ? 'WHO Child Growth Standards (0–60 Months)' : 'منحنيات النمو القياسية لمنظمة الصحة العالمية (WHO)'}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {language === 'en'
              ? 'Plot weight, length/height, head circumference, and BMI on official WHO LMS curves with automatic preterm corrected age.'
              : 'تابعي الوزن والطول ومحيط الرأس ومؤشر الكتلة على منحنيات منظمة الصحة العالمية الرسمية مع مراعاة العمر المصحح للخدج.'}
          </p>
        </div>
        <Link
          to="/tools/growth"
          className="shrink-0 px-5 py-3 rounded-2xl bg-[#095c5c] hover:bg-[#063f3f] text-white font-bold text-sm text-center transition-colors"
        >
          {language === 'en' ? 'Open WHO Growth Tool' : 'فتح أداة منحنى النمو'}
        </Link>
      </section>

      {/* SAFE FEVER DOSE CALCULATOR LINK CARD (Replaced legacy fixed-concentration estimator in Phase 1) */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-teal-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
            {language === 'en' ? 'Safe Pediatric Fever Dose Calculator' : 'حاسبة جرعة خافض الحرارة الآمنة'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {language === 'en'
              ? 'Includes age safety checks (< 3m urgent assessment, < 6m no ibuprofen), exact bottle strength verification, syringe guide, and dose logging.'
              : 'تتحقق من العمر والوزن وتركيز العبوة بالضبط (١٢٠ ملغ، ٢٥٠ ملغ، أو القطرات) مع رسم السرنجة وسجل مواعيد الجرعات.'}
          </p>
        </div>
        <Link
          to="/tools/fever-dose"
          className="shrink-0 px-5 py-3 rounded-2xl bg-[#cc843c] hover:bg-[#a86829] text-white font-bold text-sm text-center transition-colors"
        >
          {language === 'en' ? 'Open Safe Dose Tool' : 'فتح حاسبة الجرعة الآمنة'}
        </Link>
      </section>

      {/* EMERGENCY INFANT ILLS FAQ */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-5">
        <div className="text-start">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
            {language === 'en' ? 'Clinical Gestational Common Illnesses & Symptoms' : 'دليل الحالات الصحية الشائعة ومخارج الطوارئ للرضيع'}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            {language === 'en' ? 'At-home guidelines teaching mothers how to manage infant colic, reflux, or teething soreness safely.' : 'تفريغ طبي ميسر لحماية الأمهات الجدد من الارتباك وملاحظة أعراض التسنين، والارتجاع والتهابات البطن'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {babyEmergencyConditions.map((cond, idx) => (
            <div 
              key={idx} 
              className={`bg-slate-50/50 dark:bg-[#0f1717] hover:bg-white border border-slate-100 dark:border-slate-800 rounded-3xl p-5 hover:border-emerald-200 transition-all duration-350 flex flex-col justify-between ${isRtl ? 'text-end' : 'text-start'}`}
            >
              <div className="space-y-3">
                <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full inline-block">
                  {language === 'en' ? 'Home Companion Care' : 'دليل توعير الأم'}
                </span>
                <h4 className="font-display font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-100 block">{cond.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">{cond.desc}</p>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mt-4 space-y-1.5 text-start">
                <span className="text-[10px] text-emerald-600 dark:text-emerald-300 font-bold block">{language === 'en' ? 'At-Home Prevention Guidelines:' : 'إجراء الوقاية المنزلي الصحي:'}</span>
                {cond.tips.map((tip, tIdx) => (
                  <p key={tIdx} className="text-[11px] text-slate-600 dark:text-slate-300 leading-normal font-normal">
                    • {tip}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MILESTONES TRACKER */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-start">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
            {language === 'en' ? 'Child Developmental Milestones Tracking Index' : 'تطور مهارات الطفل الحركية واللغوية والاجتماعية بمحطاتها'}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            {language === 'en' ? 'Standard clinical trackers ensuring healthy motor, linguistic and social progress during the first year.' : 'علامات الاستحقاق لتأكيد سلامة المفاصل البنائية والسمع والتمييز طيلة أول عام بالصورة الكاملة'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEVELOPMENTAL_MILESTONES.map((mile, idx) => {
            const translatedMl = getMilestoneText(idx, mile);
            return (
              <div key={idx} className={`bg-slate-50/50 dark:bg-[#0f1717] p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-3.5 ${isRtl ? 'text-end' : 'text-start'}`}>
                <span className="text-xs bg-slate-900 text-white font-bold px-3 py-1 rounded-full inline-block">
                  {translatedMl.ageRange}
                </span>

                <div className="space-y-2">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    <strong className="text-emerald-700 dark:text-emerald-300 font-bold">{language === 'en' ? 'Motor Skills (Physical): ' : 'المهارات الحركية (Motor): '}</strong> {translatedMl.motor}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    <strong className="text-teal-700 dark:text-teal-300 font-bold">{language === 'en' ? 'Linguistic & Cognitive: ' : 'اللغوية وقدرة الفهم (Linguistic): '}</strong> {translatedMl.language}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    <strong className="text-amber-700 dark:text-amber-300 font-bold">{language === 'en' ? 'Social & Emotional: ' : 'التفاعل الاجتماعي (Social): '}</strong> {translatedMl.social}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FULL COVER LIGHTBOX MODAL */}
      {isCoverZoomed && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsCoverZoomed(false)}
        >
          <div 
            className="relative max-w-4xl w-full bg-white dark:bg-[#162222] rounded-3xl overflow-hidden shadow-2xl border border-white/20 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#0f1717]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-rose-500" />
                <h4 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'Child Health Record - Official Card (Pink Card)' : 'سجل صحة الطفل - البطاقة الوردية الرسمية المعتمدة'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsCoverZoomed(false)}
                className="p-2 rounded-xl text-slate-400 dark:text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 sm:p-6 flex items-center justify-center bg-slate-100/50 dark:bg-slate-800/70">
              <img
                src="/assets/images/pink_card_cover.jpeg"
                alt="Child Health Record Official Card"
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800"
              />
            </div>

            <div className="p-3.5 bg-white dark:bg-[#162222] border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
              {language === 'en'
                ? 'High-resolution official Child Health Record (Pink Card) - Sultanate of Oman'
                : 'الصورة الرسمية المعتمدة لسجل صحة الطفل (البطاقة الوردية) - سلطنة عمان'}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
