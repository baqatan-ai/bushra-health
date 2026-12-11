/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  PhoneCall, 
  Users, 
  Compass, 
  Activity, 
  Info,
  Calendar,
  Layers,
  Baby,
  FileText,
  Clock,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Trash2,
  Lock
} from 'lucide-react';

interface Props {
  language: string;
  isRtl: boolean;
}

interface SavedResult {
  id: string;
  childName: string;
  ageMonths: number;
  score: number;
  riskLevel: 'low' | 'medium' | 'high';
  date: string;
  answers: Record<number, 'YES' | 'NO'>;
}

export default function AutismScreeningSection({ language, isRtl }: Props) {
  const [childName, setChildName] = useState('');
  const [ageMonths, setAgeMonths] = useState(18);
  const [answers, setAnswers] = useState<Record<number, 'YES' | 'NO'>>({});
  const [submitted, setSubmitted] = useState(false);
  const [savedResults, setSavedResults] = useState<SavedResult[]>([]);
  const [showFaqIndex, setShowFaqIndex] = useState<number | null>(null);

  // Load saved screening histories
  useEffect(() => {
    const saved = localStorage.getItem('oman_mchat_saved_results');
    if (saved) {
      try {
        setSavedResults(JSON.parse(saved));
      } catch (e) {
        setSavedResults([]);
      }
    }
  }, []);

  const saveResultsList = (newList: SavedResult[]) => {
    setSavedResults(newList);
    localStorage.setItem('oman_mchat_saved_results', JSON.stringify(newList));
  };

  // M-CHAT/R 20-Questions set
  const questions = [
    {
      id: 1,
      textAr: "لو أشرت على حاجه فى الغرفة ،هل يشوف/ ينظر طفلك عليها؟ (مثال: اذا أشرت له إلى لعبة أو حيوان ، هل يشوف طفلك على اللعبة أو الحيوان؟)",
      textEn: "If you point at something in the room, does your child look at it? (e.g., if you point to a toy or an animal, does your child look at it?)",
      reversed: false // YES = Normal, NO = Risk
    },
    {
      id: 2,
      textAr: "هل حسيت/شككت في يوم أن طفلك (ما يسمع) أصم؟",
      textEn: "Have you ever wondered if your child might be deaf?",
      reversed: true // YES = Risk, NO = Normal
    },
    {
      id: 3,
      textAr: "هل يلعب طفلك لعباً تخيلياً؟ (مثال: يشرب من كوب فاضي، يتكلم في التليفون، أو بيأكل العروسة أو الدمية؟)",
      textEn: "Does your child play pretend or make-believe? (e.g., talk on a toy phone, feed a doll, or drink from an empty cup?)",
      reversed: false
    },
    {
      id: 4,
      textAr: "هل يحب طفلك التسلق على الأشياء؟ (مثال: الأثاث أو السلالم؟)",
      textEn: "Does your child like climbing on things? (e.g., furniture, playground equipment, or stairs?)",
      reversed: false
    },
    {
      id: 5,
      textAr: "هل يسوي طفلك حركات غريبه بأصابعه قدام عيونه؟ (مثال: هل يتأمل طفلك أصابعه قرب عيونه؟)",
      textEn: "Does your child make unusual finger movements near his/her eyes? (e.g., does your child wiggle fingers close to eyes?)",
      reversed: true
    },
    {
      id: 6,
      textAr: "هل يأشر طفلك بإصبع واحد ليطلب حاجه أو علشان تساعده؟ (مثال: يأشر لطعام أو للعبة ما يقدر يوصلها؟)",
      textEn: "Does your child point with one finger to ask for something or to get help? (e.g., pointing to a toy or food out of reach?)",
      reversed: false
    },
    {
      id: 7,
      textAr: "هل يأشر طفلك بإصبع واحد عشان يراويك حاجه تعجبه؟ (مثال: يأشر على طائرة في السماء أو شاحنة كبيرة في الشارع؟)",
      textEn: "Does your child point with one finger to show you something interesting? (e.g., pointing to an airplane in the sky or a big truck?)",
      reversed: false
    },
    {
      id: 8,
      textAr: "هل يهتم طفلك بالأطفال الآخرين؟ (مثال: هل يشوف طفلك على الأطفال الآخرين، يبتسم لهم، أو يروح لهم؟)",
      textEn: "Is your child interested in other children? (e.g., does he/she watch other children, smile, or approach them?)",
      reversed: false
    },
    {
      id: 9,
      textAr: "هل يراويك طفلك الحاجات اللي يحبها أو يجيبها حالك علشان تشوفها، ما علشان تساعده ولكن لمجرد المشاركة؟ (مثال: يراويك مجلة أو دمية أو شاحنة؟)",
      textEn: "Does your child show you things by bringing them to you or holding them up for you to see – not to get help, but just to share? (e.g., showing a toy, doll, or block?)",
      reversed: false
    },
    {
      id: 10,
      textAr: "هل يرد طفلك عندما تناديه باسمه؟ (مثال: هل يشوف عليك، هل يتكلم أو يتوقف عن الشي اللي يسويه لما تناديه باسمه؟)",
      textEn: "Does your child respond when you call his/her name? (e.g., looks/turns head, talks, or stops what he/she is doing?)",
      reversed: false
    },
    {
      id: 11,
      textAr: "عندما تبتسم لطفلك، هل يردلك الابتسامة؟",
      textEn: "When you smile at your child, does he/she smile back?",
      reversed: false
    },
    {
      id: 12,
      textAr: "هل ينزعج طفلك من الضوضاء اليومية؟ (مثال: هل يصرخ طفلك أو يصيح لوجود ازعاج مثل صوت المكنسة أو الخلاط؟)",
      textEn: "Does your child get upset by everyday noises? (e.g., does your child scream or cry to sounds like vacuum cleaners or loud music?)",
      reversed: true
    },
    {
      id: 13,
      textAr: "هل يمشي طفلك؟",
      textEn: "Does your child walk?",
      reversed: false
    },
    {
      id: 14,
      textAr: "هل يشوف / ينظر طفلك عليك يوم تكلمه أو تلعب معه، أو تغيير ملابسه؟",
      textEn: "Does your child look you in the eye when you talk to him/her, play with him/her, or dress him/her?",
      reversed: false
    },
    {
      id: 15,
      textAr: "هل يحاول طفلك أن يقلد اللي تسويه؟ (مثال: يلوح باي باي أو مع السلامة، يصفق، أو يصلي مثلك؟)",
      textEn: "Does your child try to copy what you do? (e.g., wave bye-bye, clap, or make funny sounds?)",
      reversed: false
    },
    {
      id: 16,
      textAr: "إذا لفيت رأسك علشان تشوف شي، هل يلتفت طفلك عليه، ويشوف الشي اللي شفته انت؟",
      textEn: "If you turn your head to look at something, does your child look around to see what you are looking at?",
      reversed: false
    },
    {
      id: 17,
      textAr: "هل يحاول طفلك أن يلفت انتباهك؟ (مثال: هل يشوف عليك لتمدحه، أو يقول شوفني؟)",
      textEn: "Does your child try to get you to watch him/her? (e.g., looks for praise or says 'look!' or 'look at me'?)",
      reversed: false
    },
    {
      id: 18,
      textAr: "هل يفهم طفلك عليك يوم تقول له يسوي شئ؟ (بدون ما تأشر، مثال: هل يقدر طفلك أن يفهم 'حط الكتاب على الكرسي' أو 'جيب لي اللعبة'؟)",
      textEn: "Does your child understand when you tell him/her to do something? (without gesture; e.g., 'put the book on the chair' or 'bring me the ball'?)",
      reversed: false
    },
    {
      id: 19,
      textAr: "إذا صار شئ جديد، هل يشوف طفلك عليك علشان يشوف ردة فعلك؟ (مثال: إذا سمع صوت غريب أو مضحك، أو شاف لعبة جديدة، هل يشوف عليك؟)",
      textEn: "If something new happens, does your child look at your face to see how you feel about it? (e.g., if he/she hears a strange noise, or sees a new toy, does he/she look at you?)",
      reversed: false
    },
    {
      id: 20,
      textAr: "هل يحب طفلك الأنشطة الحركية؟ (مثال: أن تأرجحه أو الهز على ركبتك؟)",
      textEn: "Does your child like movement activities? (e.g., being bounced on your knees, or swung in the air?)",
      reversed: false
    }
  ];

  // Calculate score in real-time
  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      const ans = answers[q.id];
      if (ans) {
        if (!q.reversed && ans === 'NO') {
          score += 1;
        } else if (q.reversed && ans === 'YES') {
          score += 1;
        }
      }
    });
    return score;
  };

  const getRiskLevel = (score: number) => {
    if (score <= 2) return 'low';
    if (score <= 7) return 'medium';
    return 'high';
  };

  const currentScore = calculateScore();
  const currentRiskLevel = getRiskLevel(currentScore);
  const unansweredCount = questions.length - Object.keys(answers).length;

  const handleSelectAnswer = (qId: number, val: 'YES' | 'NO') => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    // Add to local history logs
    const scoreVal = calculateScore();
    const riskVal = getRiskLevel(scoreVal);
    const newLog: SavedResult = {
      id: `mchat-${Date.now()}`,
      childName: childName.trim() || (language === 'en' ? 'Omani Toddler' : 'طفل عماني'),
      ageMonths,
      score: scoreVal,
      riskLevel: riskVal,
      date: new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'ar-OM'),
      answers: { ...answers }
    };
    saveResultsList([newLog, ...savedResults]);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const handleDeleteLog = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedResults.filter(r => r.id !== id);
    saveResultsList(updated);
  };

  const handleFillDemo = () => {
    const defaultAnswers: Record<number, 'YES' | 'NO'> = {};
    questions.forEach(q => {
      // 18 normal answers, 2 at risk which gives a score of 2 (Low Risk)
      if (q.id === 2 || q.id === 5 || q.id === 12) {
        defaultAnswers[q.id] = 'NO'; // normal
      } else {
        defaultAnswers[q.id] = q.id === 8 || q.id === 15 ? 'NO' : 'YES'; // 8 and 15 are 'NO' -> 2 risk points
      }
    });
    setAnswers(defaultAnswers);
    setChildName(language === 'en' ? 'Yousuf' : 'يوسف');
    setAgeMonths(18);
    setSubmitted(false);
  };

  const getRiskDetails = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low':
        return {
          titleAr: "خطورة منخفضة (درجة تفوق الأمان: 0-2)",
          titleEn: "Low Risk (Score: 0-2)",
          colorClass: "bg-emerald-50 border-emerald-200 text-emerald-800",
          badgeAr: "مستوى آمن",
          badgeEn: "Low Risk Level",
          guideAr: "طفلك يقع ضمن النطاق السليم المناسب لعمره. لا توجد مؤشرات حالية تدعو للقلق من التوحد. تذكري أنه في حال كان عمر طفلك أقل من 24 شهراً، فيوصى بتكرار هذا الاستبيان فور بلوغه عامه الثاني للتأكد التام ومراقبة نموه الاجتماعي بانتظام.",
          guideEn: "Your child sits within the safe normal baseline. No current indicators point to Autism risk. If the child is younger than 24 months, please screening again after their 2nd birthday."
        };
      case 'medium':
        return {
          titleAr: "خطورة متوسطة (درجة المسح المحددة: 3-7)",
          titleEn: "Medium Risk (Score: 3-7)",
          colorClass: "bg-amber-50 border-amber-200 text-amber-800",
          badgeAr: "خطورة متوسطة",
          badgeEn: "Medium Risk Level",
          guideAr: "المعدل يشير إلى وجود بوادر تواصلية تستدعي الاهتمام والمتابعة. الإجراء الطبي الإرشادي المعتمد هو أن يقوم الطبيب في مركزك الصحي بإجراء المقابلة التكميلية (M-CHAT-R/F) للأسئلة التي أخفق فيها الطفل. إذا بقيت النتيجة الأخيرة في المقابلة التكميلية عند درجتين أو أكثر، فيتم تحويل طفلك عاجلاً للتشخيص والخدمات التأهيلية المتكاملة.",
          guideEn: "The score denotes early social/communicative friction. The official clinical guideline mandates that your primary care physician administers the structured Follow-Up questionnaire (M-CHAT-R/F). If the score on the Follow-Up remains at 2 or higher, an urgent direct referral to developmental specialists is triggered."
        };
      case 'high':
        return {
          titleAr: "خطورة مرتفعة (درجة الاستدعاء المباشر: 8-20)",
          titleEn: "High Risk (Score: 8-20)",
          colorClass: "bg-rose-50 border-rose-200 text-rose-800",
          badgeAr: "مؤشر عالي الخطورة ⚠️",
          badgeEn: "High Risk Level ⚠️",
          guideAr: "المعدل مرتفع ويشير بوضوح لاحتمالية الإصابة بصعوبات نمو أو طيف التوحد. من سياسة برنامج الصحة الوطني تخطي المقابلة التكميلية في هذا المعدل، حيث يجب تحويل الطفل عاجلاً ومباشرةً لفتح ملف ومراجعة اللجان الطبية التخصصية بالمستشفيات المرجعية لإجراء فحص السمع والتقييم والتأهيل المبكر الحاسم.",
          guideEn: "The score significantly signals developmental delay boundaries. It is recommended by official clinical algorithms to bypass the second-stage screening and refer the child directly to specialized tertiary developmental clinics for urgent assessments and hearing tests."
        };
    }
  };

  const omaniFaqs = [
    {
      qAr: "ما هو الفئة العمرية المتاحة لتطبيق هذا الاستبيان؟",
      qEn: "What is the validated target age group for the M-CHAT/R?",
      aAr: "استبيان (M-CHAT/R) معتمد ومقنن علمياً ومصمم خصيصاً للأطفال الصغار الذين تتراوح أعمارهم بين 16 و 30 شهراً. يُطبق بشكل دوري ويتم تدوينه في الكرت الوردي (سجل صحة الطفل) بعمر 18 شهراً كجزء من الفحوصات الوطنية الإلزامية الشاملة.",
      aEn: "The Modified Checklist for Autism in Toddlers, Revised (M-CHAT/R) is clinically validated and designed strictly for toddlers aged between 16 and 30 months old. In Oman, it is routinely administered as a mandatory screening file at the 18-month well-child immunization visit."
    },
    {
      qAr: "هل تعني النقاط الإيجابية المرتفعة بالاستبيان تشخيص طفلي بالتوحد مطلقاً؟",
      qEn: "Does scoring positive on the M-CHAT/R mean my child definitely is autistic?",
      aAr: "كلا؛ غاية هذا الاستبيان الأساسية هي رفع حساسية الفرز (Sensitivity) لرصد أكبر عدد ممكن من الحالات المشتبه بها لئلا يفوتنا طفل. لذلك هناك معدل مرتفع من الحالات الإيجابية الخاطئة (False Positive) والتي قد تظهر بسبب تأخر نمو طبيعي أو مشاكل سمع، وهذا ما يحدده الفحص التشخيصي المتقدم.",
      aEn: "No; the primary intent of the M-CHAT/R is to maximize diagnostic sensitivity, which naturally outcomes in a high false-positive rate. Many children who screen at risk do not have Autism, but may have other speech delays or hearing issues that require medical support."
    },
    {
      qAr: "ما هي خطوات المسار العلاجي والإحالة المعتمد بمحافظات سلطنة عمان؟",
      qEn: "What is the official referral workflow across Oman Governorates?",
      aAr: "يقوم طبيب الرعاية الأولية بالمركز الصحي بمراجعة الطفل وإحالته إلكترونياً (E-Referral). يتم التحويل فوراً لعيادات نمو الأطفال بالمستشفيات المرجعية الكبرى بحسب مكان الإقامة السكنية للأسرة للبدء بجلسات النطق واللغة والتحليل السلوكي التطبيقي (ABA).",
      aEn: "The primary care physician reviews cases and issues an urgent digital E-Referral. Toddlers are channeled directly to dedicated child developmental clinics at specialized tertiary hospitals to initiate physical speech, language therapy, and Applied Behavior Analysis."
    }
  ];

  return (
    <div className="space-y-8 transition-opacity text-slate-800 dark:text-slate-100" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Upper Title and MOH Omani Partnership Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-r from-amber-500/10 via-teal-500/5 to-white border border-amber-100 dark:border-amber-900/60 flex flex-col md:flex-row gap-6 items-center shadow-2xs">
        <div className="p-4 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex-none scale-105">
          <Brain className="w-10 h-10" />
        </div>
        <div className="space-y-2 flex-1 text-center md:text-start">
          <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
            <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-md uppercase tracking-wider block">
              {language === 'en' ? 'Oman National Autism Program' : 'البرنامج الوطني للمسح المبكر عن اضطراب طيف التوحد'}
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400">
              {language === 'en' ? 'SQUH & National Health Validated Version' : 'النسخة العمانية المعتمدة بالشراكة مع جامعة السلطان قابوس ٢٠١٦'}
            </span>
          </div>
          <h3 className="font-display font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight text-slate-900 dark:text-slate-100">
            {language === 'en' ? 'M-CHAT/R TM - Omani Illustrated Screening Protocol' : 'مقياس M-CHAT/R لكشف التوحد وصعوبات التواصل آلياً'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light">
            {language === 'en'
              ? 'Calculate child autism coordinates electronically using the validated 20-item Modified Checklist for Autism in Toddlers. Review instant scores outlaid by clinical Low, Medium and High risk pathways of Omani hospitals.'
              : 'افحصي مهارات وليدكِ الاجتماعية والتواصلية آلياً عبر النسخة العُمانية المعززة بالدقة لمقياس M-CHAT/R المعترف به دولياً. يتيح لكِ البرنامج احتساب المجموع إلكترونياً وتفسير النتيجة بدقة مع شرح دقيق للإحالة والمستندات الطبية المطلوبة بالسرية.'}
          </p>
        </div>
      </div>

      {/* Info Stats bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase font-black block">{language === 'en' ? 'Quick Audit' : 'زمن الاستبيان'}</span>
            <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold block">{language === 'en' ? '5 - 10 Minutes' : '٥ - ١٠ دقائق كافية'}</strong>
          </div>
        </div>
        
        <div className="bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase font-black block">{language === 'en' ? 'Target Age Window' : 'الفئة العمرية الدقيقة'}</span>
            <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold block">{language === 'en' ? '16 - 30 Months old' : 'بين عمر ١٦ إلى ٣٠ شهراً'}</strong>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-400 dark:text-slate-400 uppercase font-black block">{language === 'en' ? 'Privacy Guarantee' : 'سرية الخصوصية والأمان'}</span>
            <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold block">{language === 'en' ? '100% Confidential locally' : 'سري وآمن بالكامل على متصفحكِ'}</strong>
          </div>
        </div>
      </div>

      {/* Main interactive screening layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Screening form - LEFT 8 COLS */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Child Details Input Card */}
          <div className="bg-white dark:bg-[#162222] p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Baby className="w-5 h-5 text-amber-700 dark:text-amber-300" />
              {language === 'en' ? 'Toddler Demographics' : 'بيانات الرضيع المرشح للمسح'}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 dark:text-slate-300 block">{language === 'en' ? "Child's First Name:" : "اسم الطفل الأول:"}</label>
                <input
                  type="text"
                  placeholder={language === 'en' ? "e.g., Mazen" : "مثال: يوسف، فاطمة..."}
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full text-xs font-medium border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl bg-slate-50/50 dark:bg-[#0f1717] hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-700 text-inherit"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 dark:text-slate-300 block">{language === 'en' ? "Age in Months (16-30):" : "العمر بالشهور (بين ١٦ إلى ٣٠):"}</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    min={16}
                    max={30}
                    value={ageMonths}
                    onChange={(e) => setAgeMonths(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full text-xs font-semibold border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl bg-slate-50/50 dark:bg-[#0f1717] hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-700 text-inherit"
                  />
                  <span className="text-xs text-slate-400 dark:text-slate-400 whitespace-nowrap">{language === 'en' ? 'Months' : 'شهراً'}</span>
                </div>
              </div>
            </div>

            <div className={`p-3 bg-amber-500/5 dark:bg-amber-950/40 rounded-xl border border-amber-100 dark:border-amber-900/60 flex gap-2.5 items-start ${isRtl ? 'text-end' : 'text-start'}`}>
              <Info className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
              <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300 leading-normal font-light">
                {language === 'en'
                  ? 'Kindly check the answers realistically. Consider how your toddler usually/typically behaves. If the behavior is rare, answer "NO" for normal tasks.'
                  : 'يرجى الإجابة عن الأسئلة بناءً على سلوك طفلكِ المعتاد في الغالب. إذا كان لا يقوم بالسلوك إلا نادراً، فيفضّل الإجابة بـ «لا» في التقييم لضمان حساسية النتيجة.'}
              </p>
            </div>
          </div>

          {/* Questions list */}
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-50 dark:bg-[#0f1717] py-2 px-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                {language === 'en' ? 'M-CHAT/R Illustrated Items List' : 'بنود استبيان الفرز العشرين المعتمدة'}
              </span>
              <button 
                onClick={handleFillDemo}
                className="text-[10px] text-amber-700 dark:text-amber-300 hover:text-amber-800 font-bold bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 px-2 py-0.5 rounded-md cursor-pointer transition-colors"
              >
                {language === 'en' ? 'Fill Demo Answers (Low Risk)' : 'تعبئة إجابات تجريبية (طبيعية)'}
              </button>
            </div>

            {questions.map((q, idx) => {
              const selected = answers[q.id];
              return (
                <div 
                  key={q.id} 
                  className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                    selected 
                      ? 'bg-white dark:bg-[#162222] border-amber-200 dark:border-amber-900/60 shadow-2xs' 
                      : 'bg-white/70 dark:bg-[#162222]/90 border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    
                    <div className="space-y-3 flex-1">
                      <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 leading-relaxed pe-1">
                        {language === 'en' ? q.textEn : q.textAr}
                      </p>

                      <div className="grid grid-cols-2 gap-3 max-w-[280px]">
                        <button
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, 'YES')}
                          className={`py-2 px-4 rounded-xl text-xs font-black border text-center transition-all cursor-pointer ${
                            selected === 'YES'
                              ? 'bg-amber-700 border-amber-700 text-white shadow-2xs'
                              : 'bg-slate-50 dark:bg-[#0f1717] border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {language === 'en' ? 'YES' : 'نعم'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, 'NO')}
                          className={`py-2 px-4 rounded-xl text-xs font-black border text-center transition-all cursor-pointer ${
                            selected === 'NO'
                              ? 'bg-amber-700 border-amber-700 text-white shadow-2xs'
                              : 'bg-slate-50 dark:bg-[#0f1717] border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {language === 'en' ? 'NO' : 'لا'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <button
              onClick={handleSubmit}
              disabled={unansweredCount > 0}
              className={`w-full sm:w-auto px-8 py-3.5 rounded-xl text-white font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2 ${
                unansweredCount > 0
                  ? 'bg-slate-300 border-slate-300 dark:border-slate-800 cursor-not-allowed text-slate-500 dark:text-slate-400 shadow-none'
                  : 'bg-amber-700 hover:bg-amber-800 cursor-pointer shadow-amber-700/10'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>
                {language === 'en' 
                  ? `Calculate Score & Analyze (${unansweredCount} remaining)` 
                  : `احسبي النتيجة واعرضي الإرشادات (${unansweredCount} متبقي)`}
              </span>
            </button>
            
            {Object.keys(answers).length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-bold text-slate-400 dark:text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {language === 'en' ? 'Reset All Answers' : 'إعادة تعيين الاستبيان بالكامل'}
              </button>
            )}
          </div>

          {/* Interactive scoring feedback if checked */}
          {submitted && (
            <div className={`p-6 sm:p-7 rounded-3xl border space-y-4 transition-opacity ${getRiskDetails(currentRiskLevel)?.colorClass}`}>
              <div className="flex justify-between items-center border-b border-current/10 pb-3 flex-wrap gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest bg-current/5 p-1 px-3 rounded">
                  {language === 'en' ? 'Digital Screening Report' : 'تفسير تقرير المسح الرقمي'}
                </span>
                <span className="font-display font-black text-rose-950 dark:text-rose-200 font-mono text-sm sm:text-base">
                  {language === 'en' ? 'Toddler Score: ' : 'مجموع نقاط الخطر: '} {currentScore} / 20
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-current shrink-0" />
                  <h4 className="font-display font-black text-sm sm:text-base leading-snug">
                    {language === 'en' ? getRiskDetails(currentRiskLevel)?.titleEn : getRiskDetails(currentRiskLevel)?.titleAr}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed font-normal opacity-95">
                  {language === 'en' ? getRiskDetails(currentRiskLevel)?.guideEn : getRiskDetails(currentRiskLevel)?.guideAr}
                </p>
              </div>

              {/* Official referral pathway note for medium/high risk */}
              {(currentRiskLevel === 'medium' || currentRiskLevel === 'high') && (
                <div className="bg-white/80 dark:bg-[#162222]/90 border border-current/10 p-3.5 rounded-2xl space-y-1.5 mt-4 text-slate-800 dark:text-slate-100">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <Compass className="w-4 h-4 text-amber-700 dark:text-amber-300" />
                    <span>{language === 'en' ? 'Official Referral Pathway' : 'مسار الإحالة المعتمد'}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {language === 'en'
                      ? 'The primary care physician processes an official digital referral to specialized developmental clinics, documenting all required follow-up details securely within the Child Health Record.'
                      : 'يقوم طبيب الرعاية الأولية بالمركز الصحي بتسجيل طلب الإحالة إلكترونياً وتوثيقه بسجل صحة الطفل المعتمد للمتابعة والتقييم المتخصص.'}
                  </p>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Informative Side columns & Saved results lists - RIGHT 4 COLS */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Omani Management Algorithm Diagram block */}
          <div className="p-5 sm:p-6 bg-linear-to-b from-slate-50 dark:from-[#162222] dark:to-[#0f1717] to-slate-100/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <Layers className="w-4.5 h-4.5 text-amber-700 dark:text-amber-300" />
              {language === 'en' ? 'M-CHAT/R Management Flow' : 'المخطط التنظيمي لإدارة الحالات النمائية'}
            </h4>
            
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-light">
              {language === 'en'
                ? 'Follow-up Omani algorithm of early pediatric autism screening implemented by primary healthcare and immunization centers:'
                : 'مسار رصد ومتابعة طيف التوحد للأطفال من الولادة وحتى عمر ٣٠ شهراً بالمؤسسات والمراكز الصحية الوطنية المعتمدة:'}
            </p>

            <div className="space-y-3 relative">
              <div className="absolute top-0 bottom-0 end-3.5 w-0.5 bg-slate-200 pointer-events-none" />

              {/* Step 1 */}
              <div className="flex gap-3 items-start relative z-10">
                <span className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold flex items-center justify-center shrink-0 border-2 border-white shadow-2xs">
                  ١
                </span>
                <div className="space-y-0.5">
                  <h6 className="text-xs font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'M-CHAT/R Screening' : 'الفرز الأولي بمؤسسة التحصين'}</h6>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-light leading-normal">
                    {language === 'en' ? 'Complete 20 questions at 18-month visit.' : 'تعبئة استبيان المسح المبدئي مع استلام لقاح ١٨ شهراً بالعيادة.'}
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-3 items-start relative z-10">
                <span className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold flex items-center justify-center shrink-0 border-2 border-white shadow-2xs">
                  ٢
                </span>
                <div className="space-y-0.5">
                  <h6 className="text-xs font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Follow-Up M-CHAT-R/F' : 'المقابلة التكميلية (درجة ٣-٧)'}</h6>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-light leading-normal">
                    {language === 'en' ? 'Only for Medium risk scores. If score remains >=2, triggers refer.' : 'تجرى بمعرفة طبيب الأطفال للأسئلة المحددة، وإذا بقيت فوق ٢ يحول فوراً.'}
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-3 items-start relative z-10">
                <span className="w-7 h-7 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 text-[10px] font-extrabold flex items-center justify-center shrink-0 border-2 border-white shadow-2xs">
                  ٣
                </span>
                <div className="space-y-0.5">
                  <h6 className="text-xs font-bold text-slate-800 dark:text-slate-100">{language === 'en' ? 'Advanced Diagnostics' : 'الفحص والإحالة التخصصية'}</h6>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-light leading-normal">
                    {language === 'en' ? 'Direct diagnostic check in specialized developmental clinics.' : 'تقييم شامل (ADOS/ADI-R)، فحص سمع، ومتابعة تأهيلية متكاملة بالعيادات التخصصية المرجعية.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stored Screening Histories list */}
          <div className="p-5 sm:p-6 bg-white dark:bg-[#162222] border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4">
            <h4 className="font-display font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <FileText className="w-4.5 h-4.5 text-amber-700 dark:text-amber-300" />
              {language === 'en' ? 'Saved Toddler Screening Records' : 'سجل قراءات طفلكِ المخزنة'}
            </h4>

            <div className="space-y-3 max-h-[290px] overflow-y-auto pe-1">
              {savedResults.length > 0 ? (
                savedResults.map((log) => (
                  <div 
                    key={log.id} 
                    className="p-3 bg-slate-50 dark:bg-[#0f1717] hover:bg-slate-100/60 rounded-2xl border border-slate-100/80 flex justify-between items-center transition-all"
                  >
                    <div className="space-y-0.5 text-end flex-1">
                      <div className="flex items-center gap-1.5 justify-end">
                        <span className={`text-[8px] font-extrabold p-1 px-1.5 rounded uppercase leading-none ${
                          log.riskLevel === 'low' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' :
                          log.riskLevel === 'medium' ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300' :
                          'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-200'
                        }`}>
                          {log.riskLevel === 'low' ? (language === 'en' ? 'Low' : 'سليم') :
                           log.riskLevel === 'medium' ? (language === 'en' ? 'Medium' : 'متوسط') :
                           (language === 'en' ? 'High' : 'مرتفع ⚠️')}
                        </span>
                        <strong className="text-xs text-slate-800 dark:text-slate-100 block font-bold pe-0.5">{log.childName}</strong>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">
                        {language === 'en' ? `Age: ${log.ageMonths} Months` : `العمر: ${log.ageMonths} شهراً`} | {language === 'en' ? `Score: ${log.score}` : `النقاط: ${log.score}`}
                      </p>
                      <span className="text-[8px] text-slate-400 dark:text-slate-400 block font-mono">{log.date}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleDeleteLog(log.id, e)}
                      className="p-1 px-1.5 hover:bg-rose-50 rounded-lg text-slate-400 dark:text-slate-400 hover:text-rose-600 cursor-pointer shrink-0 ms-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-slate-50/50 dark:bg-[#0f1717] rounded-2xl text-slate-400 dark:text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-800">
                  {language === 'en'
                    ? 'No saved screenings yet. Fill and submit the checklist.'
                    : 'لا توجد نتائج محفوظة بعد. تعبئة المقياس على اليسار يوثق قراءتكِ.'}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Expanded MOH Autism screening FAQs */}
      <div className="p-6 sm:p-7 bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
        <h4 className="font-display font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2.5">
          <HelpCircle className="w-5 h-5 text-amber-700 dark:text-amber-300" />
          {language === 'en' ? 'Pregnancy & Toddler Developmental FAQs' : 'حقائق طبية ومعلومات هامة تثقف عائلتكِ'}
        </h4>

        <div className="space-y-4">
          {omaniFaqs.map((faq, idx) => {
            const isOpen = showFaqIndex === idx;
            return (
              <div key={idx} className="bg-white dark:bg-[#162222] p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowFaqIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center text-end font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 cursor-pointer focus:outline-none"
                >
                  <span className="flex gap-2 items-center leading-relaxed">
                    <Info className="w-4.5 h-4.5 text-amber-700 dark:text-amber-300 shrink-0" />
                    <span>{language === 'en' ? faq.qEn : faq.qAr}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light ps-6 pt-1 border-t border-slate-50 transition-all whitespace-pre-line transition-opacity text-slate-600">
                    {language === 'en' ? faq.aEn : faq.aAr}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
