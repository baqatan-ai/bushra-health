/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  Brain, 
  AlertOctagon, 
  Smile, 
  Sparkles, 
  Users, 
  Compass, 
  Activity, 
  PhoneCall, 
  HelpCircle, 
  ChevronDown, 
  CheckCircle,
  HelpCircle as QuestionIcon,
  AlertTriangle,
  HeartHandshake
} from 'lucide-react';

interface Props {
  language: string;
  isRtl: boolean;
}

export default function MaternalMentalHealthSection({ language, isRtl }: Props) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activePhase, setActivePhase] = useState<'blues' | 'depression' | 'psychosis'>('blues');
  
  // Interactive Self-Assessment State
  const [answers, setAnswers] = useState<Record<number, number>>({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Common FAQS from the MOH Pamphlet
  const faqs = [
    {
      qAr: "هل من الممكن أن تصاب المرأة بالاكتئاب أثناء الحمل؟",
      qEn: "Can a woman suffer from depression during pregnancy?",
      aAr: "نعم وبكل تأكيد؛ لكن غالباً لا يتم تشخيصه وملاحظته لظن الناس بأنه تغير هرموني عابر. من الضروري جداً كشفه وعلاجه طيلة فترة الحمل لسلامتك وسلامة طفلك.",
      aEn: "Yes, absolutely; however, it is frequently underdiagnosed as people mistake it for transient hormone swings. Treating it prenatally is vital for safety."
    },
    {
      qAr: "هل تحدث المشاكل النفسية بعد الولادة بسبب ضعف في الشخصية؟",
      qEn: "Do postpartum mental health struggles indicate character weakness?",
      aAr: "كلا، عزيزتي الأم؛ حدوث المشاكل النفسية بعد الولادة ليس عيباً، أو نقصاً، أو ضعفاً في شخصيتكِ. بل يحدث بسبب مضاعفات الولادة المجهدة، التغيرات الهرمونية الحادة، وقلة النوم المتواصل والإنهاك البدني.",
      aEn: "No, dear mother; experiencing these struggles is never a sign of failure or weak character. It is triggered by birth stress, sharp hormone drops, sleep loss, and fatigue."
    },
    {
      qAr: "هل أدوية وعقاقير اكتئاب ما بعد الولادة آمنة مع الرضاعة الطبيعية؟",
      qEn: "Are postpartum antidepressant medications safe during breastfeeding?",
      aAr: "نعم، هناك فئات طبية وعقاقير آمنة تماماً ولا تشكل أي خطورة على صحة الأم المرضعة أو طفلكِ الرضيع، شرط استشارة الطبيب المختص وصرفها بمتابعته الدقيقة.",
      aEn: "Yes, there are safe certified classifications of antidepressants that do not compromise milk quality or baby well-being, strictly under specialist guidance."
    }
  ];

  // Postpartum Phases details
  const phases = {
    blues: {
      titleAr: "الكآبة النفاسية (Baby Blues)",
      titleEn: "Baby Blues",
      prevalenceAr: "تصيب حوالي ٥٠٪ من الأمهات الجدد (شائعة جداً وتعتبر طبيعية)",
      prevalenceEn: "Affects around 50% of new mothers (very common, considered normal)",
      durationAr: "تظهر في الأيام الأولى بعد الولادة وتختفي تلقائياً في غضون ١٠ أيام إلى أسبوعين.",
      durationEn: "Manifests early post-delivery and resolves on its own within 10 to 14 days.",
      symptomsAr: [
        "تقلبات مزاجية خفيفة وتوتر عابر",
        "نوبات بكاء مفاجئة دون سبب واضح",
        "قلق بسيط وصعوبة يسيرة في النوم",
        "شعور بالإرهاق الجسدي العام"
      ],
      symptomsEn: [
        "Mild transient mood shifts and anxiety",
        "Unprovoked crying spells",
        "Slight distress and mild insomnia",
        "Overall exhaust and physical tire"
      ],
      actionAr: "لا تطلب علاجاً طبياً أو أدوية؛ بل تحتاج الدعم والمساعدة المنزلية، والراحة، والنوم قدر الإمكان.",
      actionEn: "Does not require professional medication; requires social support, joint housework, and rest."
    },
    depression: {
      titleAr: "اكتئاب ما بعد الولادة (Postpartum Depression)",
      titleEn: "Postpartum Depression",
      prevalenceAr: "تصيب ١ من كل ٧ أمهات (حالة طبية شائعة تتطلب التشخيص والعلاج)",
      prevalenceEn: "Affects 1 in 7 mothers (a common medical condition requiring care)",
      durationAr: "تبدأ في الأسابيع الأولى، وقد تبدأ مبكراً أثناء الحمل، أو في أي وقت حتى بلوغ الطفل عامه الأول.",
      durationEn: "Starts in early postpartum weeks, can begin during pregnancy, or anytime in year one.",
      symptomsAr: [
        "حزن شديد ومستمر ويأس يسيطر على اليوم",
        "فقدان المتعة والسعادة بالأمور المحببة والطفل",
        "اضطرابات شديدة في المزاج والشهية والنوم",
        "صعوبة في الاعتناء بالنفس أو بالطفل الرضيع",
        "أفكار سلبية متكررة أو هواجس شديدة"
      ],
      symptomsEn: [
        "Constant bleak sadness and unyielding despair",
        "Loss of enjoyment of your environment or newborn",
        "Severe insomnia or constant fatigue shifts",
        "Difficulty tending to raw baby needs or self-hygiene",
        "Recurrent negative lines of thought or worry loops"
      ],
      actionAr: "هي حالة مرضية حقيقية تتطلب الاستشارة الطبية الفورية؛ والعلاج يشمل الدعم النفسي وأدوية آمنة.",
      actionEn: "Recognized health condition requesting clinical evaluation; treated with talk therapy and safe pills."
    },
    psychosis: {
      titleAr: "ذهان ما بعد الولادة (Postpartum Psychosis)",
      titleEn: "Postpartum Psychosis",
      prevalenceAr: "حالة نادرة جداً وخطيرة (تعتبر حالة طوارئ طبية حادة)",
      prevalenceEn: "Extremely rare and safe-guarding (requires immediate emergency intervention)",
      durationAr: "تظهر غالباً وبشكل حاد وعاصف في الأسبوع الأول بعد عملية الولادة مباشرة.",
      durationEn: "Frequently erupts with sudden severe alarm inside the first week following delivery.",
      symptomsAr: [
        "هلوسة بصرية أو سمعية أو معتقدات وهمية غريبة",
        "اضطراب شديد وفقدان كامل للإحساس بالزمان والمكان",
        "طاقة ونشاط مفرط وغير معتاد مع عدم الرغبة في النوم كلياً",
        "أفكار أو سلوكيات مهددة لحياة الأم أو طفلها"
      ],
      symptomsEn: [
        "Visual/auditory hallucinations or bizarre delusions",
        "Severe confusion and disorientation of time and place",
        "Hyperactive manic state, zero will to sleep",
        "Violent thoughts or unsafe actions toward baby or self"
      ],
      actionAr: "حالة طوارئ قصوى! تتطلب العلاج والمتابعة النفسية الفورية بالمستشفى وصرف العقاقير الطبية العاجلة.",
      actionEn: "Absolute safety alert! Demands urgent psychiatric emergency room evaluation and immediate hospitalization."
    }
  };

  // Self assessment template
  const assessmentQuestions = [
    { id: 1, textAr: "هل تشعرين بالتوتر الشديد، الخوف والذعر أو الضيق دون سبب حقيقي؟", textEn: "Do you experience tense feelings, sudden panic, or unprovoked worry?" },
    { id: 2, textAr: "هل واجهتِ صعوبة بالغة في النوم أو الأرق حتى عندما يكون طفلكِ نائماً وهادئاً؟", textEn: "Do you struggle with deep insomnia even while your baby is peacefully asleep?" },
    { id: 3, textAr: "هل فقدتِ القدرة على المتعة والضحك والشعور بالسعادة تجاه النشاطات اليومية؟", textEn: "Have you found yourself unable to laugh or feel joy in daily pleasantries?" },
    { id: 4, textAr: "هل تشعرين بالعزلة والرغبة في الابتعاد كلياً عن العائلة والزوج والصديقات؟", textEn: "Do you feel disconnected or run away from your spouse, family, and peers?" },
    { id: 5, textAr: "هل تداهمكِ أفكار صعبة وهواجس مقلقة حيال الاعتناء بجنينكِ أو إيذاء نفسكِ؟", textEn: "Do you get dark thoughts or persistent fears about child-tending or personal safety?" }
  ];

  const handleScoreChange = (qId: number, val: number) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const getAssessmentFeedback = () => {
    const valuesList = Object.values(answers) as number[];
    const total = valuesList.reduce((a, b) => a + b, 0);
    if (total <= 3) {
      return {
        score: total,
        levelAr: "طبيعي / كآبة نفاسية عابرة بسيطة",
        levelEn: "Normal Range / Mild Baby Blues",
        descAr: "مؤشراتكِ تقع في النطاق المطمئن. قد تمرين ببعض الإرهاق الطبيعي والتأقلم مع روتين طفلكِ الجديد. احرصي على أخذ قسط كاف من الراحة ونظمي نومكِ واستعيني بأسرتكِ للمساعدة.",
        descEn: "Your indicators sit inside reassuring limits. Adjusting to a newborn often presents normal physical fatigue. Please secure rest, delegate home task roles, and rest while your baby sleeps.",
        color: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60"
      };
    } else if (total <= 7) {
      return {
        score: total,
        levelAr: "معدل متوسط (مؤشرات اكتئاب أولية ملموسة)",
        levelEn: "Moderate Range (Early Depressive Signs)",
        descAr: "قد تمرين ببوادر اكتئابية أو صعوبات نفسية ملموسة. ننصحكِ بشدة بالحديث عما في صدركِ لشريك حياتكِ وعائلتكِ، وتنظيم زيارة روتينية لمركز الرعاية الصحية الأولية لاستشارتهم وتقييم الوضع.",
        descEn: "You may be encountering notable depressive signs. We highly encourage talking openly about your feelings with your husband/family, and visiting your local healthcare center for direct support.",
        color: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60"
      };
    } else {
      return {
        score: total,
        levelAr: "معدل مرتفع (أعراض اكتئاب واضحة تستدعي المراجعة)",
        levelEn: "High Range (Distinct Clinical Depression Signs)",
        descAr: "مؤشراتكِ تتطلب المتابعة الفورية والحديث مع الطبيبة المختصة بمركزكِ الصحي. لا تترددي أو تنتظري؛ فالاكتئاب حالة صحية شائعة جداً وعلاجها الطبي آمن ويسير بفضل الله، وسرعة رصدها تعيدكِ للتكامل في رعاية طفلكِ.",
        descEn: "Your score indicates a critical need for clinical consultation. Antidepressive indicators are highly treatable and clinical options are safe for breastfeeding. Please visit your primary healthcare unit immediately.",
        color: "text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60"
      };
    }
  };

  return (
    <div className="space-y-8 transition-opacity text-slate-800 dark:text-slate-100" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Visual Elegant Introduction Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-amber-500/10 via-white to-amber-500/5 border border-amber-100 dark:border-amber-900/60 flex flex-col md:flex-row gap-6 items-center shadow-2xs">
        <div className="p-4 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex-none scale-105">
          <Brain className="w-10 h-10" />
        </div>
        <div className="space-y-2 flex-1 text-center md:text-start">
          <h3 className="font-display font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight">
            {language === 'en' ? 'Maternal Psychosocial Wellness Guide' : 'دليل الصحة النفسية للمرأة أثناء الحمل وبعد الولادة'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-4xl leading-relaxed font-normal">
            {language === 'en'
              ? 'Pregnancy is a physical, emotional and psychological journey. Discover the difference between baby blues, clinical postpartum depression, and rare challenges. Educate yourself, use our self-score tool, and find support.'
              : 'رحلة الحمل والأمومة تجربة فريدة تحمل تغيرات جسدية ونفسية واسعة. تعرفي على طبيعة مشاعركِ، والفرق العلمي بين كآبة النفاس المؤقتة واكتئاب ما بعد الولادة، واحصلي على الإرشادات الوقائية لدعم استقراركِ وبناء طفلكِ.'}
          </p>
        </div>
      </div>

      {/* Primary 3-Phase Comparison (Interactive Tab Grid) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center">
          <h4 className="font-display font-bold text-base sm:text-lg flex items-center gap-2">
            <Heart className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            {language === 'en' ? 'The Three Postpartum Emotional Phases' : 'الحالات النفسية الثلاث بعد عملية الولادة'}
          </h4>
          <span className="text-[10px] sm:text-xs font-bold text-slate-400 dark:text-slate-400">
            {language === 'en' ? 'Click card headers to inspect clinical criteria' : 'اضغطي على العناوين لعرض كامل تفاصيل وبنود تشخيص الحالة'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 select-none">
          {/* Phase 1: Blues */}
          <button
            onClick={() => setActivePhase('blues')}
            className={`p-5 rounded-3xl border text-end transition-all cursor-pointer flex flex-col justify-between h-56 group ${
              activePhase === 'blues' 
                ? 'bg-amber-500 dark:bg-amber-950/40 text-white border-amber-500 shadow-lg shadow-amber-500/10 ring-4 ring-amber-500/10' 
                : 'bg-white dark:bg-[#162222] border-slate-100 dark:border-slate-800 hover:border-slate-200 hover:shadow-xs'
            }`}
          >
            <div className="w-full flex justify-between items-start gap-3">
              <span className={`p-2.5 rounded-2xl ${activePhase === 'blues' ? 'bg-white/10 text-white' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300'}`}>
                <Smile className="w-5 h-5" />
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${activePhase === 'blues' ? 'bg-white/20' : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'}`}>
                {language === 'en' ? 'Normal / 50% cases' : 'طبيعي ومؤقت / يزول لوحده'}
              </span>
            </div>
            <div className="w-full space-y-1.5 mt-2">
              <h5 className="font-display font-black text-sm sm:text-base">{language === 'en' ? '1. Baby Blues' : '١. الكآبة النفاسية الخفيفة'}</h5>
              <p className={`text-[11px] leading-relaxed font-normal ${activePhase === 'blues' ? 'text-white/80' : 'text-slate-400 dark:text-slate-400'}`}>
                {language === 'en' ? 'Simple moodiness fading inside 10 days due to fatigue and sleep drops.' : 'مشاعر حزن مؤقتة لا تتجاوز ١٠ أيام، تصيب نصف الأمهات الجدد بفعل التعب وهبوط الهرمونات.'}
              </p>
            </div>
          </button>

          {/* Phase 2: Depression */}
          <button
            onClick={() => setActivePhase('depression')}
            className={`p-5 rounded-3xl border text-end transition-all cursor-pointer flex flex-col justify-between h-56 group ${
              activePhase === 'depression' 
                ? 'bg-amber-700 text-white border-amber-700 shadow-lg shadow-amber-600/10 ring-4 ring-amber-600/10' 
                : 'bg-white dark:bg-[#162222] border-slate-100 dark:border-slate-800 hover:border-slate-200 hover:shadow-xs'
            }`}
          >
            <div className="w-full flex justify-between items-start gap-3">
              <span className={`p-2.5 rounded-2xl ${activePhase === 'depression' ? 'bg-white/10 text-white' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'}`}>
                <Brain className="w-5 h-5" />
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${activePhase === 'depression' ? 'bg-white/20' : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'}`}>
                {language === 'en' ? 'Requires treatment / 14%' : 'حالة طبية شائعة وصعبة'}
              </span>
            </div>
            <div className="w-full space-y-1.5 mt-2">
              <h5 className="font-display font-black text-sm sm:text-base">{language === 'en' ? '2. Postpartum Depression' : '٢. اكتئاب ما بعد الولادة'}</h5>
              <p className={`text-[11px] leading-relaxed font-normal ${activePhase === 'depression' ? 'text-white/80' : 'text-slate-400 dark:text-slate-400'}`}>
                {language === 'en' ? 'Intense clinical weight, grief, and detachment requiring expert guidance.' : 'مشاعر يأس عميقة تؤثر على نمو الطفل وعلاقتكِ به، تتطلب زيارة الطبيبة لطلب دعم رصين.'}
              </p>
            </div>
          </button>

          {/* Phase 3: Psychosis */}
          <button
            onClick={() => setActivePhase('psychosis')}
            className={`p-5 rounded-3xl border text-end transition-all cursor-pointer flex flex-col justify-between h-56 group ${
              activePhase === 'psychosis' 
                ? 'bg-rose-700 text-white border-rose-800 shadow-lg shadow-rose-700/10 ring-4 ring-rose-700/10' 
                : 'bg-white dark:bg-[#162222] border-slate-100 dark:border-slate-800 hover:border-slate-200 hover:shadow-xs'
            }`}
          >
            <div className="w-full flex justify-between items-start gap-3">
              <span className={`p-2.5 rounded-2xl ${activePhase === 'psychosis' ? 'bg-white/10 text-white' : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600'}`}>
                <AlertOctagon className="w-5 h-5" />
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${activePhase === 'psychosis' ? 'bg-white/20' : 'bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200'}`}>
                {language === 'en' ? 'Emergency medical alarm' : 'حالة حرجة / طوارئ عاجلة'}
              </span>
            </div>
            <div className="w-full space-y-1.5 mt-2">
              <h5 className="font-display font-black text-sm sm:text-base">{language === 'en' ? '3. Postpartum Psychosis' : '٣. ذهان ما بعد الولادة'}</h5>
              <p className={`text-[11px] leading-relaxed font-normal ${activePhase === 'psychosis' ? 'text-white/80' : 'text-slate-400 dark:text-slate-400'}`}>
                {language === 'en' ? 'Rare severe confusion, hallucination, or baby endangering thoughts.' : 'اضطراب حاد ونادر يصحبه هلوسة بصرية أو أوهام وهواجس مقلقة للغاية، يتطلب مستشفى طوارئ.'}
              </p>
            </div>
          </button>
        </div>

        {/* Selected Phase Detail Content Display Board */}
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-opacity">
          <div className="lg:col-span-8 space-y-4">
            <h5 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
              {language === 'en' ? phases[activePhase].titleEn : phases[activePhase].titleAr}
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-extrabold text-slate-400 dark:text-slate-400 tracking-wider block">
                  {language === 'en' ? 'Prevalence Rate' : 'معدل ونسبة الانتشار:'}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {language === 'en' ? phases[activePhase].prevalenceEn : phases[activePhase].prevalenceAr}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-extrabold text-slate-400 dark:text-slate-400 tracking-wider block">
                  {language === 'en' ? 'Onset and Duration' : 'فترة الظهور والمدة:'}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {language === 'en' ? phases[activePhase].durationEn : phases[activePhase].durationAr}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-extrabold text-amber-700 dark:text-amber-300 tracking-wider block">
                {language === 'en' ? 'Phase Symptoms' : 'أهم العلامات والأعراض الطبية:'}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-medium">
                {(language === 'en' ? phases[activePhase].symptomsEn : phases[activePhase].symptomsAr).map((sym, index) => (
                  <li key={index} className="flex gap-2 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-700 flex-none" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="lg:col-span-4 bg-white dark:bg-[#162222] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="p-1 px-2 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 text-[9px] uppercase font-extrabold rounded-md inline-block tracking-wider">
                {language === 'en' ? 'How to Cope with Postpartum Depression' : 'كيفية التعامل مع اكتئاب ما بعد الولادة'}
              </span>
              <p className="text-xs sm:text-sm leading-relaxed font-normal text-slate-600 dark:text-slate-300">
                {language === 'en' ? phases[activePhase].actionEn : phases[activePhase].actionAr}
              </p>
            </div>
            
            {activePhase === 'blues' && (
              <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Smile className="w-4 h-4 text-amber-500" />
                <span>{language === 'en' ? 'Self-limiting. Ensure plenty of sleep.' : 'يزول تلقائياً. تأكدي من الحصول على قسط وافر من الراحة.'}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EPDS Interactive Screening Survey Tool */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-b from-slate-50 dark:from-[#162222] dark:to-[#0f1717] to-white border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="space-y-1">
          <span className="text-[9px] uppercase font-extrabold text-brand-600 tracking-wider block">
            {language === 'en' ? 'Confidential Screening Survey' : 'أداة التقييم الذاتي السرية لسلامة مشاعركِ (مستوحاة من الأدوات المعتمده)'}
          </span>
          <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            {language === 'en' ? 'Interactive Postpartum Wellbeing Check' : 'افحصي مزاجكِ في أقل من دقيقة واحكمي بثقة'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
            {language === 'en'
              ? 'This is a brief screening aid. Read each question carefully and select your response over the past 7 days.'
              : 'هذا استبيان استرشادي غايته كتمان السرية وحث التوعية. اختاري الإجابة التي تصف حالتكِ بدقة خلال الـ 7 أيام الماضية:'}
          </p>
        </div>

        <div className="space-y-4">
          {assessmentQuestions.map((q) => (
            <div key={q.id} className="p-4 bg-white dark:bg-[#162222] rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                {q.id}. {language === 'en' ? q.textEn : q.textAr}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 select-none">
                {[
                  { value: 0, labelAr: "أبداً / لا أشعر", labelEn: "Not at all" },
                  { value: 1, labelAr: "نادراً / شعور يسير", labelEn: "Hardly ever" },
                  { value: 2, labelAr: "أحياناً / شعور واضح", labelEn: "Sometime" },
                  { value: 3, labelAr: "غالباً / شعور مستمر", labelEn: "Most of the time" }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      handleScoreChange(q.id, opt.value);
                      setSubmitted(false);
                    }}
                    className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                      answers[q.id] === opt.value
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-700 text-amber-700 dark:text-amber-300 font-bold shadow-xs'
                        : 'bg-slate-50/50 dark:bg-[#0f1717] border-slate-200 dark:border-slate-800 hover:bg-slate-100/60 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {language === 'en' ? opt.labelEn : opt.labelAr}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={() => setSubmitted(true)}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 transition-all text-white font-bold text-xs cursor-pointer shadow-xs"
          >
            {language === 'en' ? 'Calculate Score & View Advice' : 'احسبي النتيجة واعرضي الإرشادات الطبية'}
          </button>
          
          {submitted && (
            <button
              onClick={() => {
                setAnswers({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
                setSubmitted(false);
              }}
              className="text-xs font-bold text-slate-400 dark:text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {language === 'en' ? 'Reset Survey' : 'إعادة تعيين الأسئلة'}
            </button>
          )}
        </div>

        {submitted && (
          <div className={`p-5 rounded-3xl border space-y-3 transition-opacity ${getAssessmentFeedback().color}`}>
            <div className="flex justify-between items-center border-b border-current/10 pb-2">
              <span className="text-xs font-extrabold uppercase tracking-wide">
                {language === 'en' ? 'Screening Result Feedback' : 'نتيجة التقييم الذاتي المبدئية'}
              </span>
              <span className="font-display font-black text-xs sm:text-sm">
                {language === 'en' ? 'Sum Score: ' : 'مجموع النقاط: '} {getAssessmentFeedback().score} / 15
              </span>
            </div>
            <div className="space-y-1">
              <h5 className="font-bold text-xs sm:text-sm">
                {language === 'en' ? getAssessmentFeedback().levelEn : getAssessmentFeedback().levelAr}
              </h5>
              <p className="text-[11px] sm:text-xs leading-relaxed font-normal">
                {language === 'en' ? getAssessmentFeedback().descEn : getAssessmentFeedback().descAr}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Golden Coping Rules & Risk Factors Double Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        
        {/* Risk factors (Left 5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-linear-to-br from-slate-500/5 dark:from-[#162222] dark:to-[#0f1717] to-slate-200/10 border border-slate-100 dark:border-slate-800 flex flex-col justify-between gap-5 text-end">
          <div className="space-y-3">
            <h5 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />
              {language === 'en' ? 'Potential Risk Factors' : 'مسببات وعوامل خطر للاكتئاب النفسي'}
            </h5>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {language === 'en'
                ? 'These parameters elevate depression vulnerability. Awareness helps early tracking:'
                : 'أهم الأسباب الطبية والاجتماعية التي قد تزيد من احتمالية معاناة الأم من الاكتئاب وتكدر المزاج:'}
            </p>
            
            <ul className="space-y-2.5 text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 select-none">
              {[
                { ar: "وجود تاريخ مرضي للاكتئاب في عائلتكِ سابقاً", en: "Family psychiatric background of depression" },
                { ar: "تاريخ عاطفي سابق من القلق أو الاكتئاب للأم نفسها", en: "Prior personal maternal history of depression" },
                { ar: "ضعف الدعم المعنوي والاجتماعي والشعور بالعزلة", en: "Weak domestic and family support frameworks" },
                { ar: "الحمل غير المخطط له أو الأحمال المتلاحقة المتقاربة", en: "Unplanned or very closely spaced consecutive pregnancies" },
                { ar: "الخلافات الزوجية، المشاكل الأسرية والضغوطات المعيشية", en: "Spousal friction or general social life stresses" },
                { ar: "صعوبة رعاية الرضيع (بكاء مستمر، عسر النوم للولد)", en: "Newborn challenges like constant crying or sleep failure" },
                { ar: "نتائج ولادة مجهدة كعملية قيصرية طارئة ومفاجئة", en: "Difficult delivery complications or unexpected emergency C-sections" }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-2 items-start leading-normal">
                  <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 dark:text-slate-200 text-[9px] font-bold flex items-center justify-center flex-none mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{language === 'en' ? item.en : item.ar}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200/50 dark:border-amber-900/60 p-3 rounded-xl text-[10px] sm:text-xs text-amber-800 dark:text-amber-300 flex gap-1.5 items-start">
            <PhoneCall className="w-4 h-4 text-amber-500 flex-none" />
            <span>
              {language === 'en' 
                ? 'Seek health professional counsel early inside pregnancy to design a preemptive care blueprint.' 
                : 'مكاشفة طبيبتكِ في عيادة الحوامل في زياراتك الأولى للشفاء يمنحكم الوقت لبناء خطة رعاية استباقية.'}
            </span>
          </div>
        </div>

        {/* Daily Coping Golden Tips (Right 7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-linear-to-b from-amber-500/5 via-white to-white border border-amber-200/60 dark:border-amber-900/60 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-extrabold text-amber-700 dark:text-amber-300 tracking-wider block">
              {language === 'en' ? 'National Daily Wellness Guide' : 'الدليل الوطني الإرشادي - لرعاية وحماية أسرتكِ'}
            </span>
            <h5 className="font-display font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-amber-700 dark:text-amber-300" />
              {language === 'en' ? 'Steps to Enhance Support & Coping' : 'نصائح وقائية لتقليل التوتر واستقرار مشاعركِ'}
            </h5>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
              {language === 'en'
                ? 'Simple behavioral interventions proven to lower postpartum baby blues severity and facilitate quick mental recoveries:'
                : 'إليكِ نصائح عملية هامة لرفع الوعي والوقاية من المشاكل والضغوط النفسية:'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 select-none">
            {[
              { 
                icon: <Users className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "تجنبي العزلة والبعد الاجتماعي", 
                titleEn: "Avoid extreme isolation", 
                descAr: "احرصي على التواصل الدافئ مع الأهل، الزوج والصديقات المخلصات.", 
                descEn: "Share your daily loops with close peers, spouse, and supportive friends." 
              },
              { 
                icon: <Smile className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "بثي مشاعرك وعبري عن تعبكِ", 
                titleEn: "Express tired feelings", 
                descAr: "شاركي المقربين مخاوفكِ ولا تكبتي وجع الإرهاق أو الخوف لوحدكِ.", 
                descEn: "Discuss anxieties openly; never lock fatigue or distress inside your mind." 
              },
              { 
                icon: <HeartHandshake className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "اطلبي المساعدة في رعاية البيت", 
                titleEn: "Ask for domestic aid", 
                descAr: "تقاسمي أعباء تنظيف البيت والعناية بالرضيع مع شريك حياتك والأقارب للراحة.", 
                descEn: "Share cooking, chores, or infant hours with family for power-naps." 
              },
              { 
                icon: <Activity className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "المشي ٣٠ دقيقة يومياً والتأمل", 
                titleEn: "A 30-min walking walk", 
                descAr: "مارسي مهارات التنفس والسكينة أو المشي الخفيف بمكان معتدل وجميل.", 
                descEn: "Engage in mindfulness meditation and refreshing strolling formats." 
              },
              { 
                icon: <Compass className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "التغذية والمأكولات السليمة", 
                titleEn: "Healthy complete nutrition", 
                descAr: "احرصي على نظام غذائي غني ومتكامل وتجنبي المشروبات المنبهة (كالكافيين).", 
                descEn: "Focus on wholesome meals; stay away from heavy caffeine or stimulants." 
              },
              { 
                icon: <CheckCircle className="w-4 h-4 text-amber-700 dark:text-amber-300" />,
                titleAr: "الالتزام بزيارات الرعاية الدورية", 
                titleEn: "Postnatal care calendars", 
                descAr: "التزمي بمواعيد الأسبوعين والأربعين يوماً بمركزكِ الصحي للكشف والاطمئنان.", 
                descEn: "Attend your scheduled 2-week and 40-day postpartum clinics fully." 
              }
            ].map((tip, idx) => (
              <div key={idx} className="p-3 bg-slate-50/70 dark:bg-[#0f1717] hover:bg-slate-50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-slate-200 transition-colors flex gap-2.5 items-start">
                <span className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 flex-none mt-0.5">
                  {tip.icon}
                </span>
                <div className="space-y-0.5">
                  <h6 className="font-bold text-xs text-slate-800 dark:text-slate-100">
                    {language === 'en' ? tip.titleEn : tip.titleAr}
                  </h6>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-normal">
                    {language === 'en' ? tip.descEn : tip.descAr}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Immediate Clinical Consultation Warnings Box (Red Warning Alert) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60 flex gap-4 items-start shadow-2xs relative overflow-hidden">
        <div className="absolute top-0 end-0 w-32 h-32 bg-rose-200/10 rounded-full pointer-events-none transform translate-x-12 -translate-y-12" />
        
        <div className="p-3 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex-none scale-102 mt-0.5">
          <AlertOctagon className="w-6 h-6" />
        </div>
        
        <div className="space-y-1.5 flex-1 select-none">
          <h5 className="font-display font-extrabold text-sm text-rose-800 dark:text-rose-200 flex items-center gap-1.5">
            {language === 'en' ? 'Critical Protection Reminder' : 'ملاحظة طبية حتمية ووقائية'}
          </h5>
          <p className="font-display font-black text-rose-900 dark:text-rose-200 text-sm sm:text-base leading-snug">
            {language === 'en'
              ? 'If you feel intense symptoms of postpartum depression, DO NOT WAIT for your 2-week clinical schedule. Rush immediately to your closest care clinic!'
              : 'عندما تشعرين بأعراض وعوارض الاكتئاب، لا تنتظري موعد الأسبوعين وسارعي فوراً بزيارة أقرب مؤسسة صحية لطلب الاستشارة والمساعدة!'}
          </p>
          <p className="text-rose-700/85 text-[11px] sm:text-xs font-normal leading-relaxed">
            {language === 'en'
              ? 'Severe clinical depression is a treatable biological state. Delaying help may exacerbate symptoms, leading to self-harm or newborn neglect. Treatment is safe, early, and accessible across primary care centers.'
              : 'عزيزتي الأم: إن علاج ذبذبات الاكتئاب بسيط وميسر. التأخر في تلقي المساعدة قد يصل بالحالة لشدة تؤرّق ارتباطكِ بطفلكِ أو راودتكِ أفكار سيئة؛ عيادات الرعاية الأولية تضمن لكِ كامل السرية والدعم المجاني.'}
          </p>
        </div>
      </div>

    </div>
  );
}
