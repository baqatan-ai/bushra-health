/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Clock, 
  Baby, 
  Heart, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  PhoneCall, 
  ShieldCheck, 
  Apple, 
  Droplets, 
  Activity, 
  Play, 
  Pause, 
  ArrowLeft, 
  ArrowRight,
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PWAInstallButton from './PWAInstallButton';

interface HomeSectionProps {
  setActiveSection: (section: string) => void;
  searchQuery: string;
}

interface AwarenessTopic {
  id: string;
  sectionId: string;
  sectionTitleAr: string;
  sectionTitleEn: string;
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  actionTextAr: string;
  actionTextEn: string;
  icon: React.ElementType;
  themeColor: {
    bg: string;
    text: string;
    border: string;
    lightBg: string;
    badgeBg: string;
    badgeText: string;
    accent: string;
  };
}

export default function HomeSection({ setActiveSection, searchQuery }: HomeSectionProps) {
  const { language, t, speakText, speechEnabled } = useLanguage();
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Rotating awareness topics curated from inside each of the main sections
  const awarenessTopics: AwarenessTopic[] = [
    {
      id: 'premarital-awareness',
      sectionId: 'premarital',
      sectionTitleAr: 'فحص ما قبل الزواج',
      sectionTitleEn: 'Premarital Screening',
      tagAr: 'وقاية وراثية',
      tagEn: 'Genomic Safety',
      titleAr: 'أهمية الفحص الوراثي المبكر: حماية للأجيال وطمأنينة للأسرة',
      titleEn: 'Early Genetic Screening: Safeguarding Future Generations',
      summaryAr: 'الكشف الاستباقي عن الثلاسيميا والأنيميا المنجلية قبل إتمام الزواج يمنح الزوجين رؤية واضحة ويقي الأطفال من أمراض الدم الوراثية المزمنة بنسبة تقارب ١٠٠٪.',
      summaryEn: 'Pre-marriage screening for thalassemia and sickle cell traits gives couples clarity, preventing severe hereditary blood disorders in children.',
      actionTextAr: 'استكشاف مراكز وفحوصات الزواج',
      actionTextEn: 'Explore Premarital Centers',
      icon: MapPin,
      themeColor: {
        bg: 'from-indigo-900 via-indigo-950 to-slate-900',
        text: 'text-indigo-200',
        border: 'border-indigo-500/30',
        lightBg: 'bg-indigo-50/80',
        badgeBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
        badgeText: 'text-indigo-400',
        accent: 'bg-indigo-500 hover:bg-indigo-400 text-white'
      }
    },
    {
      id: 'planning-awareness',
      sectionId: 'planning',
      sectionTitleAr: 'التخطيط الأسري',
      sectionTitleEn: 'Family Planning',
      tagAr: 'صحة إنجابية',
      tagEn: 'Reproductive Health',
      titleAr: 'المباعدة الصحية بين الولادات: استعادة طاقة الأم واكتمال رعاية الرضيع',
      titleEn: 'Healthy Birth Spacing: Mother Recovery & Child Care',
      summaryAr: 'المباعدة لعامين على الأقل تتيح لجسم الأم تعويض مخزون الحديد والكالسيوم بعد الولادة، وتمنح الطفل حقه الطبيعي من الرضاعة الطبيعية والاهتمام النفسي الكامل.',
      summaryEn: 'Spacing pregnancies by at least 2 years restores vital maternal iron and bone reserves, while ensuring the child receives essential nurturing and breastfeeding.',
      actionTextAr: 'احسبي أيام الخصوبة وتعرفي على وسائل المباعدة',
      actionTextEn: 'Calculate Fertility & Spacing Options',
      icon: Calendar,
      themeColor: {
        bg: 'from-purple-900 via-purple-950 to-slate-900',
        text: 'text-purple-200',
        border: 'border-purple-500/30',
        lightBg: 'bg-purple-50/80',
        badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
        badgeText: 'text-purple-400',
        accent: 'bg-purple-500 hover:bg-purple-400 text-white'
      }
    },
    {
      id: 'pregnancy-awareness',
      sectionId: 'pregnancy',
      sectionTitleAr: 'صحة الحمل والولادة',
      sectionTitleEn: 'Pregnancy & Childbirth',
      tagAr: 'رعاية الأجنة',
      tagEn: 'Fetal Development',
      titleAr: 'حمض الفوليك وفحوصات الثلث الأول: ركائز انطلاقة الحمل الآمن',
      titleEn: 'Folic Acid & First Trimester Care: Foundation for Safe Pregnancy',
      summaryAr: 'تناول حمض الفوليك مبكراً يحمي القناة العصبية للجنين من التشوهات، والمتابعة الدورية للضغط والسكر تكشف أي تحديات مبكراً لحماية صحة الأم والجنين طوال الأربعين أسبوعاً.',
      summaryEn: 'Early folic acid supplementation prevents neural tube defects, and periodic blood pressure checks safeguard both mother and fetus across all 40 weeks.',
      actionTextAr: 'تتبعي أسابيع الحمل وأمتعة الولادة',
      actionTextEn: 'Track 40 Weeks & Hospital Bag',
      icon: Clock,
      themeColor: {
        bg: 'from-pink-900 via-pink-950 to-slate-900',
        text: 'text-pink-200',
        border: 'border-pink-500/30',
        lightBg: 'bg-pink-50/80',
        badgeBg: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
        badgeText: 'text-pink-400',
        accent: 'bg-pink-500 hover:bg-pink-400 text-white'
      }
    },
    {
      id: 'breastfeeding-awareness',
      sectionId: 'breastfeeding',
      sectionTitleAr: 'الرضاعة الطبيعية',
      sectionTitleEn: 'Breastfeeding Journal',
      tagAr: 'تغذية ومناعة',
      tagEn: 'Immune Nutrition',
      titleAr: 'الساعة الذهبية بعد الولادة: سر تدفق الحليب والمناعة الفطرية',
      titleEn: 'The Golden Hour After Birth: Kickstarting Milk Supply & Bonding',
      summaryAr: 'ملامسة الجلد بالجلد خلال الساعة الأولى بعد الولادة تحفز هرموني الأوكسيتوسين والبرولاكتين، وتمنح الطفل قطرات اللبأ الأولى الغنية بالأجسام المضادة الواقية.',
      summaryEn: 'Immediate skin-to-skin contact stimulates prolactin and oxytocin, delivering liquid gold colostrum packed with protective maternal antibodies.',
      actionTextAr: 'تعرفي على وضعيات الإرضاع وحاسبة الحليب',
      actionTextEn: 'Discover Holds & Milk Volume Calculator',
      icon: Droplets,
      themeColor: {
        bg: 'from-teal-900 via-teal-950 to-slate-900',
        text: 'text-teal-200',
        border: 'border-teal-500/30',
        lightBg: 'bg-teal-50/80',
        badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
        badgeText: 'text-teal-400',
        accent: 'bg-teal-500 hover:bg-teal-400 text-white'
      }
    },
    {
      id: 'weaning-awareness',
      sectionId: 'weaning',
      sectionTitleAr: 'الأطعمة ومفكرة الفطام',
      sectionTitleEn: 'Weaning & Infant Food',
      tagAr: 'تغذية تكميلية',
      tagEn: 'Complementary Feeding',
      titleAr: 'قاعدة الأيام الثلاثة: كيف تدخلين الأطعمة الصلبة بأمان دون تحسس',
      titleEn: 'The 3-Day Rule: Introducing Solid Foods Safely',
      summaryAr: 'عند بلوغ الرضيع ٦ أشهر، أدخلي نوعاً واحداً من الخضار أو الحبوب المهروسة لمدة ثلاثة أيام متتالية قبل الانتقال لصنف جديد لرصد أي حساسية طعام مبكراً ودون إرباك للجهاز الهضمي.',
      summaryEn: 'At 6 months, introduce one single ingredient puree for 3 consecutive days to observe intolerance signs and safely develop your baby\'s natural palate.',
      actionTextAr: 'تصفحي جدول الفطام ووصفات الرضع',
      actionTextEn: 'Browse Weaning Stages & Baby Recipes',
      icon: Apple,
      themeColor: {
        bg: 'from-amber-900 via-amber-950 to-slate-900',
        text: 'text-amber-200',
        border: 'border-amber-500/30',
        lightBg: 'bg-amber-50/80',
        badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
        badgeText: 'text-amber-400',
        accent: 'bg-amber-500 hover:bg-amber-400 text-white'
      }
    },
    {
      id: 'child-awareness',
      sectionId: 'child',
      sectionTitleAr: 'صحة ومتابعة الطفل',
      sectionTitleEn: 'Child Health & Growth',
      tagAr: 'تطعيمات ونمو',
      tagEn: 'Vaccines & Growth',
      titleAr: 'تطعيمات السنة الأولى وجرعة مسكن الحرارة المحسوبة بالوزن',
      titleEn: 'First Year Immunizations & Weight-Based Fever Reducers',
      summaryAr: 'الالتزام بجدول التطعيمات في مواعيده المحددة هو حائط الصد ضد الأمراض الخطيرة. وتذكري دائماً أن جرعة خافض الحرارة (الباراسيتامول) تحسب بدقة حسب وزن الطفل وليس عمره.',
      summaryEn: 'Timely vaccines build lifelong immunity. Always calculate pediatric paracetamol dosage by the child\'s weight in kilograms, never just chronological age.',
      actionTextAr: 'استعرضي جدول اللقاحات وحاسبة الجرعات',
      actionTextEn: 'View Vaccine Schedule & Dosage Tool',
      icon: Baby,
      themeColor: {
        bg: 'from-emerald-900 via-emerald-950 to-slate-900',
        text: 'text-emerald-200',
        border: 'border-emerald-500/30',
        lightBg: 'bg-emerald-50/80',
        badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
        badgeText: 'text-emerald-400',
        accent: 'bg-emerald-500 hover:bg-emerald-400 text-white'
      }
    },
    {
      id: 'wellness-awareness',
      sectionId: 'wellness',
      sectionTitleAr: 'صحة المرأة وسن الأمان',
      sectionTitleEn: 'Women\'s Health & Menopause',
      tagAr: 'فحص مبكر ووقاية',
      tagEn: 'Early Screening',
      titleAr: 'الفحص الذاتي الشهري وسن الأمان: سنوات ذهبية بحيوية وصحة',
      titleEn: 'Monthly Self-Exams & The Golden Age: Vibrant Health Always',
      summaryAr: 'الفحص الذاتي الشهري وأشعة الماموجرام الدورية بعد الأربعين تضمن الاكتشاف المبكر والعلاج الناجح. مرحلة سن الأمان بداية مرحلة ذهبية تتطلب العناية بكثافة العظام والغذاء الصحي المتوازن.',
      summaryEn: 'Monthly breast self-checks and routine mammograms protect health. The golden age after menopause is a phase of balance, bone wellness, and vitality.',
      actionTextAr: 'دليل فحص الثدي ومسحة عنق الرحم',
      actionTextEn: 'Read Screening & Menopause Guide',
      icon: Activity,
      themeColor: {
        bg: 'from-rose-900 via-rose-950 to-slate-900',
        text: 'text-rose-200',
        border: 'border-rose-500/30',
        lightBg: 'bg-rose-50/80',
        badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
        badgeText: 'text-rose-400',
        accent: 'bg-rose-500 hover:bg-rose-400 text-white'
      }
    }
  ];

  // The 7 Main Sections of the Website
  const mainSiteSections = [
    {
      id: 'premarital',
      titleAr: 'فحص ما قبل الزواج',
      titleEn: 'Premarital Screening',
      subtitleAr: 'فحوصات التوافق الجيني، الأوراق الرسمية، وخارطة المراكز الصحية المعتمدة.',
      subtitleEn: 'Genetic screening, required documentation, and approved healthcare clinic directory.',
      icon: MapPin,
      featuresAr: ['فحص أمراض الدم الوراثية', 'دليل المستندات المطلوبة', 'عناوين المراكز المعتمدة'],
      featuresEn: ['Genetic compatibility testing', 'Required documents checklist', 'Certified health centers map'],
      color: 'indigo',
      badgeAr: 'المرحلة ١',
      badgeEn: 'Stage 1',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      iconBg: 'bg-indigo-100 text-indigo-600',
      hoverBorder: 'hover:border-indigo-400',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white'
    },
    {
      id: 'planning',
      titleAr: 'التخطيط الأسري والخصوبة',
      titleEn: 'Family Planning',
      subtitleAr: 'حاسبة أيام الإباضة والخصوبة، وسائل مباعدة الولادات الآمنة، والمشورة الطبية.',
      subtitleEn: 'Ovulation & fertility tracker, certified birth spacing methods, and medical counsel.',
      icon: Calendar,
      featuresAr: ['حاسبة أيام الإباضة والخصوبة', 'وسائل المباعدة بين الولادات', 'المشورة الطبية الخاصة'],
      featuresEn: ['Ovulation & cycle calculator', 'Healthy birth spacing options', 'Confidential health counsel'],
      color: 'purple',
      badgeAr: 'المرحلة ٢',
      badgeEn: 'Stage 2',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
      iconBg: 'bg-purple-100 text-purple-600',
      hoverBorder: 'hover:border-purple-400',
      btnBg: 'bg-purple-600 hover:bg-purple-700 text-white'
    },
    {
      id: 'pregnancy',
      titleAr: 'صحة الحمل والولادة',
      titleEn: 'Pregnancy & Childbirth',
      subtitleAr: 'متتبع أسابيع الحمل الـ 40، مقارنة نمو الجنين، قائمة حقيبة الولادة، وتمارين الحوض.',
      subtitleEn: '40-week milestone tracker, fetal growth comparisons, hospital bag list, and prenatal fitness.',
      icon: Clock,
      featuresAr: ['متتبع الـ 40 أسبوعاً مقارناً', 'حقيبة الولادة والمستشفى', 'تمارين الثلث الأخير والولادة'],
      featuresEn: ['40-week milestone tracker', 'Hospital delivery bag checklist', 'Safe trimester pelvic exercises'],
      color: 'pink',
      badgeAr: 'المرحلة ٣',
      badgeEn: 'Stage 3',
      badgeBg: 'bg-pink-50 text-pink-700 border-pink-200',
      iconBg: 'bg-pink-100 text-pink-600',
      hoverBorder: 'hover:border-pink-400',
      btnBg: 'bg-pink-600 hover:bg-pink-700 text-white'
    },
    {
      id: 'breastfeeding',
      titleAr: 'الرضاعة الطبيعية',
      titleEn: 'Breastfeeding Journal',
      subtitleAr: 'حاسبة كميات حليب الرضيع، الوضعيات الخمس السليمة للإرضاع، وتفنيد الشائعات.',
      subtitleEn: 'Baby milk requirement calculator, ergonomic latching postures, and medical fact-checks.',
      icon: Droplets,
      featuresAr: ['حاسبة كمية الحليب اليومية', 'الوضعيات الخمس للالتقام السليم', 'حقيبة الرضاعة وتصحيح المفاهيم'],
      featuresEn: ['Daily milk intake calculator', '5 ergonomic feeding holds', 'Lactation myths fact-checked'],
      color: 'teal',
      badgeAr: 'المرحلة ٤',
      badgeEn: 'Stage 4',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
      iconBg: 'bg-teal-100 text-teal-600',
      hoverBorder: 'hover:border-teal-400',
      btnBg: 'bg-teal-600 hover:bg-teal-700 text-white'
    },
    {
      id: 'weaning',
      titleAr: 'الأطعمة ومفكرة الفطام',
      titleEn: 'Weaning & Infant Food',
      subtitleAr: 'جدول مراحل الأطعمة التكميلية، مطبخ وصفات الرضع، ودفتر تسجيل الحساسية الغذائية.',
      subtitleEn: 'Month-by-month solid food guide, healthy infant recipes kitchen, and allergy journal.',
      icon: Apple,
      featuresAr: ['جدول الأطعمة المسموحة بالأشهر', 'مطبخ بُشرى لوصفات الرضع', 'دفتر تسجيل تفاعلات النكهات'],
      featuresEn: ['Month-by-month weaning stages', 'Healthy baby recipe kitchen', 'Taste & allergy reaction log'],
      color: 'amber',
      badgeAr: 'المرحلة ٥',
      badgeEn: 'Stage 5',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-100 text-amber-600',
      hoverBorder: 'hover:border-amber-400',
      btnBg: 'bg-amber-600 hover:bg-amber-700 text-white'
    },
    {
      id: 'child',
      titleAr: 'صحة ومتابعة الطفل',
      titleEn: 'Child Health & Growth',
      subtitleAr: 'جدول التطعيمات الوطني، حاسبة منحنى النمو والـ BMI، وحساب جرعات خافض الحرارة.',
      subtitleEn: 'National immunization matrix, WHO growth percentiles, and paracetamol dosage tool.',
      icon: Baby,
      featuresAr: ['جدول التطعيمات الوطني التفاعلي', 'حاسبة منحنى النمو والـ BMI', 'حاسبة جرعة مسكن الحرارة بالوزن'],
      featuresEn: ['National vaccination tracker', 'WHO growth percentile curve', 'Weight-based fever medicine dose'],
      color: 'emerald',
      badgeAr: 'المرحلة ٦',
      badgeEn: 'Stage 6',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconBg: 'bg-emerald-100 text-emerald-600',
      hoverBorder: 'hover:border-emerald-400',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    {
      id: 'wellness',
      titleAr: 'صحة المرأة وسن الأمان',
      titleEn: 'Women\'s Health & Menopause',
      subtitleAr: 'الفحص الذاتي لسرطان الثدي والماموجرام، مسحة عنق الرحم، وإرشادات سن الأمان والوقاية.',
      subtitleEn: 'Breast cancer self-checks & mammograms, PAP smear protocol, and healthy aging guidance.',
      icon: Activity,
      featuresAr: ['دليل فحص الثدي والماموجرام', 'بروتوكول مسحة عنق الرحم', 'دليل سن الأمان الذهبي والأعراض'],
      featuresEn: ['Breast exam & mammogram guide', 'Routine PAP smear protocol', 'Menopause wellness & bone care'],
      color: 'rose',
      badgeAr: 'صحة مستدامة',
      badgeEn: 'Lifelong Wellness',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-100 text-rose-600',
      hoverBorder: 'hover:border-rose-400',
      btnBg: 'bg-rose-600 hover:bg-rose-700 text-white'
    }
  ];

  // Auto-rotate awareness topics continuously every 6 seconds
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentTopicIndex((prevIndex) => (prevIndex + 1) % awarenessTopics.length);
    }, 6000);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, awarenessTopics.length]);

  const handleNextTopic = () => {
    setCurrentTopicIndex((prev) => (prev + 1) % awarenessTopics.length);
  };

  const handlePrevTopic = () => {
    setCurrentTopicIndex((prev) => (prev - 1 + awarenessTopics.length) % awarenessTopics.length);
  };

  const handleTextClick = (text: string) => {
    if (speechEnabled) speakText(text);
  };

  const activeTopic = awarenessTopics[currentTopicIndex];

  // Filter sections when user searches
  const filteredSections = searchQuery.trim() === '' 
    ? mainSiteSections 
    : mainSiteSections.filter((sec) => {
        const q = searchQuery.toLowerCase();
        return (
          sec.titleAr.toLowerCase().includes(q) ||
          sec.titleEn.toLowerCase().includes(q) ||
          sec.subtitleAr.toLowerCase().includes(q) ||
          sec.subtitleEn.toLowerCase().includes(q) ||
          sec.featuresAr.some(f => f.toLowerCase().includes(q)) ||
          sec.featuresEn.some(f => f.toLowerCase().includes(q))
        );
      });

  return (
    <div className={`space-y-8 sm:space-y-12 py-3 sm:py-6 ${language === 'ar' ? 'text-right' : 'text-left'}`} id="home-section-container">
      
      {/* Search active notification */}
      {searchQuery && (
        <div className="bg-brand-50 border border-brand-200 text-brand-800 px-4 py-3 rounded-2xl flex items-center justify-between text-sm shadow-xs">
          <span>{language === 'ar' ? `نتائج البحث للأقسام المطابقة لـ: "${searchQuery}"` : `Search results matching: "${searchQuery}"`}</span>
          <span className="text-xs font-bold bg-brand-100 text-brand-800 px-3 py-1 rounded-full">
            {filteredSections.length} {language === 'ar' ? 'أقسام متطابقة' : 'matched sections'}
          </span>
        </div>
      )}

      {/* Simplified, Clean Welcome Header */}
      <section 
        className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-rose-50/50 rounded-3xl p-6 sm:p-9 border border-brand-200/80 shadow-xs cursor-pointer transition-all hover:border-brand-300"
        onClick={() => handleTextClick(`${t('heroTitlePart1')} ${t('heroTitlePart2')}. ${t('heroDesc')}`)}
      >
        <div className="relative z-10 max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/90 text-brand-800 text-xs font-bold border border-brand-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>{language === 'ar' ? 'منصة بُشرى لصحة المرأة والطفل' : 'Bushra Women & Child Health Platform'}</span>
          </div>

          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-900 leading-tight">
            {t('heroTitlePart1')} <span className="text-brand-600 font-black">{t('heroTitlePart2')}</span>
          </h1>

          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl font-medium">
            {language === 'ar' 
              ? 'دليلكِ الصحي المبسط والموثوق. تصفحي أدناه الأقسام الرئيسية للمنصة، أو تابعي نافذة التوعية الصحية المتجددة للاطلاع على أهم التوصيات والإرشادات الصحية المعتمدة.'
              : 'Your simplified, evidence-based healthcare companion. Browse the main sections below, or follow our rotating health awareness window for key health guidelines.'}
          </p>
        </div>

        {/* Subtle decorative heart icon */}
        <div className={`absolute ${language === 'ar' ? 'left-6' : 'right-6'} -bottom-4 opacity-10 hidden sm:block pointer-events-none`}>
          <Heart className="w-44 h-44 text-brand-600" />
        </div>
      </section>

      {/* CONTINUOUS ROTATING AWARENESS WINDOW (نافذة مواضيع توعوية مختارة متغيرة بطريقة مستمرة) */}
      <section 
        className="space-y-3"
        id="rotating-awareness-window"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="flex items-center justify-end gap-2 px-1">

          {/* Controls: Play/Pause, Next/Prev, Step indicators */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              title={isAutoPlaying ? (language === 'ar' ? 'إيقاف مؤقت' : 'Pause') : (language === 'ar' ? 'تشغيل' : 'Play')}
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-brand-600 hover:border-brand-300 transition-colors cursor-pointer shadow-2xs"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
              <button
                onClick={language === 'ar' ? handleNextTopic : handlePrevTopic}
                aria-label="Previous Topic"
                className="p-1 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                {language === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
              <span className="text-xs font-bold text-slate-600 px-1.5 min-w-[2.5rem] text-center">
                {currentTopicIndex + 1} / {awarenessTopics.length}
              </span>
              <button
                onClick={language === 'ar' ? handlePrevTopic : handleNextTopic}
                aria-label="Next Topic"
                className="p-1 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                {language === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Card Display */}
        <div 
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${activeTopic.themeColor.bg} text-white p-6 sm:p-8 shadow-md border ${activeTopic.themeColor.border} transition-all duration-500`}
          onClick={() => handleTextClick(`${language === 'ar' ? activeTopic.titleAr : activeTopic.titleEn}. ${language === 'ar' ? activeTopic.summaryAr : activeTopic.summaryEn}`)}
        >
          {/* Animated top progress bar for auto-rotation timer */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 overflow-hidden">
            <div 
              key={currentTopicIndex} 
              className={`h-full bg-white/60 ${isAutoPlaying ? 'animate-[progress_6s_linear]' : 'w-full'}`}
              style={{
                animationDuration: '6s',
                animationTimingFunction: 'linear'
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Topic Info */}
            <div className="space-y-3 max-w-2xl">
              {/* Badge showing source section and topic tag */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md ${activeTopic.themeColor.badgeBg}`}>
                  <activeTopic.icon className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? `من قسم: ${activeTopic.sectionTitleAr}` : `From: ${activeTopic.sectionTitleEn}`}</span>
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white/90">
                  {language === 'ar' ? activeTopic.tagAr : activeTopic.tagEn}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display font-black text-lg sm:text-2xl text-white leading-snug">
                {language === 'ar' ? activeTopic.titleAr : activeTopic.titleEn}
              </h3>

              {/* Summary Description */}
              <p className="text-white/85 text-xs sm:text-sm leading-relaxed font-normal">
                {language === 'ar' ? activeTopic.summaryAr : activeTopic.summaryEn}
              </p>
            </div>

            {/* Direct CTA Button to Jump to the Corresponding Section */}
            <div className="flex flex-col items-start md:items-end justify-center shrink-0">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSection(activeTopic.sectionId);
                }}
                className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer ${activeTopic.themeColor.accent}`}
              >
                <span>{language === 'ar' ? activeTopic.actionTextAr : activeTopic.actionTextEn}</span>
                {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
              <span className="text-[11px] text-white/60 mt-2">
                {language === 'ar' ? 'انتقال مباشر للقسم المعني' : 'Direct link to this section'}
              </span>
            </div>

          </div>

          {/* Indicator Dots at bottom */}
          <div className="flex items-center justify-center gap-1.5 mt-6 pt-4 border-t border-white/10">
            {awarenessTopics.map((topic, idx) => (
              <button
                key={topic.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentTopicIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentTopicIndex === idx 
                    ? 'w-7 bg-white' 
                    : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MAIN SECTIONS OF THE WEBSITE (العناوين الرئيسية لأقسام الموقع) */}
      <section className="space-y-5" id="main-sections-portal">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-200/70 pb-3">
          <div>
            <h2 className="font-display font-extrabold text-lg sm:text-2xl text-slate-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-brand-600 rounded-full"></span>
              {language === 'ar' ? 'الأقسام الرئيسية للمنصة' : 'Main Platform Sections'}
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-400 self-start sm:self-auto">
            {filteredSections.length} {language === 'ar' ? 'أقسام رئيسية' : 'Main Sections'}
          </span>
        </div>

        {/* Clean Grid Showing Only Section Titles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {filteredSections.map((section) => {
            return (
              <div
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  handleTextClick(language === 'ar' ? section.titleAr : section.titleEn);
                }}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs hover:border-brand-500 hover:bg-brand-50/30 transition-all duration-200 flex items-center justify-center text-center cursor-pointer group"
              >
                {/* Section Title Only */}
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 group-hover:text-brand-600 transition-colors">
                  {language === 'ar' ? section.titleAr : section.titleEn}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

      {/* MOBILE APP PWA INSTALLATION BANNER */}
      <PWAInstallButton variant="card" />

      {/* QUICK EMERGENCY ASSISTANCE FOOTER BANNER */}
      <section className="bg-slate-900 text-white rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 border border-slate-800 shadow-sm">
        <div className={`space-y-1.5 ${language === 'ar' ? 'text-center sm:text-right' : 'text-center sm:text-left'}`}>
          <h4 
            className={`font-display font-bold text-sm sm:text-base flex items-center justify-center ${language === 'ar' ? 'sm:justify-start' : 'sm:justify-end'} gap-2 text-rose-300 cursor-pointer`}
            onClick={() => handleTextClick(`${t('emergencyTitle')}. ${t('emergencyDesc')}`)}
          >
            <PhoneCall className="w-4 h-4 text-rose-400 animate-bounce" />
            <span>{t('emergencyTitle')}</span>
          </h4>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            {t('emergencyDesc')}
          </p>
        </div>
        <a 
          href="tel:24441999" 
          className="shrink-0 px-6 py-2.5 rounded-full bg-white hover:bg-rose-50 text-slate-900 hover:text-rose-700 font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95"
        >
          <span>{t('emergencyBtn')}</span>
        </a>
      </section>

    </div>
  );
}
