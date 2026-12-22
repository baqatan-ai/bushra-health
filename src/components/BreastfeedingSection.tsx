/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Heart, 
  Baby, 
  CheckCircle2, 
  XSquare, 
  RotateCcw, 
  HelpCircle, 
  Info, 
  Sparkles, 
  ChevronDown, 
  Activity, 
  CornerDownLeft,
  Smartphone,
  Briefcase,
  Snowflake,
  ZoomIn,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Breastfeeding Position Illustrated Medical Guides (User provided high-res illustrated guides)
const cradleImg = `${import.meta.env.BASE_URL}assets/images/positions/cradle.jpeg`;
const crossCradleImg = `${import.meta.env.BASE_URL}assets/images/positions/cross_cradle.jpeg`;
const laidBackImg = `${import.meta.env.BASE_URL}assets/images/positions/laid_back.jpeg`;
const sideLyingImg = `${import.meta.env.BASE_URL}assets/images/positions/side_lying.jpeg`;
const footballImg = `${import.meta.env.BASE_URL}assets/images/positions/football.jpeg`;
const semiReclinedImg = `${import.meta.env.BASE_URL}assets/images/positions/semi_reclined.jpeg`;


export default function BreastfeedingSection() {
  const { language, t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<'importance' | 'positions' | 'refusal' | 'working' | 'myths'>('importance');
  
  // Daily Volume Calculator State
  const [babyWeight, setBabyWeight] = useState<number>(7);
  const [feedCount, setFeedCount] = useState<number>(8);
  const [calcResultTotal, setCalcResultTotal] = useState<number>(1050);
  const [calcResultPerFeed, setCalcResultPerFeed] = useState<number>(131.25);
  const [isCalculated, setIsCalculated] = useState<boolean>(true);

  // Myth card toggle list (card index toggle states)
  const [flippedMyths, setFlippedMyths] = useState<Record<number, boolean>>({});
  
  // High-definition Zoom Modal state for position illustrations
  const [zoomedPosition, setZoomedPosition] = useState<any | null>(null);

  const toggleMyth = (idx: number) => {
    setFlippedMyths(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCalculate = (weight: number, feeds: number) => {
    if (isNaN(weight) || isNaN(feeds) || weight <= 0 || feeds <= 0) return;
    const total = weight * 150; // 150 ml per kg
    const perFeed = total / feeds;
    setCalcResultTotal(total);
    setCalcResultPerFeed(Math.round(perFeed * 100) / 100);
    setIsCalculated(true);
  };

  // Reset calculator to default Omani MOH booklet example (7kg, 8 feeds)
  const handleResetCalc = () => {
    setBabyWeight(7);
    setFeedCount(8);
    setCalcResultTotal(1050);
    setCalcResultPerFeed(131.25);
    setIsCalculated(true);
  };

  const positions = [
    {
      id: "cradle",
      titleAr: "وضعية المهد",
      titleEn: "Cradle Hold",
      image: cradleImg,
      descAr: "الوضعية الأكثر شيوعاً وعفوية، وفيها يستند رأس الرضيع على طية ذراع الأم المرفق عند جانب الثدي المُراد الإرضاع منه ليوفر تماسكاً واحتواءً ممتازاً.",
      descEn: "The most common and natural cradle hold. The infant's head rests on the fold of the mother's forearm next to the breastfeeding side, offering beautiful containment.",
      pointsAr: [
        "أن يكون جسم الطفل بالكامل في مستوى واحد مستقيم ومواجه للأم.",
        "وضع وسادة رضاعة تحت ذراعك لتخفيف الضغط على الظهر وتجنب الانحناء.",
        "تأمين تلامس بطن الرضيع لبطن الأم مباشرة (بطن لبطن)."
      ],
      pointsEn: [
        "Keep baby's body perfectly straight, facing the mother directly.",
        "Add a support pillow under your elbow to relax posture and prevent back strain.",
        "Ensure tummy-to-tummy direct contact."
      ]
    },
    {
      id: "cross-cradle",
      titleAr: "وضعية المهد المعكوس",
      titleEn: "Cross-Cradle Hold",
      image: crossCradleImg,
      descAr: "مثالية للمواليد الجدد والخدج، حيث يتم إسناد رأس ورقبة الرضيع بيدك الأخرى المعاكسة للثدي، مما يتيح لكِ تحكماً كاملاً بوضع الرضيع والتقامه السليم للحلمة.",
      descEn: "Excellent for newborns and premature babies. Reach with the hand opposite to the feeding breast to support the baby's neck and jaw to direct optimal latch.",
      pointsAr: [
        "اليد المعاكسة للثدي تمسك برأس الرضيع برفق من أسفل الأذنين وقاعدة الرقبة.",
        "اليد الأخرى تدعم الثدي من الأسفل بوضعية شكل حرف (U) أو (C).",
        "تسهل كثيراً توجيه الرضيع للالتقام السليم وتثبيت الحلمة في عمق الفم."
      ],
      pointsEn: [
        "The opposite hand gently cradles baby's skull from behind the ears and neck base.",
        "The adjacent hand supports the breast from underneath in a 'U' or 'C' shape.",
        "Makes directing proper latch extremely simple and controlled."
      ]
    },
    {
      id: "laid-back",
      titleAr: "وضعية الاستلقاء",
      titleEn: "Laid-Back Nursing",
      image: laidBackImg,
      descAr: "تستلقي الأم مائلة للخلف كلياً مع وسادات كافية، ويوضع الرضيع على بطنها وصدرها. تعتمد بنجاح رائع على ردود الفعل الفطرية البديهية للرضيع في التقاط الحلمة بطمأنينة.",
      descEn: "Mother leans back in a relaxed semi-reclined state with pillows, laying the infant vertically or diagonally above her chest. Relies on natural neonatal reflexes to seek and latch.",
      pointsAr: [
        "الجاذبية تدعم ملامسة جسم الطفل بالكامل لجسد الأم وتثبيته بأمان.",
        "وضعية استرخاء مثالية تخفف شد الكتفين والرقبة والظهر بصورة شاملة.",
        "صديقة جداً لتدفق الحليب القوي لتفادي شهقة الرضيع بالدفع الأولي."
      ],
      pointsEn: [
        "Natural gravity forces continuous full-body contact safely.",
        "Promotes absolute physical decompression for shoulders, neck and back.",
        "Ideal for mothers with overactive or high-force milk letdown."
      ]
    },
    {
      id: "side-lying",
      titleAr: "وضعية الاستلقاء جانباً",
      titleEn: "Side-Lying Position",
      image: sideLyingImg,
      descAr: "أقرب الوضعيات لراحة واسترخاء الأم والطفل، حيث تستلقيان على الجنب مع تلامس وجهيكما جنباً إلى جنب. ملائمة كلياً للرضاعة الليلية ولبعد حالات الولادة القيصرية.",
      descEn: "Top recommendation for direct rest. Mother and baby lie down on their side, belly to belly. Highly suitable for late-night nursing and recovery from C-sections.",
      pointsAr: [
        "أن يستلقي الرضيع بالكامل على جنبه بمواجهتك مع إسناد ظهره بكتفيك أو وسادة صغيرة.",
        "تجنب الانزلاق بالنوم عبر المراقبة التامة أثناء الرضع وتأمين مسار تنفس الطفل.",
        "المحافظة على استقامة ظهر الأم لتجنب ضغوط الفقرات والرقبة."
      ],
      pointsEn: [
        "Baby lies flat on their side facing you, supported with a rolled blanket or pillow.",
        "Ensure clear airways and conscious attention to protect breathing safety.",
        "Allows mother to stretch limbs and rest spinal cords comfortably."
      ]
    },
    {
      id: "football",
      titleAr: "وضعية الكرة",
      titleEn: "Football / Clutch Hold",
      image: footballImg,
      descAr: "تقوم الأم بحمل الرضيع تحت ذراعها (مثل كرة القدم) مع دعم رأسه برقبة اليد ومواجهة الرضيع للثدي. وهي وضعية مثالية لعقب الجراحة القيصرية أو لتوائم.",
      descEn: "Baby is held tucked under the arm (like a football / clutch purse), with mother's hand directly supporting their neck and base of skull as they face the chest.",
      pointsAr: [
        "تمنع تماماً ملامسة جسم الرضيع لجرح الولادة القيصرية في البطن.",
        "الأفضل والأنسب لإرضاع طفلين توأم في وقت واحد أو بالتتابع والتحكم بهما كلياً.",
        "ممتازة للثدي ذي الحجم الكبير لتوجيه سحب الحليب بالكامل برؤية واضحة."
      ],
      pointsEn: [
        "Completely avoids placing pressure on abdominal surgical scars or stitches.",
        "The absolute best pick for nursing twins simultaneously or sequentially.",
        "Highly effective for larger breasts to secure clear visual control."
      ]
    },
    {
      id: "semi-reclined",
      titleAr: "وضعية شبه المتكئ",
      titleEn: "Semi-Reclined / Upright Hold",
      image: semiReclinedImg,
      descAr: "تجلس الأم متكئة بزاوية مريحة مع دعم ظهرها، ويتم حمل الرضيع بزاوية نصف عمودية مع دعم رأسه وجذعه بلطف، وهي ملائمة جداً للأطفال الذين يعانون من الارتجاع أو الغازات.",
      descEn: "Mother sits slightly reclined with back support, holding the baby in an upright or semi-vertical angle. Very beneficial for babies prone to reflux or gas.",
      pointsAr: [
        "تساعد الوضعية نصف العمودية على تقليل ارتجاع الحليب وابتلاع الهواء.",
        "توفر إسناداً محكماً لظهر ورأس الطفل بذراع الأم مع إراحة معصمها.",
        "تمنح تواصلاً بصرياً حميماً ومريحاً بين الأم ورضيعها طوال فترة الرضعة."
      ],
      pointsEn: [
        "Semi-vertical angle helps reduce acid reflux and air ingestion.",
        "Provides steady, firm support for baby's back and head while relaxing wrists.",
        "Offers intimate eye-to-eye bonding throughout the feeding session."
      ]
    }
  ];

  const myths = [
    {
      mythAr: "يجب على الأم المرضعة تناول كميات هائلة من الأطعمة لإنتاج الحليب الوفير.",
      mythEn: "Lactating mothers must consume huge volumes of food to produce rich, abundant milk.",
      factAr: "الأم المرضعة بحاجة فقط لتناول 500 سعرة حرارية إضافية كحد أقصى تضاف لاحتياجها المعتاد لتعويض أي نقص من المغذيات، وهناك أمهات كثيرات يتناولن الحصة الاعتيادية ويبقين على إدرار حليب ممتاز.",
      factEn: "Nursing mothers only require about an extra 500 kcal per day to fulfill lactation demands fully. Many healthy, energetic mothers maintain ample supply on standard healthy intake diets.",
      source: "الدليل الإرشادي الوطني لتعزيز الرضاعة الطبيعية"
    },
    {
      mythAr: "إنتاج الحليب في الأيام الأولى قليل جداً ومضر بالطفل وغير كافٍ لإشباعه.",
      mythEn: "Early milk production (first 3 days) is too thin or not enough to nourish the newborn.",
      factAr: "حليب الأيام الأولى يسمى (اللبأ Colostrum) وهو حليب سميك ولزج جداً غني بتركيزات فائقة من الأجسام المناعية لمكافحة العدوى، وكميته القليلة للغاية مصممة بدقة لتلائم حجم معدة الرضيع (حجم حبة الكرز الكبيرة).",
      factEn: "This initial fluid is called Colostrum. It is thick, highly concentrated with antibodies, and matches the baby's tiny newborn stomach (about the size of a cherry) perfectly. No supplements are needed.",
      source: "الأدلة الإرشادية الوطنية لصحة الأم والطفل"
    },
    {
      mythAr: "الرضيع بحاجة ماسة لشرب الماء المكمل في الطقس شديد الحرارة بالصيف.",
      mythEn: "Infants require supplementary water on very hot summer days.",
      factAr: "حليب الأم الطبيعي يحتوي على 88% ماء نقي، وهو قادر بمفرده على إرواء عطش الطفل وحمايته كلياً من الجفاف والإمساك، حتى في الأجواء الصحراوية والمناطق شديدة الرطوبة والحرارة.",
      factEn: "Human breast milk contains approximately 88% pure structured water. It is fully capable of quenching baby's thirst and shielding them from dehydration even in extremely hot local climates.",
      source: "دراسات منظمة الصحة العالمية واليونيسيف المعتمدة"
    },
    {
      mythAr: "يتحتم على الأم غسل حلمات الثدي بالصابون الطبي والماء الساخن قبل كل رضعة تلقائية.",
      mythEn: "Mothers should wash their nipples with soap and warm water before each feed.",
      factAr: "يفرز الثدي زيوتاً طبيعية عطرية مرطبة من غدد الحلمة لحماية وترطيب الجلد. غسلها الدائم بالصابون يزيل هذه الطبقة الواقية ويؤدي لجفاف حاد وتشققات الحلمة الشائعة والمؤلمة.",
      factEn: "The Montgomery glands around the nipple secrete natural antimicrobial moisturizers. Washing aggressively with soap strips away this defense barrier, causing severe, painful dry nipple cracks.",
      source: "دليل منظمة الصحة العالمية"
    },
    {
      mythAr: "حجم الثدي الصغير بطبيعته يعني إنتاج حليب أقل وعجزاً عن إشباع الرضيع كلياً.",
      mythEn: "Small breasts naturally produce far less milk and can fail to nourish a child completely.",
      factAr: "حجم الثدي الخارجي يحدده النسيج الدهني ولا علاقة له بحجم الخلايا القنوية ومخزون الحليب النشط. إنتاج الحليب يعتمد كلياً على قانون التحفيز والتفريغ السليم (كلما رضع الطفل زاد إدرار الحليب).",
      factEn: "Breast size depends purely on subcutaneous fatty tissue, not the volume of glandular milk-producing sacs. Production relies fully on dynamic supply and demand: frequent feeds generate more milk.",
      source: "لجنة مستشفى صديق الطفل (BFHI)"
    },
    {
      mythAr: "الشفط بمضخة الحليب هو المقياس الطبي الدقيق لتقييم كمية الحليب المتوفرة بالثدي.",
      mythEn: "Pumping is the ultimate medical test to measure current milk volumes inside the breast.",
      factAr: "الطفل يرضع ويسحب الحليب بآلية فسيولوجية وعضلية تفوق كفاءة أفضل مضخات الشفط بقرابة الضعف. الشفط يوضح مدى استجابة الثدي لقوة شفط المضخة الميكانيكية فقط ولا يمثل الإدرار الحقيقي.",
      factEn: "Infant oral dynamics and letdown reflexes pull milk far more systematically than artificial pumps. Pump output displays responsiveness to hard mechanics, never the real, multi-layer milk reserves.",
      source: "منتدى صحة الأم والطفل"
    }
  ];

  return (
    <div className="space-y-10 py-6" id="breastfeeding-complete-view" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* Upper Hero Cover Banner */}
      <div className="relative bg-gradient-to-br from-teal-600 to-brand-600 rounded-3xl p-6 sm:p-10 text-white overflow-hidden shadow-md">
        <div className="absolute top-0 end-0 w-64 h-64 bg-white/5 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
        <div className="absolute bottom-0 start-0 w-48 h-48 bg-teal-400/10 rounded-full translate-y-10 -translate-x-10 blur-xl"></div>
        
        <div className="relative max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold border border-white/10 uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-teal-200" />
            <span>{language === 'ar' ? 'ارتباط • صحة • أمان' : 'Bond • Health • Safety'}</span>
          </div>
          
          <h2 className="font-display font-black text-2xl sm:text-4xl leading-tight">
            {language === 'ar' ? 'منصة التثقيف بالرضاعة الطبيعية المعتمدة' : 'National Breastfeeding Education Portal'}
          </h2>
          
          <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed font-light">
            {language === 'ar' 
              ? 'نهدي مستخدماتنا دليلاً متكاملاً لتعزيز أواصر الرضاعة الطبيعية ووضعياتها السلوكية وتفنيد الأخطاء الشائعة.'
              : 'Providing a comprehensive evidence-based guide compiled from national nutrition and BFHI guidelines to secure beautiful lactation pathways, smooth postures, and debunked myths.'}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <span className="text-xs bg-teal-500/30 dark:bg-teal-950/50 px-3 py-1.5 rounded-lg border border-teal-300/20 flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-200" />
              {language === 'ar' ? 'معتمد وفق المعايير الوطنية' : 'Nationally Certified'}
            </span>
            <span className="text-xs bg-teal-500/30 dark:bg-teal-950/50 px-3 py-1.5 rounded-lg border border-teal-300/20 flex items-center gap-1.5 font-medium">
              <Baby className="w-3.5 h-3.5 text-teal-200" />
              {language === 'ar' ? 'خيار الرعاية الذهبي للرضيع' : 'Gold Standard Care'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Internal Module Navigation Tabs */}
      <div className="flex flex-col lg:flex-row gap-2 bg-slate-100 dark:bg-slate-800/70 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xs max-w-5xl mx-auto">
        <button
          onClick={() => setActiveSubTab('importance')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSubTab === 'importance' 
              ? 'bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 shadow-xs' 
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>{language === 'ar' ? 'أهمية الرضاعة' : 'Importance of Breastfeeding'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('positions')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSubTab === 'positions' 
              ? 'bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 shadow-xs' 
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Baby className="w-4 h-4" />
          <span>{language === 'ar' ? 'وضعيّات الرضاعة الصحيحة' : 'Breastfeeding Positions'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('refusal')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSubTab === 'refusal' 
              ? 'bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 shadow-xs' 
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <XSquare className="w-4 h-4" />
          <span>{language === 'ar' ? 'أسباب امتناع الطفل' : 'Why Baby Refuses'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('working')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSubTab === 'working' 
              ? 'bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 shadow-xs' 
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>{language === 'ar' ? 'الرضاعة والأم العاملة' : 'Working Mother Guide'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('myths')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSubTab === 'myths' 
              ? 'bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 shadow-xs' 
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>{language === 'ar' ? 'معتقدات خاطئة وتصحيحها' : 'Debunking Common Myths'}</span>
        </button>
      </div>

      {/* Dynamic SubTabs Content Area */}
      <div id="subtab-content">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: Importance & Lactation Quantities */}
          {activeSubTab === 'importance' && (
            <motion.div
              key="importance-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Benefits for Child */}
                <div className="border border-teal-100 dark:border-teal-900 rounded-3xl p-6 sm:p-8 bg-teal-500/5 dark:bg-teal-950/50 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-teal-100/80 dark:bg-teal-950/70 flex items-center justify-center text-teal-600 dark:text-teal-300">
                      <Baby className="w-6 h-6" />
                    </span>
                    <h3 className="font-display font-black text-lg text-slate-900 dark:text-slate-100">
                      {language === 'ar' ? 'عطايا المناعة والصحة للطفل' : 'Defense & Health for Baby'}
                    </h3>
                  </div>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {language === 'ar' 
                      ? 'تمثل الرضاعة الطبيعية صمام الأمان الفسيولوجي المباشر لحفظ الرضيع من مهددات البيئة من خلال تركيبة ذكية تتبدل يومياً تلبية لأدق الاحتياجات.'
                      : 'Breast milk represents the primary immunological shield for the newborn, adjusting contents dynamically to protect baby and satisfy growth.'}
                  </p>

                  <ul className="space-y-3.5 pt-2">
                    {[
                      { ar: "بناء مناعة جينية صلبة عبر الأجسام المضادة الواقية من الالتهابات البكتيرية المعوية.", en: "Strong genetic immunity shielding the colon against infectious bacterial gastroenteritis." },
                      { ar: "تنخفض لديه تماماً مخاطر السمنة المفرطة، أمراض السكري، وحساسيات الصدر والربو مستقبلاً.", en: "Uniquely minimizes metabolic obesity triggers, diabetes, or chest allergies later on." },
                      { ar: "تعزيز الذكاء والقدرات الإدراكية بشكل بارز بفضل المكونات الفريدة والترابط الحسي الجسدي.", en: "Maximizes cognitive scoring via crucial visual sensory feedback and milk enzymes." },
                      { ar: "توفير الغذاء الأكمل الأسهل هضماً للطفل، خصوصاً في الثلث السنوي الأول حيث لا تطيق المعدة غير الحليب.", en: "Presents the most digestible nourishment, especially when the infant stomach is too immature for other foods." }
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits for Mother */}
                <div className="border border-rose-100 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 bg-rose-500/5 dark:bg-rose-950/40 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-rose-100/80 dark:bg-rose-950/60 flex items-center justify-center text-rose-600">
                      <Heart className="w-6 h-6" />
                    </span>
                    <h3 className="font-display font-black text-lg text-slate-900 dark:text-slate-100">
                      {language === 'ar' ? 'الرشاقة والصحة الوقائية للأم' : 'Recovery & Protection for Mom'}
                    </h3>
                  </div>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {language === 'ar' 
                      ? 'الفوائد الصحية للأم مستديمة وتمتد لتدعم لياقتها البدنية بعد الشهور المجهدة للحمل والولادة.'
                      : 'Lactation extends comprehensive healing properties to the female body, accelerating physiological recovery.'}
                  </p>

                  <ul className="space-y-3.5 pt-2">
                    {[
                      { ar: "تقليص آمن للرحم ومساعدته السريعة على استعادة شكله وحجمه الطبيعيين لمنع النزيف الوقائي.", en: "Triggers immediate postpartum uterine contraction, protecting against severe hemorrhages." },
                      { ar: "حماية أكيدة ومعتمدة ضد سرطان الثدي والمبايض وسرطان بطانة الرحم.", en: "Provides heavily documented protection against breast, ovarian, and endometrial cancers." },
                      { ar: "الحماية من هشاشة العظام (الترقق) ومقاومة أمراض القلب والشرايين المزمنة.", en: "Fights osteoporosis risks and acts as a barrier to secondary cardiovascular diseases." },
                      { ar: "مساعد هرموني عظيم في تعزيز تباعد الولادات والتمكين الطبيعي لتنظيم النسل بدون عقاقير.", en: "Serves as an elegant hormonal contraceptive support, aiding clean child spacing naturally." }
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                        <span>{language === 'ar' ? item.ar : item.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Colostrum Focus Box */}
              <div className="border border-brand-100 bg-brand-50/40 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 text-[10px] font-bold">
                    <Info className="w-3.5 h-3.5 text-brand-500" />
                    {language === 'ar' ? 'كنز الأيام الأولى الذهبي' : 'First Golden Liquid'}
                  </div>
                  <h4 className="font-display font-black text-sm sm:text-lg text-slate-800 dark:text-slate-100">
                    {language === 'ar' ? 'اللبأ (Colostrum): الحليب الأول الخارق' : 'Colostrum: The First Immunological Shield'}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    {language === 'ar' 
                      ? 'تفرزه الغدد في منتصف فترة الحمل وأول 3 أيام بعد الولادة. هو سائل أصفر سميك للغاية، غني جداً بالبروتينات الطبية والمواد المضادة للعدوى. كميته الشحيحة للغاية (قطرات معدودة) مهيأة فسيولوجياً لتناسب حجم معدة الرضيع في عهده الأول دون التسبب في تمددها أو مضاعفتها.'
                      : 'Produced midway through pregnancy and the first few days postpartum. It is a thick, yellow fluid brimming with antibodies and crucial proteins. Its miniature volume protects baby from metabolic overloads and aligns with a stomach the size of a single cherry.'}
                  </p>
                </div>
                <div className="md:col-span-4 bg-white/90 dark:bg-[#162222]/90 border border-brand-100 rounded-2xl p-4 text-center space-y-1">
                  <span className="text-[10px] text-slate-400 dark:text-slate-400 font-bold block uppercase tracking-wider">
                    {language === 'ar' ? 'معدل الحماية والدعم الطبي' : 'Clinical Immunity Cover'}
                  </span>
                  <span className="text-3xl font-black text-brand-600 block">١٠٠٪</span>
                  <span className="text-[10px] text-brand-500 block">
                    {language === 'ar' ? 'أقوى مطعوم مناعي فسيولوجي للطفل' : 'First Biological Vaccine Response'}
                  </span>
                </div>
              </div>

              {/* Interactive Child Milk Requirement Calculator */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#162222] space-y-6 shadow-xs max-w-4xl mx-auto">
                <div className="text-center space-y-1.5 max-w-xl mx-auto">
                  <h4 className="font-display font-black text-base sm:text-lg text-slate-800 dark:text-slate-100">
                    {language === 'ar' ? 'حاسبة كمية الحليب اليومية المعتمدة للطفل' : 'Approved Daily Milk Intake Tool'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {language === 'ar' 
                      ? 'اعتماداً على الدليل الإرشادي الطبي المعتمد، يحتاج الرضيع السليم (تحت سن ٦ أشهر) إلى ١٥٠ مل من حليب الأم لكل كيلوغرام من وزن جسمه مقسمة على عدد الرضعات.'
                      : 'According to the standard clinical guide, a healthy infant (under 6 months) requires exactly 150 ml of breast milk per kilogram of body weight daily, distributed across the feeds.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Inputs */}
                  <div className="md:col-span-6 space-y-4 bg-slate-50/50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-4 sm:p-5 rounded-2xl">
                    
                    {/* Weight Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 flex justify-between">
                        <span>{language === 'ar' ? 'وزن الطفل الحالي:' : 'Baby Current Weight:'}</span>
                        <span className="text-teal-600 dark:text-teal-300 font-extrabold">{babyWeight} {language === 'ar' ? 'كيلوغرام' : 'kg'}</span>
                      </label>
                      <input 
                        type="range" 
                        min="2.5" 
                        max="10.0" 
                        step="0.5" 
                        value={babyWeight}
                        onChange={(e) => {
                          const w = parseFloat(e.target.value);
                          setBabyWeight(w);
                          handleCalculate(w, feedCount);
                        }}
                        className="w-full accent-teal-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-400 font-medium">
                        <span>2.5 {language === 'ar' ? 'كجم' : 'kg'}</span>
                        <span>5.0 {language === 'ar' ? 'كجم' : 'kg'}</span>
                        <span>7.5 {language === 'ar' ? 'كجم' : 'kg'}</span>
                        <span>10.0 {language === 'ar' ? 'كجم' : 'kg'}</span>
                      </div>
                    </div>

                    {/* Feeds Count Input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 flex justify-between">
                        <span>{language === 'ar' ? 'عدد الرضعات اليومية (خلال ٢٤ ساعة):' : 'Number of Feeds per Day (24 hrs):'}</span>
                        <span className="text-teal-600 dark:text-teal-300 font-extrabold">{feedCount} {language === 'ar' ? 'مرات' : 'times'}</span>
                      </label>
                      <input 
                        type="range" 
                        min="5" 
                        max="15" 
                        step="1" 
                        value={feedCount}
                        onChange={(e) => {
                          const f = parseInt(e.target.value);
                          setFeedCount(f);
                          handleCalculate(babyWeight, f);
                        }}
                        className="w-full accent-teal-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-400 font-medium">
                        <span>5 {language === 'ar' ? 'مرات' : 'feeds'}</span>
                        <span>8 {language === 'ar' ? 'مرات' : 'feeds'}</span>
                        <span>12 {language === 'ar' ? 'مرة' : 'feeds'}</span>
                        <span>15 {language === 'ar' ? 'مرة' : 'feeds'}</span>
                      </div>
                    </div>

                    <button 
                      onClick={handleResetCalc}
                      className="w-full flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-800 py-2.5 rounded-xl text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 bg-white dark:bg-[#162222] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400" />
                      <span>{language === 'ar' ? 'استعادة المثال التوضيحي بالكتيب' : 'Reset to Booklet Example'}</span>
                    </button>
                  </div>

                  {/* Scientific Diagnostic Outputs */}
                  <div className="md:col-span-6 bg-teal-500/5 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900 p-5 rounded-2xl h-full flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <span className="text-[10px] bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 px-2 rounded-full font-bold uppercase tracking-wider inline-block">
                        {language === 'ar' ? 'النتائج التقديرية المعتمدة' : 'Estimated Intake (Standard Guide)'}
                      </span>
                      
                      <div className="py-2.5 border-b border-teal-100/40 dark:border-teal-900">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block uppercase font-semibold">
                          {language === 'ar' ? 'إجمالي الاحتياج الكامل لليوم (مل):' : 'Total Daily Milk Requirement:'}
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-2xl sm:text-3xl font-black text-teal-700 dark:text-teal-300">{calcResultTotal}</span>
                          <span className="text-xs font-bold text-teal-600 dark:text-teal-300">{language === 'ar' ? 'مللتر / ٢٤ ساعة' : 'ml / 24 hours'}</span>
                        </div>
                      </div>

                      <div className="py-2.5">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block uppercase font-semibold">
                          {language === 'ar' ? 'متوسط كمية الحليب المطلوبة في الرضعة الواحدة:' : 'Standard Average per Single Feed:'}
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-2xl sm:text-3xl font-black text-slate-700 dark:text-slate-200">{Math.round(calcResultPerFeed)}</span>
                          <span className="text-xs font-bold text-teal-600 dark:text-teal-300">{language === 'ar' ? 'مللتر / الرضعة' : 'ml / Feed'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100/90 pt-3 flex gap-2 items-start bg-white/50 p-2.5 rounded-xl">
                      <Info className="w-4 h-4 text-teal-500 flex-shrink-0 mt-0.5" />
                      <span>
                        {language === 'ar' 
                          ? `مثال الكتيب: إذا كان طفلك يزن ٧ كجم ويرضع تقريباً ٨ مرات باليوم، فإن كمية الاحتياج الإجمالي هي ١٠٥٠ مل باليوم، أي ما يقارب ١٣١ مل في كل رضعة مستقلة تعطى للطفل كل ٣ ساعات بالتعاقب.`
                          : `Standard Clinical Formula: A 7 kg baby taking 8 feeds requires a total of 1050 ml, translating into approx 131 ml per nursing session administered sequentially every 3 hours.`}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Positions & The Latch Guide */}
          {activeSubTab === 'positions' && (
            <motion.div
              key="positions-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              
              {/* Layout Intro on Positions */}
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h3 className="font-display font-black text-lg sm:text-xl text-slate-800 dark:text-slate-100">
                  {language === 'ar' ? 'وضعيات الرضاعة السليمة المتوازنة' : 'The Ergonomic Breastfeeding Positions'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'ar' 
                    ? 'عبر اختيار الوضعيات الصحيحة، تتلافي الأم آلام أسفل الظهر والصدر، وتتحقق الحماية والاطمئنان التام للرضيع لسحب الحليب بدون غازات.'
                    : 'Applying the proper postpartum positions guards the mother against lumbar pressures and facilitates natural suction rhythms without supplementary gas entrapments.'}
                </p>
              </div>

              {/* Positions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="positions-card-grid">
                {positions.map((pos, idx) => (
                  <div key={pos.id} className="border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-[#162222] p-5 sm:p-6 hover:border-teal-300 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      {/* Technical/Medical Illustration Banner */}
                      {pos.image && (
                        <div 
                          onClick={() => setZoomedPosition(pos)}
                          className="w-full rounded-2xl overflow-hidden mb-4 border border-rose-100/60 dark:border-rose-900/60 bg-white dark:bg-[#162222] aspect-[3/4] flex items-center justify-center relative p-2 cursor-pointer group shadow-xs hover:border-rose-200 transition-all"
                          title={language === 'ar' ? 'انقر لتكبير ومعاينة الوضعية بوضوح تام' : 'Click to inspect in high definition'}
                        >
                          <img 
                            src={pos.image}
                            alt={language === 'ar' ? pos.titleAr : pos.titleEn}
                            className="w-full h-full object-contain select-none group-hover:scale-102 transition-transform duration-300 drop-shadow-xs"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-2.5 end-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 dark:bg-[#162222]/90 shadow-sm rounded-lg p-1.5 text-teal-700 dark:text-teal-300 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </div>
                          <span className="absolute bottom-2.5 start-2.5 text-[10px] bg-white/90 dark:bg-[#162222]/90 backdrop-blur-xs text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity font-medium shadow-2xs">
                            {language === 'ar' ? 'انقر للتكبير' : 'Click to zoom'}
                          </span>
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-wider text-teal-600 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/50 py-1 px-3 rounded-full">
                            {language === 'ar' ? `الوضعية رقم ٠${idx + 1}` : `Position 0${idx + 1}`}
                          </span>
                        </div>
                        
                        <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                          {language === 'ar' ? pos.titleAr : pos.titleEn}
                        </h4>
                        
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {language === 'ar' ? pos.descAr : pos.descEn}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5 mt-4 space-y-2">
                      <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-400 block uppercase tracking-wider">
                        {language === 'ar' ? 'إجراءات التطبيق الطبي والعملي:' : 'Certified Application Steps:'}
                      </span>
                      <ul className="text-xs justify-start space-y-1.5 text-slate-700 dark:text-slate-200" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                        {(language === 'ar' ? pos.pointsAr : pos.pointsEn).map((pt, pIdx) => (
                          <li key={pIdx} className="flex gap-2 items-start">
                            <CornerDownLeft className={`w-3.5 h-3.5 text-teal-500 flex-shrink-0 mt-0.5 ${language === 'en' && 'rotate-180'}`} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Latching Core Checklist Box */}
              <div className="border border-teal-200 dark:border-teal-900 bg-teal-500/5 dark:bg-teal-950/50 rounded-3xl p-6 sm:p-8 space-y-6 max-w-4xl mx-auto">
                <div className="space-y-2 text-center max-w-xl mx-auto">
                  <div className="inline-flex items-center gap-1 bg-teal-100 dark:bg-teal-950/70 text-teal-900 dark:text-teal-300 px-3 py-1 rounded-full text-[10px] font-extrabold">
                    <Sparkles className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" />
                    {language === 'ar' ? 'السر السلوكي الأهم' : 'The Golden Rule'}
                  </div>
                  <h4 className="font-display font-black text-base sm:text-lg text-slate-800 dark:text-slate-100">
                    {language === 'ar' ? 'أسرار الالتقام السليم وتفادي تشققات الحلمة' : 'Secrets of Proper Latch-On & Crack Prevention'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {language === 'ar' 
                      ? 'إن أغلب آلام وتشققات الحلمة في العيادات ترجع أساساً لالتزام الرضيع بمص طرف الحلمة فقط وليس الهالة. تأكدي بدقة من هذه العلامات لتفادي المتاعب:'
                      : 'Clinical cases show that almost all cracked nipples stem from infant mouth attachment solely on the nipple tip instead of the darker areola. Ensure these indicators are observed:'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      ar: "توجيه أنف ووجه الرضيع نحو الحلمة أولاً؛ لدعم الرضيع في فتح فمه لأقصى اتساع تلقائياً.",
                      en: "Direct baby's nose and chin close to the breast to naturally encourage a wide, yawning mouth."
                    },
                    {
                      ar: "يجب إدخال جزء كبير جداً من الهالة الداكنة (وليس مجرد الحلمة) داخل فم الرضيع لفرط الإدرار.",
                      en: "Ensure a massive part of the dark areola is fully contained within the baby's mouth, not just the tip."
                    },
                    {
                      ar: "تأمين انحناء شفة الرضيع السفلية نحو الخارج بوضعية (مثل فم السمكة) وملامسة ذقنه للثدي تماماً.",
                      en: "Verify baby's lower lip is flared outward like a fish, resting firmly and flatly on the breast breast."
                    },
                    {
                      ar: "الرضاعة الصحيحة الفعالة تكون مريحة خالية من أي ألم حاد أو تشنج للثدي أو صوت فرقعة متتابع.",
                      en: "Lactation must be completely pain-free, without clicking sounds which denote loose seals and air swallowing."
                    }
                  ].map((tip, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#162222] border border-teal-100/50 dark:border-teal-900 rounded-2xl p-4 flex gap-3 items-start">
                      <span className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-950/70 flex items-center justify-center text-teal-700 dark:text-teal-300 text-xs font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                        {language === 'ar' ? tip.ar : tip.en}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 2.5: Reasons why baby refuses breastfeeding */}
          {activeSubTab === 'refusal' && (
            <motion.div
              key="refusal-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              {/* Layout Intro */}
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h3 className="font-display font-black text-lg sm:text-2xl text-slate-800 dark:text-slate-100">
                  {language === 'ar' ? 'أسباب قد تجعل طفلك يمتنع عن الرضاعة' : 'Why Your Baby Might Refuse Breastfeeding'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'ar' 
                    ? 'امتناع الطفل عن الرضاعة يعتبر أمراً مؤقتاً وشائعاً؛ إذ قد يواجه الرضيع صعوبة أثناء عملية المص. لا يعني هذا رفض الطفل لحليبك، بل هو دعوة لتفهم احتياجه والمساعدة بلطف وهدوء.'
                    : 'A baby refusing breastfeeding is usually a temporary situation. Your baby is not rejecting you; they may be experiencing temporary discomfort or latch difficulty that can be gently resolved.'}
                </p>
              </div>

              {/* Bento Grid layout of the 10 reasons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="refusal-bento-grid">
                {[
                  {
                    num: "٠١",
                    titleAr: "قد لا يكون الطفل جائعاً في هذا الوقت",
                    titleEn: "The baby is simply not hungry",
                    descAr: "الأطفال لديهم جداول نمو مرنة ومتبدلة؛ الإصرار على إرضاع الطفل وفق جدول زمني صارم وجامد قد يولد كبتاً ورفضاً للمص.",
                    descEn: "Babies grow with unique biological rhythms. Forcing feeds on a rigid clock or schedule can generate nursing resistance.",
                    solutionAr: "راقبي بحذر علامات الجوع التلقائية (مص الأصابع، لحس الفم) كبديل لحسابات التوقيت الصارم.",
                    solutionEn: "Look for spontaneous hunger signals (lip smacking, fist sucking) instead of solely counting clock hours."
                  },
                  {
                    num: "٠٢",
                    titleAr: "قد يشعر الطفل بالبرد أو المرض أو يكون صغيراً وضعيفاً",
                    titleEn: "Baby feels cold, is sick, or feels very fragile",
                    descAr: "بنية المواليد الخدج وضعف العضلات، أو وعكة الجهاز الهضمي والحرارة تبطئ غريزة التقاط الثدي وقوة مصّ عروق الحليب.",
                    descEn: "Premature fragility, dynamic muscle fatigue, low-grade fevers, or ear aches disrupt sucking reflexes and nursing strength.",
                    solutionAr: "أمّني تدفئة الغرفة، مارسي تلامس الجلد بالجلد (الكنغر) لبث الدفء، واعرضي طفلك على الطبيب عند الوعكات.",
                    solutionEn: "Maintain a warm nursery, practice direct skin-to-skin (Kangaroo care) to boost serotonin, and consult a doctor."
                  },
                  {
                    num: "٠٣",
                    titleAr: "حمل الطفل بوضعية خاطئة، مما يصعب عليه تناول الثدي كما ينبغي",
                    titleEn: "Incorrect infant nursing positioning",
                    descAr: "بروتوكول الرضاعة يتطلب استقامة ظهر الطفل بمواجهتك بالكامل. الوضعيات الملتوية تجهد عضلات عنق الرضيع وابتلاعه.",
                    descEn: "Improper positioning twists the baby’s neck, straining their swallowing muscles and preventing deep secure suction.",
                    solutionAr: "تأكدي أن بطن الرضيع يلامس بطنك تماماً، ورأسه ورقبة كتفه يستندان على خط مستوٍ مريح (راجعي دليل الوضعيات).",
                    solutionEn: "Ensure tummy-to-tummy alignment so the baby’s spine remains completely straight (see the Positions guide)."
                  },
                  {
                    num: "٠٤",
                    titleAr: "تحريك الثدي وهزه من الأم أو هز الطفل بشكل مفرط",
                    titleEn: "Shaking or over-moving the breast or baby",
                    descAr: "تحريك الثدي أو محاولة إدخاله بالقوة في فم الرضيع، أو هز الطفل أثناء التقام الحلمة يربك تركيز الرضيع ويشوش حسه الفطري.",
                    descEn: "Forcefully pressing the breast onto baby’s face, shaking them, or moving excessively disrupts neonatal concentration.",
                    solutionAr: "ثبّتي ثديك بهدوء على شكل حرف U أو C، ودعي الرضيع يلتقط بدعم طبيعي ناعم من خلف كتفيه دون عجلة.",
                    solutionEn: "Support your breast flatly with a 'C' or 'U' hold, letting the baby latch firmly with calm support behind their shoulders."
                  },
                  {
                    num: "٠٥",
                    titleAr: "وجود احتقان في الثدي أو صلابته الشديدة للأم",
                    titleEn: "Severe breast engorgement or hard tissues",
                    descAr: "عندما تزداد كمية الحليب ويثور تحجر القنوات، يتمدد نسيج الهالة الحلمي ويصبح مسطحاً وقاسياً، مما يمنع فم الرضيع من الإحاطة السليمة.",
                    descEn: "When breasts become severely swollen or hard, the dark areola loses elasticity, rendering the nipple flat and hard to grasp.",
                    solutionAr: "ضعي كمادات دافئة لطيفة قبل الرضعة لدقائق، وعصري باليد قليلاً من الحليب لتليين الهالة قبل التقام الرضيع.",
                    solutionEn: "Apply warm moist compresses for minutes, then express a small milk volume to soften the areola before latching."
                  },
                  {
                    num: "٠٦",
                    titleAr: "تدفق الحليب بقوة وسرعة أكثر مما ينبغي بالثدي",
                    titleEn: "Forceful or overactive milk letdown",
                    descAr: "عندما يكون تدفق الحليب (Letdown) قوياً ومفاجئاً، يشعر الرضيع بأنه يكاد يغرق أو يشهق بالسوائل، فيتراجع باكياً لتفادي انسداد النفس.",
                    descEn: "If the initial milk letdown jets out too forcefully, the baby may choke, swallow air, and back away crying in distress.",
                    solutionAr: "اعتمدي وضعية شبه الاستلقاء مائلين للخلف (Laid-Back Hold) ليتدفق الحليب للأعلى ضد الجاذبية وبمعدل أهدأ كلياً.",
                    solutionEn: "Use the semi-reclined laid-back hold so milk flows upward against gravity, drastically reducing the streaming speed."
                  },
                  {
                    num: "٠٧",
                    titleAr: "وجود تقرحات في فم الرضيع أو انسداد تام بمجرى الأنف",
                    titleEn: "Oral sores or clinical nasal congestion",
                    descAr: "بما أن الطفل يصحو ويتنفس من أنفه حصرياً أثناء الرضاعة الفموية، فإن انسداد الأنف أو ألم الفطريات الفموية يحيل الرضاعة لعذاب وجفاف نفس.",
                    descEn: "Since infants breathe almost exclusively through their nose during feeding, a blocked nose or oral thrush turns nursing painful.",
                    solutionAr: "نظفي الأنف بقطرة مياه ملحية معقمة لطيفة، واستشيري طبيب الأطفال لوصف مسكن فطريات آمن للفم عند الحاجة.",
                    solutionEn: "Clear nasal passages with saline water drops before feeding, and seek pediatric gel treatment for oral thrush."
                  },
                  {
                    num: "٠٨",
                    titleAr: "الاعتياد المسبق على اللهايات الخدّاعة أو زجاجات الإرضاع",
                    titleEn: "Accustomed to artificial bottle nipples",
                    descAr: "آلية مص حلمة الزجاجة (الغرشة) سهلة للغاية بفعل الجاذبية وتتطلب حركة لسان معاكسة، وتسبب (تشوش الحلمة) ورفض مجهود الرضاعة الفطرية.",
                    descEn: "Drinking from bottles requires simple muscles and relies on gravity. This results in nipple confusion and rejection of breast effort.",
                    solutionAr: "تجنبي زجاجات الرضاعة واللهايات تماماً؛ واستخدمي حليبك المشفوط بالكوب المفتوح الصغير أو الملعقة لحفظ وتيرة الرضاعة الطبيعية.",
                    solutionEn: "Avoid pacifiers and bottles entirely; feed expressed milk using a tiny open training cup or a soft sterile spoon."
                  },
                  {
                    num: "٠٩",
                    titleAr: "تغيير الأم لنوع الصابون أو استخدام عطور جديدة نفاذة",
                    titleEn: "Changes in scent, soap brands, or perfume",
                    descAr: "يعتمد الرضيع بشكل أساسي على حاسة الشم لتمييز رائحة جلد أمه والتوجه الفطري لحلمتها؛ الروائح الغريبة تخل بالتعرف الفطري المريح للطفل.",
                    descEn: "Infants rely immensely on smell to locate their mother's breast and secure feeding. Strange scents disrupt this biological compass.",
                    solutionAr: "اغسلي ثديك بالماء النظيف الدافئ فقط، وتجنبي العطور القوية والصابون العطري الكيماوي خلال فترات الرضاعة الأولى.",
                    solutionEn: "Rinse your breast only with lukewarm clean water, and avoid using heavily scented soaps or body sprays before feeds."
                  },
                  {
                    num: "١٠",
                    titleAr: "انخفاض وتيرة إدرار الحليب الشديدة وتعب الرضيع",
                    titleEn: "Very low milk supply leading to sucking fatigue",
                    descAr: "عندما ينخفض الإدرار كلياً ولا يحصل الرضيع على تدفق مشجع رغم المص المتكرر، يصاب الرضيع بالإحباط والإجهاد السريع فيمتنع غضباً.",
                    descEn: "If the milk flow is sluggish or poor, the infant must labor hard to obtain droplets, causing frustration and refusal to pull.",
                    solutionAr: "كثّفي شفط الحليب لزيادة العرض، مارسي المساج اللطيف الدائر أثناء الرصد، وحافظي كلياً على شرب السوائل بوفرة وعصائر طبيعية مروية.",
                    solutionEn: "Increase pumping frequency to dynamically trigger supply, massage breasts during nursing, and maintain high fluid intakes."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs hover:border-teal-200 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 dark:bg-rose-950/40 py-1 px-3 rounded-full">
                          {language === 'ar' ? `السبب رقم ${item.num}` : `Reason ${idx + 1}`}
                        </span>
                        <HelpCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      </div>
                      
                      <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                        {language === 'ar' ? item.titleAr : item.titleEn}
                      </h4>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                        {language === 'ar' ? item.descAr : item.descEn}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5 space-y-2 bg-slate-50/50 dark:bg-[#0f1717] -mx-5 -mb-5 p-5 rounded-b-3xl">
                      <span className="text-[10px] font-extrabold text-teal-600 dark:text-teal-300 block uppercase tracking-wider">
                        {language === 'ar' ? '💡 الحل الطبي والدعم الموصى به:' : '💡 Clinical Solution & Support:'}
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                        {language === 'ar' ? item.solutionAr : item.solutionEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* General Supportive MOH Advice Box */}
              <div className="border border-teal-200 dark:border-teal-900 bg-gradient-to-br from-teal-50 dark:from-teal-950/40 dark:to-[#162222] to-emerald-50 rounded-3xl p-6 sm:p-8 space-y-4 max-w-4xl mx-auto">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-teal-100/95 dark:bg-teal-950/70 flex items-center justify-center text-teal-700 dark:text-teal-300">
                    <Info className="w-6 h-6" />
                  </span>
                  <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                    {language === 'ar' ? 'إرشادات عامة عند امتناع الطفل عن الرضاعة:' : 'Core Guidance When Baby Refuses Breastfeeding:'}
                  </h4>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-200 space-y-2 leading-relaxed font-light" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  <p>
                    {language === 'ar' 
                      ? '١. التحلي التام بالصبر والهدوء؛ فمخاوف وقلق الأم المرضعة يتم نقله كيميائياً ونفسياً للطفل مباشرة ويزيد توتره.'
                      : '1. Stay extremely calm. Maternal stress cortisol transfers emotionally to the baby, which amplifies refusal behaviors.'}
                  </p>
                  <p>
                    {language === 'ar' 
                      ? '٢. قومي بإرضاع الطفل في بيئة هادئة ومظلمة أو قليلة الإضاءة خالية من الأصوات الصاخبة والتشتيت المحيط.'
                      : '2. Perform feeding sessions in quiet, dimly lit rooms free from background clutter, siblings noise, or loud TVs.'}
                  </p>
                  <p>
                    {language === 'ar' 
                      ? '٣. لا تضغطي كلياً على رأس الطفل أو تدخلي الثدي عنوة؛ دعي الأمر يتم بطبعه الطبيعي، اعرضي طفلك على الطبيب لاستكشاف أي مسبب عضوي.'
                      : '3. Never push baby\'s head aggressively or force the nipple into their mouth. Offer comforting touch and verify organic issues with your health worker.'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: Breastfeeding and the Working Mother */}
          {activeSubTab === 'working' && (
            <motion.div
              key="working-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              {/* Layout Intro */}
              <div className="text-center max-w-xl mx-auto space-y-2" id="working-mother-heading">
                <h3 className="font-display font-black text-lg sm:text-2xl text-slate-800 dark:text-slate-100">
                  {language === 'ar' ? 'الرضاعة الطبيعية والأم العاملة' : 'Breastfeeding & The Working Mother'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'ar' 
                    ? 'دليلك المتكامل للتخطيط المسبق والتوفيق الناجح بين مسيرتك المهنية والتزامك الفطري بتقديم الأفضل لطفلك.'
                    : 'Your structured blueprint to plan ahead and seamlessly balance your career goals with your commitment to nurturing your newborn.'}
                </p>
              </div>

              {/* Three-Phase Preparedness Track */}
              <div className="space-y-6" id="working-mother-phases">
                <h4 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 border-e-4 border-teal-500 pe-3">
                  {language === 'ar' ? 'خارطة العودة الآمنة للعمل (خطوة بخطوة):' : 'Step-by-Step Back-to-Work Roadmap:'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Phase 1 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs relative hover:border-teal-200 transition-colors flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center font-black text-xs">
                        ٠١
                      </span>
                      <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                        {language === 'ar' ? 'المرحلة الأولى: أثناء الحمل' : 'Phase 1: During Pregnancy'}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {language === 'ar' 
                          ? 'تحدثي مع مشرف عملك مبكراً لإحاطتهم بنية الرضاعة وتأمين ساعة الرضاعة القانونية، بالإضافة لتهيئة المعدات المطلوبة مثل مضخات الحليب المناسبة وحافظات النقل.'
                          : 'Discuss with your employer early about your breastfeeding plans, legally guaranteed nursing hour, and prepare tools like reliable breast pumps and thermal storage.'}
                      </p>
                    </div>
                  </div>

                  {/* Phase 2 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs relative hover:border-teal-200 transition-colors flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center font-black text-xs">
                        ٠٢
                      </span>
                      <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                        {language === 'ar' ? 'المرحلة الثانية: في إجازة الأمومة' : 'Phase 2: During Maternity Leave'}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {language === 'ar' 
                          ? 'قبل عودتك للعمل بـأسبوعين أو ثلاثة، ابدئي بشفط وتخزين الحليب لبناء كنز واحتياطي وفير. درّبي طفلك على تناول الحليب المشفوط بالكوب المفتوح أو ملعقة صغيرة من شخص آخر يرعاه.'
                          : 'Two to three weeks prior to resumption, build your supply buffer by expressing and freezing milk. Introduce the expressed milk via small cup or spoon by a relative.'}
                      </p>
                    </div>
                  </div>

                  {/* Phase 3 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs relative hover:border-teal-200 transition-colors flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center font-black text-xs">
                        ٠٣
                      </span>
                      <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                        {language === 'ar' ? 'المرحلة الثالثة: بعد العودة للعمل' : 'Phase 3: Back at Work'}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {language === 'ar' 
                          ? 'اشفطي حليبك بانتظام في العمل (كل ٣-٤ ساعات) لتلافي تحجر الثدي والحفاظ على وتيرة الإدرار. احتفظي بالحليب المشفوط في ثلاجة العمل أو حقيبة تجميد حرارية لنقله للمنزل.'
                          : 'Express systematically (every 3-4 hours) at work to secure continuous lactation flow. Store the milk in the workplace fridge or dynamic cooling packets.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Standard Safe Expressed Storage Card */}
              <div className="border border-teal-200 dark:border-teal-900 bg-teal-500/5 dark:bg-teal-950/50 rounded-3xl p-6 sm:p-8 space-y-6" id="working-mother-preservation">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 text-end sm:text-start">
                    <span className="text-[10px] bg-teal-100 dark:bg-teal-950/70 text-teal-900 dark:text-teal-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
                      {language === 'ar' ? 'معايير الصلاحية المعتمدة لسلامة حليب الأم' : 'Breast Milk Standard Storage Safe Times'}
                    </span>
                    <h4 className="font-display font-black text-base sm:text-lg text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'الدليل الوطني لتخزين وحفظ حليب الأم المشفوط' : 'National Breast Milk Preservation & Thawing Protocols'}
                    </h4>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-xs bg-white dark:bg-[#162222] text-teal-700 dark:text-teal-300 border border-teal-100 dark:border-teal-900 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5">
                      <Snowflake className="w-3.5 h-3.5" />
                      {language === 'ar' ? 'تحت التبريد الآمن' : 'Preserved Safely'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Item 1 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                        {language === 'ar' ? 'درجة حرارة الغرفة المكيفة (١٦-٢٦°م)' : 'Air-conditioned Room (16-26°C)'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-slate-800 dark:text-slate-100">٤ - ٦ {language === 'ar' ? 'ساعات' : 'Hours'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'في الأجواء الباردة أو المكيفة، يبقى الحليب بأمان كافٍ للطفل بعيداً عن مصادر الحرارة وأشعة الشمس.'
                        : 'Safe for the baby within this limit, provided there is an active cooling AC system.'}
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        {language === 'ar' ? 'حقيبة التبريد مع قوالب الثلج (١٥°م)' : 'Cooler Bag with Ice Packs (15°C)'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-700"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-teal-700 dark:text-teal-300">حتى ٢٤ {language === 'ar' ? 'ساعة' : 'Hours'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'ممتازة للأم العاملة لنقل الحليب المشفوط بأمان من العمل للبيت في حافظة عازلة للحرارة.'
                        : 'Crucial for commuting and safely transporting expressed bottles from the office to your home.'}
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        {language === 'ar' ? 'ثلاجة التبريد بالداخل (٢-٤°م)' : 'Refrigerator Back Shelves (2-4°C)'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-500 dark:bg-teal-950/50"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-teal-700 dark:text-teal-300">٥ - ٨ {language === 'ar' ? 'أيام' : 'Days'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'تخزينه بالجزء الخلفي العميق للرف لتجنب الحرارة المتقلبة عند الفتح المتكرر لباب البراد.'
                        : 'Store at the deep back of the shelves to secure high temperature stability.'}
                    </p>
                  </div>

                  {/* Item 4 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        {language === 'ar' ? 'فريزر الثلاجة ذات الباب الواحد' : 'One-Door Fridge Freezer'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-700"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-teal-700 dark:text-teal-300">حتى ٢ {language === 'ar' ? 'أسبوعين' : 'Weeks'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'الجزء المخصص للثلج بالثلاجة المشتركة؛ يوفر حفظاً مريحاً للتناول القريب على مدار الأسبوعين.'
                        : 'The built-in freezer box of a single-door refrigerator keeps milk fresh for up to 14 days.'}
                    </p>
                  </div>

                  {/* Item 4.5 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
                        {language === 'ar' ? 'فريزر الثلاجة بابين منفصلين' : 'Two-Door Separated Freezer'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-700"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-teal-700 dark:text-teal-300">حتى ٤ {language === 'ar' ? 'أشهر' : 'Months'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'حفظ متميز طويل الأجل، ويفضل كتابة التاريخ بوضوح على أكياس الحفظ لتناول الحليب الأقدم فالأحدث.'
                        : 'Safeguards the unique active enzymes and components for long duration feeds.'}
                    </p>
                  </div>

                  {/* Item 5 */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3 hover:border-teal-200 transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-teal-900 dark:text-teal-300">
                        {language === 'ar' ? 'المجمد المستقل ديپ فريزر (-١٩°م)' : 'Deep Standalone Freezer (-19°C)'}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-900"></span>
                    </div>
                    <div className="py-1">
                      <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">٦ - ١٢ {language === 'ar' ? 'شهراً' : 'Months'}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'مثالي لبناء مخزون استراتيجي آمن ومستمر طوال العام للعودة المستقرة لبيئة العمل والدراسة.'
                        : 'Maintains long-term stability under severe freezing temperatures.'}
                    </p>
                  </div>
                </div>

                {/* Warning / Thawing rules */}
                <div className="bg-white dark:bg-[#162222] rounded-2xl p-4 sm:p-5 border border-teal-100 dark:border-teal-900 flex gap-3 items-start text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center shrink-0 text-teal-600 dark:text-teal-300 mt-0.5">
                    <Info className="w-4 h-4" />
                  </div>
                  <div className="space-y-1.5 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                    <h5 className="font-display font-black text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                      {language === 'ar' ? 'البروتوكول الآمن لإذابة وتسخين الحليب المشفوط:' : 'Certified Thawing and Warming Guidelines:'}
                    </h5>
                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300 ps-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <li>
                        {language === 'ar' 
                          ? 'إذابة الثلج بالتجريف غير المباشر: عِبر نقله للثلاجة المعتادة طوال الليل، أو تفريغ الوعاء في ماء دافئ لطيف حتى يصبح مناسباً.'
                          : 'Gentle Thawing: Transfer containers to the normal refrigerator compartments overnight, or place under running lukewarm tap water.'}
                      </li>
                      <li>
                        <strong className="text-rose-700 dark:text-rose-200">{language === 'ar' ? '🚫 يمنع منعاً باتاً:' : '🚫 Strictly Forbidden:'} </strong>
                        {language === 'ar' 
                          ? 'استعمال الميكروويف أو غلي حليب الأم أبداً؛ تلافياً لتفتيت الخلايا والأجسام المناعية الحية وفقدان القيمة الغذائية.'
                          : 'Never boil expressed human milk or use microwaves, as harsh high temperatures immediately consume clinical live antibodies and cause hotspots.'}
                      </li>
                      <li>
                        {language === 'ar' 
                          ? 'تجنبي إعادة تجميد الحليب الذي تفكك من الثلج بالكامل، ويتوجب استهلاكه خلال ٢٤ ساعة أو التخلص منه.'
                          : 'Avoid refreezing milk once fully thawed. Consume within 24 hours of thawing or discard the excess.'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Common Misconceptions (Myth vs Fact) */}
          {activeSubTab === 'myths' && (
            <motion.div
              key="myths-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              
              {/* Myth Intro */}
              <div className="text-center max-w-xl mx-auto space-y-2">
                <h3 className="font-display font-black text-lg sm:text-xl text-slate-800 dark:text-slate-100">
                  {language === 'ar' ? 'تفنيد المعتقدات والأخطاء الشائعة بالرضاعة' : 'Debunking Common Lactation Misconceptions'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'ar' 
                    ? 'بسبب تناقل شائعات ومفاهيم خاطئة قد تفشل الرضاعة الطبيعية مبكراً. ندحض هنا تلك المعتقدات ونقدم الرد العلمي السليم المستند للأدلة الإرشادية المعتمدة لسلامة طفلك.'
                    : 'A lot of nursing attempts fail prematurely due to outdated, unscientific myths. Learn the medical facts sourced from BFHI and certified national materials.'}
                </p>
              </div>

              {/* Myth Interactive Accordion/Card Grid with Flip action */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="myths-interactive-grid">
                {myths.map((item, idx) => {
                  const isFlipped = flippedMyths[idx] || false;
                  return (
                    <div 
                      key={idx}
                      onClick={() => toggleMyth(idx)}
                      className={`relative border rounded-3xl p-6 transition-all duration-300 cursor-pointer select-none flex flex-col justify-between min-h-[220px] ${
                        isFlipped 
                          ? 'bg-emerald-500/5 dark:bg-emerald-950/40 border-emerald-300 shadow-sm' 
                          : 'bg-rose-500/5 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 hover:border-rose-300 hover:shadow-xs'
                      }`}
                    >
                      <div className="space-y-4">
                        
                        {/* Status Label Badges */}
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                            isFlipped ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200'
                          }`}>
                            {isFlipped 
                              ? (language === 'ar' ? '✔ الحقيقة العلمية الطبية' : '✔ Scientific Fact') 
                              : (language === 'ar' ? '❌ معتقد خاطئ شائع' : '❌ Outdated Myth')
                            }
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400">
                            {language === 'ar' ? 'اضغطي للتغيير' : 'Tap to reveal'}
                          </span>
                        </div>

                        {/* Card Content with animation */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={isFlipped ? 'fact' : 'myth'}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.15 }}
                            className="space-y-2"
                          >
                            {!isFlipped ? (
                              <h4 className="font-display font-medium text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                                {language === 'ar' ? item.mythAr : item.mythEn}
                              </h4>
                            ) : (
                              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                                {language === 'ar' ? item.factAr : item.factEn}
                              </p>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Source/Credit Footer */}
                      <div className="border-t border-slate-100/80 pt-3 mt-4 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-400">
                        <span>
                          <strong>{language === 'ar' ? 'المصدر: ' : 'Source: '}</strong>
                          {language === 'ar' ? item.source : 'National Clinical Guidelines'}
                        </span>
                        <span className="underline decoration-teal-400 font-bold text-teal-600 dark:text-teal-300">
                          {isFlipped 
                            ? (language === 'ar' ? 'عرض الاعتقاد' : 'Show Myth') 
                            : (language === 'ar' ? 'عرض الرد الطبي' : 'Show Fact')
                          }
                        </span>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Ministry Logo Banner Accent / Warning */}
              <div className="border border-amber-200 dark:border-amber-900/60 bg-amber-500/5 dark:bg-amber-950/40 rounded-3xl p-6 sm:p-8 space-y-3 max-w-3xl mx-auto text-center">
                <div className="w-10 h-10 rounded-full bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                  <XSquare className="w-5 h-5" />
                </div>
                <h4 className="font-display font-black text-sm sm:text-base text-slate-800 dark:text-slate-100">
                  {language === 'ar' ? 'تحذير هام لسلامة الرضيع: خطر الحليب الحيواني البقري' : 'Critical Warning: Animal Cow Milk Hazards'}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
                  {language === 'ar' 
                    ? 'تنبّه دائرة التغذية وصحة الطفل الأمهات بشدة وتمنعهن بالكامل من تقديم حليب الأبقار أو الماعز للطفل الذي لم يتجاوز عمر السنة طعاماً بديلاً أو مكملاً؛ وذلك لصعوبة هضمه وحمله الزائد من بروتين الكازين (٨٠٪) المسبب للمغص، وافتقاره الكلي للحديد والفيتامينات، واحتماله العالي لإصابة الكلى والنزيف المعوي الصامت.'
                    : 'The Ministry strongly prohibits the administration of plain animal or raw cows/goats milk for infants below 12 months. Early animal nutrition inflicts severe renal loads due to oversized protein densities (Casein up to 80%), causing intestinal bleeding, metabolic loads, and extreme iron deprivation.'}
                </p>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* High-Definition Position Illustration Preview Modal */}
      <AnimatePresence>
        {zoomedPosition && (
          <div 
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setZoomedPosition(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#162222] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-[#0f1717]">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-black text-teal-700 dark:text-teal-300 bg-teal-100/80 dark:bg-teal-950/70 px-2.5 py-1 rounded-full">
                    {language === 'ar' ? 'دليل الرضاعة المعتمد' : 'Certified Clinical Guide'}
                  </span>
                  <h3 className="font-display font-black text-base sm:text-lg text-slate-800 dark:text-slate-100">
                    {language === 'ar' ? zoomedPosition.titleAr : zoomedPosition.titleEn}
                  </h3>
                </div>
                <button 
                  onClick={() => setZoomedPosition(null)}
                  className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 dark:text-slate-400 hover:text-slate-800 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* High-Definition Illustration View */}
              <div className="p-6 bg-gradient-to-b from-rose-50/40 via-white to-slate-50/40 flex items-center justify-center border-b border-slate-100 dark:border-slate-800">
                <div className="w-64 max-w-full sm:w-80 aspect-[3/4] bg-white dark:bg-[#162222] rounded-3xl p-3 shadow-xs border border-rose-100/70 dark:border-rose-900/60 flex items-center justify-center">
                  <img 
                    src={zoomedPosition.image}
                    alt={language === 'ar' ? zoomedPosition.titleAr : zoomedPosition.titleEn}
                    className="w-full h-full object-contain select-none drop-shadow-sm rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Details & Medical Steps */}
              <div className="p-6 space-y-4 overflow-y-auto">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-light">
                  {language === 'ar' ? zoomedPosition.descAr : zoomedPosition.descEn}
                </p>

                <div className="bg-teal-50/60 dark:bg-teal-950/50 rounded-2xl p-4 border border-teal-100/80 dark:border-teal-900 space-y-2">
                  <span className="text-xs font-extrabold text-teal-900 dark:text-teal-300 block uppercase tracking-wider">
                    {language === 'ar' ? 'إجراءات التطبيق الطبي والعملي:' : 'Application Steps:'}
                  </span>
                  <ul className="text-xs space-y-2 text-slate-700 dark:text-slate-200" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                    {(language === 'ar' ? zoomedPosition.pointsAr : zoomedPosition.pointsEn).map((pt: string, pIdx: number) => (
                      <li key={pIdx} className="flex gap-2 items-start">
                        <CornerDownLeft className={`w-3.5 h-3.5 text-teal-600 dark:text-teal-300 flex-shrink-0 mt-0.5 ${language === 'en' && 'rotate-180'}`} />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
