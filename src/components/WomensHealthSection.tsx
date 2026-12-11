/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Heart, 
  Activity, 
  Sparkles, 
  Wind, 
  Thermometer, 
  Droplets, 
  Dumbbell, 
  Smile, 
  Layers, 
  Calendar, 
  Info,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Eye,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Breast Cancer self-examination step type
interface SelfExamStep {
  id: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  bulletsAr: string[];
  bulletsEn: string[];
}

export default function WomensHealthSection() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'breast' | 'cervical' | 'menopause'>('breast');
  const [activeSelfExamMode, setActiveSelfExamMode] = useState<'mirror' | 'shower' | 'lying'>('mirror');
  const [activeSymptom, setActiveSymptom] = useState<string | null>('hot-flashes');

  // Self exam steps devant le miroir
  const mirrorSteps: SelfExamStep[] = [
    {
      id: 1,
      titleAr: "الخطوة ١: تأملي ثدييكِ ويداكِ بجانبكِ",
      titleEn: "Step 1: Check with arms at your sides",
      descAr: "قفي أمام المرأة براحة ويديّك مسترخيتين بجانب جسمك. ابحثي عن أي تقلبات في المظهر العام.",
      descEn: "Stand comfortably in front of a mirror with your arms relaxed at your sides. Inspect for any changes in overall appearance.",
      bulletsAr: [
        "هل هناك تغير طارئ ومفاجئ في تماثل وصورة الثديين؟",
        "ابحثي عن تشوهات واضحة، انبعاجات، أو تقشر في الجلد.",
        "راقبي شكل ولون الحلمة وإذا كانت مسحوبة جزئياً للداخل."
      ],
      bulletsEn: [
        "Is there a sudden change in symmetry or shape between breasts?",
        "Look for visible contour distortion, skin dimpling, or scaling.",
        "Observe the nipple color/direction and if it is inverted."
      ]
    },
    {
      id: 2,
      titleAr: "الخطوة ٢: ارفعي ذراعيّكِ للأعلى",
      titleEn: "Step 2: Raise your arms overhead",
      descAr: "ارفعي كلا الكفين خلف رأسك بالتناوب لتمديد العضلات وتأملي الأجزاء السفلية وجنب الإبطين.",
      descEn: "Slowly raise arms high above your head to stretch the breast tissue and inspect the lower margins.",
      bulletsAr: [
        "يساهم هذا الرفع في كشف أي انكماشات خفية أسفل نسيج الثدي.",
        "تأملي الهلال السفلي لكل ثدي بدقة للتأكد من المرونة الكاملة للمنطقة.",
        "راقبي تماثل الارتفاع الطبيعي والانسجام الحركي للجلد."
      ],
      bulletsEn: [
        "Raising arms reveals hidden contraction under the breast tissues.",
        "Inspect the lower curvature carefully to confirm clear mobility.",
        "Monitor even alignment and skin reaction as you stretch."
      ]
    },
    {
      id: 3,
      titleAr: "الخطوة ٣: ضعي يديّكِ على الخصر مع الشد",
      titleEn: "Step 3: Hands on hips with shoulder flex",
      descAr: "اضغطي بفخامة وقوة باليدين فوق عظمي الحوض مع دفع المرفقين والكتفين للأمام.",
      descEn: "Press hands firmly down on your waist and flex your shoulders and elbows forward.",
      bulletsAr: [
        "هذه الحركة تقبض عضلات الصدر لتوضح أي أورام تسبب شد نسيج الجلد.",
        "لا تنزعجي من وجود اختلاف تناسق طفيف؛ فالحجم غير متماثل تماماً في أغلب الحالات الطبيعية.",
        "تأكدي من خلو الجلد من الانبعاج الكأسي أو مظهر يشبه قشرة البرتقالة."
      ],
      bulletsEn: [
        "This flexes chest muscles to highlight deep lumps that tug the skin.",
        "Do not panic over minor asymmetry; breasts are naturally slightly uneven.",
        "Ensure there is no skin puckering or a texture resembling orange peel."
      ]
    },
    {
      id: 4,
      titleAr: "الخطوة ٤: الانحناء للأمام مع تمديد الذراعين",
      titleEn: "Step 4: Lean forward with arms forward",
      descAr: "انحني جزئياً للأمام مع مد الذراعين مستقيمين لتتركي الثديين يتدليان بحرية تامة.",
      descEn: "Lean forward gently, extending arms so breasts swing free of the chest wall.",
      bulletsAr: [
        "راقبي انسيابية التدلي وتساوي التمدد.",
        "إذا لاحظتِ أن جزءاً معيناً مشدود ومثبت ولا يتدلى بعفوية، فهذا مؤشر لمراجعة الطبيبة.",
        "ابحثي عن تشوهات على الجوانب الخارجية عند الترقوة وأسفل الإبط."
      ],
      bulletsEn: [
        "Observe flow alignment and even suspension.",
        "If one part remains tight/bound and fails to hang freely, get a clinical check.",
        "Assess contours along the chest boundaries and upper ribs."
      ]
    }
  ];

  // Self exam steps sous la douche
  const showerSteps: SelfExamStep[] = [
    {
      id: 1,
      titleAr: "البلل بالماء المعتدل ورغوة الصابون",
      titleEn: "Wet skin with soap & warm water",
      descAr: "يساعد ملمس الماء الدافئ والصابون اللطيف أصابع اليد على الانزلاق بسلاسة فائقة لكشف الكتل.",
      descEn: "Slippery wet skin allows pads of fingers to glide smoothly to isolate deep nodules.",
      bulletsAr: [
        "ارفعي يدكِ اليسرى خلف رأسكِ كلياً لتفريد الثدي الأيسر.",
        "استعملي باطن أصابع اليد اليمنى (الثلاثة الوسطى) للتحسس الفعلي المنسق.",
        "اعتمدي حركات دائرية هادئة حول النسيج من الخارج وتناقصاً للحلمة."
      ],
      bulletsEn: [
        "Raise your left hand fully behind your neck to flatten the tissue.",
        "Use the flat pads of your opposite right hand fingers (the middle three).",
        "Employ gentle circular strokes starting from outside border inward."
      ]
    },
    {
      id: 2,
      titleAr: "التحسس المنهجي والضغط ثلاثي المستويات",
      titleEn: "Pressure layers & systematic sweep",
      descAr: "تحسسي جميع أجزاء الثدي بالتسلسل من عظمة الترقوة حتى أسفل الضلوع وبمحاذاة الصدر.",
      descEn: "Examine the entire area from collarbone down to the ribs and across to the axilla.",
      bulletsAr: [
        "استعملي ضغطاً خفيفاً في البداية لفحص المنقوشة الجلدية والطبقات السطحية.",
        "اضغطي بضغط متوسط، ثم ضغطاً عميقاً للوصول لغدد الحليب العميقة وقرب عضلات جدار الصدر.",
        "قفي بشكل مستقر وتأكدي من تغطية الإبط ومجرى العقد الليمفاوية."
      ],
      bulletsEn: [
        "Apply light pressure first to assess superficial tissue layers.",
        "Increase to medium and deep pressure to reach deep milk ducts.",
        "Hold steady and ensure coverage of the armpits and lymph paths."
      ]
    }
  ];

  // Self exam steps في وضعية الاستلقاء
  const lyingSteps: SelfExamStep[] = [
    {
      id: 1,
      titleAr: "الاستلقاء مع وسادة تحت الكتف المعني",
      titleEn: "Lie down with a small back pillow",
      descAr: "الاستلقاء يسهل توزيع نسيج الثدي بالتساوي فوق جدار القفص الصدري، مما يجعله رقيقاً وسهلا للفحص العيادي.",
      descEn: "Lying down flattens the breast tissue evenly over the rib cage, making it thinner and highly accessible.",
      bulletsAr: [
        "ضعي وسادة صغيرة لطيفة أو منشفة مطوية تحت لوح كتفك الأيسر لتسوية الانحناء.",
        "ارفعي ذراعكِ اليسرى خلف رقبتكِ لشد وتسطيح ثديك الأيسر ليكون جاهزاً.",
        "استخدمي اليد اليمنى المقابلة للتحسس، ثم بدّلي عند فحص الثدي الأيمن بوضع الوسادة لليمين."
      ],
      bulletsEn: [
        "Place a small pillow or folded towel under your left shoulder blade.",
        "Drape your left arm behind your head to stretch the breast flat.",
        "Use your opposite right hand, swapping for the other side afterward."
      ]
    },
    {
      id: 2,
      titleAr: "تفقّد الحلمة والإبط بدقة متناهية",
      titleEn: "Check nipple discharge & axillary node",
      descAr: "اضغطي برقة ولطف على الحلمة بين السبابة والإبهام لملاحظة وجود أي تصريف غير اعتيادي.",
      descEn: "Squeeze the nipple tissue gently between your forefinger and thumb to inspect for fluids.",
      bulletsAr: [
        "تأكدي من عدم خروج سوائل مائية، صفراء، أو دموية من الحلمتين.",
        "امسحي تحت الإبط بدوائر عميقة للبحث عن تورم أو غدد متصلبة.",
        "سجلي أي ملاحظة في مفكرة خاصة لاستشارة الطبيب دون قلق."
      ],
      bulletsEn: [
        "Check that there is no amber, bloody, or clear fluid discharge.",
        "Sweep high into the armpit in vertical patterns to search for firm nodes.",
        "Keep normal notes in a small health diary and share with your clinician."
      ]
    }
  ];

  // Menopause Symptoms and Clinical Solutions Data
  const symptomsData = [
    {
      id: "hot-flashes",
      titleAr: "الفورات والهبات الساخنة والتعرق",
      titleEn: "Hot Flashes & Night Sweats",
      descAr: "شعور مفاجئ بالحرارة الشديدة في الجزء العلوي أو كامل الجسد يرافقه خفقان، قشعريرة، تعرق ليلي غزير ومزعج، بسبب تذبذب هرمون الأستروجين.",
      descEn: "Sudden wave of deep thermal heat across the chest & face accompanied by palpitations, chills, and nocturnal hyperhidrosis triggered by estrogen decay.",
      icon: Thermometer,
      solutionsAr: [
        "شرب الكثير من الماء البارد والعصائر الطبيعية لترطيب الجسم وخفض الحرارة بشكل دوري.",
        "غسل الوجه والرقبة بماء مائل للبرودة أو الاستحمام الفاتر فور الشعور بالنوبة.",
        "تجنبي المشروبات الساخنة جداً، الأطعمة الغنية بالبهارات الحارة والجو المشحون حرارياً.",
        "ارتدي ملابس قطنية خفيفة طبقات يسهل نزعها، ووفر تهوية ومكيفات هواء جيدة للغرف.",
        "الإكثار من تناول منتجات الصويا وبذور الكتان الغنية بالأستروجين النباتي الطبيعي (Phytoestrogens)."
      ],
      solutionsEn: [
        "Sip chilled water or fresh fruit juices regularly to support thermal homeostasis.",
        "Splash cool water on your face and neck or take lukewarm baths immediately.",
        "Avoid steaming hot drinks, heavily spiced foods, and direct exposure to muggy air.",
        "Layer your clothing with breathable light cotton garments that are easy to adjust.",
        "Integrate soy products and flaxseeds, which contain natural phytoestrogens."
      ]
    },
    {
      id: "vaginal-dryness",
      titleAr: "جفاف المهبل وآلام الجماع",
      titleEn: "Vaginal Dryness & Painful Intercourse",
      descAr: "يتسبب تراجع هرمونات الأستروجين بقلة الإفرازات الطبيعية ورقة أنسجة المهبل، مما يؤدي لجفاف شديد، حكة، وآلام أثناء العلاقة الزوجية.",
      descEn: "Decline in circulating estrogen thins of the vaginal wall, causing irritation, persistent dryness, and dynamic discomfort during intercourse.",
      icon: Droplets,
      solutionsAr: [
        "الاستعانة بالمراهم والجل المرطب المائي الآمن والخالي من العطور (Water-based lubricants).",
        "استشارة الطبيبة المتخصصة لوصف تحاميل أو كريمات الأستروجين الموضعي المجددة للخلايا.",
        "الحفاظ على نظافة المنطقة باستعمال ماء دافئ فقط لتلافي تهييج الصابون الكيميائي الجاف.",
        "الاستمرار في تفاصيل الممارسات الحميمية الزوجية يعزز مرونة وتدفق الدورة الدموية للمنطقة."
      ],
      solutionsEn: [
        "Use high-quality, fragrance-free, water-based vaginal lubricants for comfort.",
        "Consult your gynecologist for localized, low-dose vaginal estrogen creams.",
        "Cleanse the vaginal area using warm water alone; avoid harsh commercial scented soaps.",
        "Maintaining regular intimacy stimulates local blood flow and preserves tissue elasticity."
      ]
    },
    {
      id: "urinary-issues",
      titleAr: "سلس البول وضعف عضلات الحوض",
      titleEn: "Urinary Incontinence & Pelvic Laxity",
      descAr: "ارتخاء عضلات الحوض والمسالك البولية يتسبب بفيضان تسرب البول المفاجئ (الجهدي أو الإلحاحي) عند السعال، الضحك، أو العطاس.",
      descEn: "Relaxation of supportive pelvic floor muscles and urethra leading to involuntary urine leak during sudden movements, coughing, or laughing.",
      icon: Activity,
      solutionsAr: [
        "الالتزام الصارم بممارسة تمارين كيجل (Kegel Exercises) لتقوية عضلات قاع الحوض ثلاث مرات يومياً.",
        "تقليل شرب السوائل المحتوية على الكافيين والتوقف عن الكحول للتخفيف من تهيج المثانة.",
        "المحافظة الدائمة على الوزن المثالي لتخفيف الضغط الفيزيائي المستمر على المثانة والحوض.",
        "تجنب حمل الأوزان الثقيلة ومقاومة الإمساك عبر شرب الماء وتناول الألياف بكثرة."
      ],
      solutionsEn: [
        "Perform Kegel Exercises (pelvic contractions) for 10-15 minutes, three times daily.",
        "Minimize caffeine intake and stop taking alcohol to prevent bladder overactivity.",
        "Maintain a healthy weight to decrease mechanical pressure on the pelvic structures.",
        "Avoid lifting heavy objects and manage chronic constipation via fiber and plenty of fluids."
      ]
    },
    {
      id: "osteoporosis",
      titleAr: "وقاية وهشاشة العظام",
      titleEn: "Osteoporosis & Bone Integrity",
      descAr: "انخفاض الأستروجين يسرع بشكل دراماتيكي معدل سحب الكالسيوم وفقدان كثافة النسيج العظمي، مما يجعل المرأة عرضة لكسور الحوض والرسغ.",
      descEn: "Rapid loss of bone mineral density (BMD) due to withdrawal of bone-protective estrogen, accentuating skeletal fracture risks in hips, wrists, and spine.",
      icon: Dumbbell,
      solutionsAr: [
        "الحرص على تناول الأغذية المعززة بالكالسيوم وفيتامين د (الحليب، الألبان، السبانخ، اللوز، السردين).",
        "ممارسة التمارين الرياضية الحاملة للوزن والمقاومة مثل المشي السريع، صعود الدرج، أو التدريبات البسيطة.",
        "تجنب تام للتدخين ومشروبات الكحول التي تعيق توازن وسلامة خلايا تكوين العظام.",
        "استشيري الطبيب المختص لإجراء فحص كثافة العظام (DEXA Scan) ومعرفة ما إذا كنتِ بحاجة لمكملات.",
        "التعرض اليومي لأشعة الشمس الخفيفة غير المباشرة (في الصباح أو قبل الغروب) لتوليد فيتامين د الطبيعي."
      ],
      solutionsEn: [
        "Eat plenty of calcium and vitamin D rich foods (dairy products, fortified cereals, spinach, almonds).",
        "Engage in weight-bearing exercises like brisk walking, taking stairs, or light resistance training.",
        "Completely cease smoking and omit alcohol which obstruct the mineral pathways.",
        "Ask your physician about scheduling a DEXA bone scan to map your bone mineral density level.",
        "Get brief everyday safe exposure to sunshine (morning or late afternoon) to boost natural vitamin D synthesis."
      ]
    },
    {
      id: "mood-swings",
      titleAr: "التقلبات المزاجية والقلق والنوم",
      titleEn: "Mood Swings, Anxiety & Sleep Problems",
      descAr: "تقلبات هرمونية ونفسية ناتجة عن التغير الحيوي والشعور بالتقدم في السن، تتسبب بأرق، ضيق صدر، قلق واكتئاب مؤقت.",
      descEn: "Intermittent phases of mental tension, sleep disruptions, and mood liability influenced by hormonal flux and feelings towards biological aging milestones.",
      icon: Smile,
      solutionsAr: [
        "تعلم وممارسة مهارات الاسترخاء، التأمل الواعي، وفن التنفس العميق والبطيء اليومي.",
        "مشاركة المشاعر والحديث الجدّي مع الزوج، العائلة، والأصدقاء لتأمين طاقة الدعم النفسي.",
        "التركيز على رسائل التقبل والتوكيدات الإيجابية مثل: 'أنا أحب جسدي ونفسي، وهي مرحلة راحة وعطاء'.",
        "تجنب تناول المشروبات المنبهة (قهوة، شاي، مشروبات طاقة) قبل النوم بـ ٥ ساعات لحماية النوم.",
        "مراجعة الطبيب النفسي أو الطبيبة المعالجة لتقييم المنافع المحتملة للعلاج الهرموني التعويضي (HRT)."
      ],
      solutionsEn: [
        "Adopt progressive deep-breathing patterns, light stretches, and daily relaxation rituals.",
        "Communicate your feelings openly with your spouse, family, or trusted supportive groups.",
        "Feed your mind with self-affirming thoughts like: 'I respect my body, this is a beautiful era of golden rest'.",
        "Omit stimulating caffeine (coffee, black tea, energy drinks) at least 5-6 hours before bedtime.",
        "Seek medical advice to discuss if Hormone Replacement Therapy (HRT) could help stabilize mental wellbeing."
      ]
    }
  ];

  return (
    <div className="space-y-10 py-4" id="womens-health-section-main">
      {/* Visual Elegant Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-radial from-rose-500 to-rose-700 p-6 sm:p-10 text-white shadow-md" id="womens-health-header-banner">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative max-w-2xl space-y-3 z-10 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <span className="text-[10px] bg-white/20 border border-white/15 px-3.5 py-1 rounded-full font-black uppercase tracking-wider inline-block">
            {language === 'ar' ? 'الدليل الوطني الشامل لمرحلة الرشد وصحة المرأة' : 'National Comprehensive Women’s Wellness Manual'}
          </span>
          <h2 className="font-display font-black text-xl sm:text-3xl tracking-tight leading-tight">
            {language === 'ar' ? 'صحة المرأة وسن الأمان' : "Women's Health & The Golden Era of Safety"}
          </h2>
          <p className="text-xs sm:text-sm text-rose-50/90 leading-relaxed font-medium">
            {language === 'ar' 
              ? 'دليل وقائي متكامل وموثق طبياً للكشف المبكر عن سرطان الثدي وعنق الرحم، وإرشادات الرعاية الذاتية الشاملة وحماية العظام لصنع مرحلة حياة مفعمة بالصحة، والعطاء والوئام.'
              : 'A certified, medically reviewed clinical manual for early detection of breast & cervical cancer, as well as menopause self-care blueprints to enrich your vitality and bone comfort.'}
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs bar */}
      <div className="flex flex-col md:flex-row gap-2.5 bg-slate-100 dark:bg-slate-800/70 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-xs max-w-4xl mx-auto" id="womens-health-tab-bar">
        {/* Tab 1 */}
        <button
          onClick={() => setActiveTab('breast')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'breast' 
              ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>{language === 'ar' ? 'سرطان الثدي والفحص الذاتي' : 'Breast Cancer & Self-Exam'}</span>
        </button>

        {/* Tab 2 */}
        <button
          onClick={() => setActiveTab('cervical')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'cervical' 
              ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{language === 'ar' ? 'سرطان عنق الرحم (مسحة PAP)' : 'Cervical Cancer & Pap Smear'}</span>
        </button>

        {/* Tab 3 */}
        <button
          onClick={() => setActiveTab('menopause')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'menopause' 
              ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 hover:bg-white/40'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>{language === 'ar' ? 'دليل سن الأمان وجدول الحلول' : 'Menopause & Wellness Guide'}</span>
        </button>
      </div>

      {/* Render Workspace Content according to chosen tab with AnimatePresence */}
      <div className="max-w-6xl mx-auto" id="womens-health-workspace">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: Breast Cancer Info & Self-Exam steps */}
          {activeTab === 'breast' && (
            <motion.div
              key="breast-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Highlights Left Column */}
                <div className="lg:col-span-1 space-y-6">
                  {/* early detection badge card */}
                  <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-3xl p-6 space-y-4">
                    <span className="text-[10px] bg-rose-500 dark:bg-rose-950/40 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                      {language === 'ar' ? 'حقيقة طبية راسخة' : 'Certified Clinical Fact'}
                    </span>
                    <h3 className="font-display font-black text-rose-900 dark:text-rose-200 text-base sm:text-lg leading-snug">
                      {language === 'ar' ? 'سرطان الثدي: الكشف المبكر ينقذ الحياة!' : 'Early Detection Saves Lives!'}
                    </h3>
                    <div className="py-2">
                      <span className="text-3xl font-black text-rose-500 font-mono">%٩٥+</span>
                      <p className="text-xs text-slate-700 dark:text-slate-200 font-bold mt-1">
                        {language === 'ar' ? 'نسبة الشفاء الكامل في مراحله الأولى' : 'Cure rate in early clinical stages'}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'تؤكد الإحصائيات والدراسات الطبية الوطنية المعتمدة أن سرطان الثدي هو الأعلى شيوعاً محلياً، لكن كشفه مبكراً يضمن نسب شفاء تقترب من الشفاء التام وبوسائل علاجية أسهل بكثير.'
                        : 'Official data confirms breast cancer is common, but identifying changes early elevates recovery rates above 95%.'}
                    </p>
                  </div>

                  {/* screening steps summary */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 border-e-3 border-rose-500 pe-2.5">
                      {language === 'ar' ? 'ثالوث الكشف المبكر المعتمد:' : 'The Standard Screening Triad:'}
                    </h4>
                    
                    <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">١</span>
                        <div>
                          <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'الفحص الذاتي الشهري:' : 'Monthly Self-Exam:'}</strong>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">{language === 'ar' ? 'لجميع النساء شهرياً من سن العشرين لتأمل واكتشاف التغيرات.' : 'Every month for all women age 20+.'}</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">٢</span>
                        <div>
                          <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'الفحص السريري (الكلينيكي):' : 'Clinical Breast Exam:'}</strong>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">{language === 'ar' ? 'مرة كل ثلاث سنوات (حتى سن ٤٠)، ثم سنوياً في المراكز الصحية لتفقد النسيج.' : 'Once every 3 years up to age 40, then annually by a trained doctor.'}</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">٣</span>
                        <div>
                          <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'أشعة الماموجرام (Mammogram):' : 'Mammogram Radiography:'}</strong>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">{language === 'ar' ? 'سلسلة تصوير دورية سنوياً أو كل سنتين للسيدات للفئة العمرية (٤٠ - ٦٩ سنة).' : 'Every 1-2 years for women age 40 to 69.'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Warning symptoms indicators */}
                  <div className="bg-amber-500/5 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-3xl p-5 sm:p-6 space-y-3">
                    <h4 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <AlertCircle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-300" />
                      <span>{language === 'ar' ? 'أعراض تستدعي طلب المشورة فوراً:' : 'Urgent Warning Signs to Check:'}</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'تغيرات قد تكون ورماً حميداً أو التهابات، لكن إهمالها يمنع التعافي العاجل. راجعي الطبيبة عند ملاحظة:'
                        : 'Most changes are benign cysts or normal glands, but early review guarantees complete security.'}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-bold pe-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <li>{language === 'ar' ? 'ظهور كتلة صلبة أو تضخم غريب بالثدي أو تحت الإبط.' : 'Appearance of a painless lump or thickening.'}</li>
                      <li>{language === 'ar' ? 'إفرازات مائية، دموية، أو حليبية غير حليب الرضاعة الطبيعي.' : 'Discharge of watery, bloody, or milk fluid (non-nursing).'}</li>
                      <li>{language === 'ar' ? 'تغير مفاجئ ومستمر في حجم أو معالم جلد الثدي.' : 'Sudden contour asymmetry or size changes.'}</li>
                      <li>{language === 'ar' ? 'احمرار مفرط، خشونة، أو مظهر جلد يشبه قشور الحمضيات.' : 'Persistent redness, scabs, or dimpled skin texture.'}</li>
                      <li>{language === 'ar' ? 'انكماش، شد، أو انكفاء حلمة الثدي للداخل كلياً.' : 'Nipple retraction, inversion, or local skin pulling.'}</li>
                    </ul>
                  </div>
                </div>

                {/* Right / Steps Tab Center Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Step-by-step Monthly Self exam guide layout */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                    <div className="space-y-1.5 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <span className="text-[10px] bg-rose-50 dark:bg-rose-950/40 text-rose-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
                        {language === 'ar' ? 'الفحص الذاتي الشهري خطوة بخطوة' : 'Monthly Breast Self-Exam Steps'}
                      </span>
                      <h3 className="font-display font-black text-base sm:text-xl text-slate-800 dark:text-slate-100">
                        {language === 'ar' ? 'أتقني خطوات الفحص المنزلي الثلاثة المعتمدة' : 'Master the Approved Home Self-Examination'}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {language === 'ar' 
                          ? 'يفضل إجراء هذا الفحص شهرياً في الأسبوع الأول من انتهاء الدورة الشهرية (لسهولة الفحص وغياب الاحتقان). وفي حال انقطاع الدورة بسن الأمان، حددي يوماً ثابتاً في أول كل شهر (مثل اليوم الأول) للالتزام.'
                          : 'Conduct this check monthly 3-5 days after your period (when tenderness is minimal). Post-menopause, choose a fixed calendar day (like the 1st of every month).'}
                      </p>
                    </div>

                    {/* mode switcher sub buttons */}
                    <div className="flex bg-slate-100 dark:bg-slate-800/70 p-1.5 rounded-xl gap-2 text-xs font-bold" id="self-exam-mode-switch">
                      <button 
                        onClick={() => setActiveSelfExamMode('mirror')}
                        className={`flex-1 py-2 px-3 rounded-lg text-center transition-all cursor-pointer ${activeSelfExamMode === 'mirror' ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200'}`}
                      >
                        {language === 'ar' ? '١. أمام المرآة' : '1. In Front of Mirror'}
                      </button>
                      <button 
                        onClick={() => setActiveSelfExamMode('shower')}
                        className={`flex-1 py-2 px-3 rounded-lg text-center transition-all cursor-pointer ${activeSelfExamMode === 'shower' ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200'}`}
                      >
                        {language === 'ar' ? '٢. تحت الدش' : '2. In the Shower'}
                      </button>
                      <button 
                        onClick={() => setActiveSelfExamMode('lying')}
                        className={`flex-1 py-1.5 px-3 rounded-lg text-center transition-all cursor-pointer ${activeSelfExamMode === 'lying' ? 'bg-rose-500 dark:bg-rose-950/40 text-white shadow-xs' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200'}`}
                      >
                        {language === 'ar' ? '٣. وضعية الاستلقاء' : '3. Lying Down'}
                      </button>
                    </div>

                    {/* Mode Panels */}
                    <div className="pt-2">
                      <AnimatePresence mode="wait">
                        {activeSelfExamMode === 'mirror' && (
                          <motion.div
                            key="mode-mirror"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -5 }}
                            transition={{ duration: 0.15 }}
                            className="space-y-6"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {mirrorSteps.map((step) => (
                                <div key={step.id} className="border border-slate-200/80 rounded-2xl p-5 hover:border-rose-400 transition-colors bg-slate-50/20">
                                  <div className="space-y-2">
                                    <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                      <span className="w-5 h-5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center font-mono font-black text-[10px]">
                                        {step.id}
                                      </span>
                                      <span>{language === 'ar' ? step.titleAr : step.titleEn}</span>
                                    </h5>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                      {language === 'ar' ? step.descAr : step.descEn}
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-bold pe-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                      {(language === 'ar' ? step.bulletsAr : step.bulletsEn).map((bullet, bIdx) => (
                                        <li key={bIdx}>{bullet}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {activeSelfExamMode === 'shower' && (
                          <motion.div
                            key="mode-shower"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -5 }}
                            transition={{ duration: 0.15 }}
                            className="space-y-5"
                          >
                            <div className="bg-rose-50/50 dark:bg-rose-950/40 border border-rose-100/50 dark:border-rose-900/60 rounded-2xl p-4 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
                              {language === 'ar' 
                                ? '💡 الفحص بالتحسس اللمسي تحت الدش مرن للغاية ويكشف الكتل النسيجية الدقيقة والصلبة بسبب تراجع الاحتكاك بفضل المياه والصابون.'
                                : '💡 Examination under soapy water makes it incredibly easy for finger pads to isolate persistent irregularities.'}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {showerSteps.map((step) => (
                                <div key={step.id} className="border border-slate-200/80 rounded-2xl p-5 hover:border-rose-400 transition-colors bg-slate-50/20">
                                  <div className="space-y-2">
                                    <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                      <span className="w-5 h-5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center font-mono font-black text-[10px]">
                                        {step.id}
                                      </span>
                                      <span>{language === 'ar' ? step.titleAr : step.titleEn}</span>
                                    </h5>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                      {language === 'ar' ? step.descAr : step.descEn}
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-bold pe-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                      {(language === 'ar' ? step.bulletsAr : step.bulletsEn).map((bullet, bIdx) => (
                                        <li key={bIdx}>{bullet}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {activeSelfExamMode === 'lying' && (
                          <motion.div
                            key="mode-lying"
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -5 }}
                            transition={{ duration: 0.15 }}
                            className="space-y-5"
                          >
                            <div className="bg-rose-50/50 dark:bg-rose-950/40 border border-rose-100/50 dark:border-rose-900/60 rounded-2xl p-4 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
                              {language === 'ar' 
                                ? '💡 يوصى بوضعية الاستلقاء بشدة على وجه خاص إذا كان حجم الصدر ممتلئاً أو كبيراً، حيث تساهم الجاذبية في تسوية النسيج وضغطه بالتساوي على القفص الصدري لتسهيل كشف العقد.'
                                : '💡 Lying flat is strongly advised for larger breasts, as gravity flattens the glandular architecture across the rib cage uniformly.'}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {lyingSteps.map((step) => (
                                <div key={step.id} className="border border-slate-200/80 rounded-2xl p-5 hover:border-rose-400 transition-colors bg-slate-50/20">
                                  <div className="space-y-2">
                                    <h5 className="font-display font-black text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                      <span className="w-5 h-5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center font-mono font-black text-[10px]">
                                        {step.id}
                                      </span>
                                      <span>{language === 'ar' ? step.titleAr : step.titleEn}</span>
                                    </h5>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                      {language === 'ar' ? step.descAr : step.descEn}
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-bold pe-1.5" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                      {(language === 'ar' ? step.bulletsAr : step.bulletsEn).map((bullet, bIdx) => (
                                        <li key={bIdx}>{bullet}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* How to act upon lumps */}
                    <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 bg-rose-50/20 dark:bg-rose-950/40 space-y-1">
                      <h6 className="font-display font-extrabold text-[11px] text-rose-800 dark:text-rose-200 uppercase tracking-wider">
                        {language === 'ar' ? '⚠️ ماذا تفعلين إذا تحسستِ كتلة أو تضخماً؟' : '⚠️ What to do if you find a lump?'}
                      </h6>
                      <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        {language === 'ar'
                          ? 'تنفسي بعمق، لا داعي للذعر؛ فـ ٨ من أصل ١٠ كتل مكتشفة تنتهي لكونها تكيسات مائية حميدة أو تغيرات طبيعية بنسيج غدد الحليب. كل ما عليكِ هو مراجعة أقرب مجمع صحي أو طبيبة اختصاصية لتطبيق الفحص الكلينيكي وصورة الموجات الصوتية (التلفزيون) للتأكد المطمئن والكامل.'
                          : 'Stay calm. 80% of lumps are harmless benign cysts or hormonal growths. Simply visit your healthcare facility to rule out any risk with an ultrasound or clinical check.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Cervical Cancer Early Detection */}
          {activeTab === 'cervical' && (
            <motion.div
              key="cervical-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Intro, definition & stats */}
                <div className="lg:col-span-1 space-y-6">
                  {/* clinical background card */}
                  <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-3xl p-6 space-y-3">
                    <span className="text-[10px] bg-rose-500 dark:bg-rose-950/40 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                      {language === 'ar' ? 'فحص عنق الرحم (Pap Smear)' : 'Cervical Cancer Screening'}
                    </span>
                    <h3 className="font-display font-black text-rose-900 dark:text-rose-200 text-base sm:text-lg leading-snug">
                      {language === 'ar' ? 'سرطان عنق الرحم: الوقاية تبدأ بمسحة بسيطة!' : 'Highly Preventable Disease'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'يعتبر من أكثر سرطانات الجهاز التناسلي النسائي التي يمكن كشف تغيراتها السابقة للمرض بسهولة بالغة. فحص خلايا منطقة عنق الرحم يحدد وجود أي امتداد لخلل خلوي قبل تحوله الكلي بسنوات عديدة.'
                        : 'Cervical cancer develops slow and silent, taking years to progress. A timely routine Pap smear pinpoints pre-cancerous cellular variants early.'}
                    </p>
                  </div>

                  {/* Causes and HPV block */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-3">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <Info className="w-4 h-4 text-rose-500" />
                      <span>{language === 'ar' ? 'السبب الأهم والمحفز الرئيسي:' : 'Primary Biological Cause:'}</span>
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'تُعزى الغالبية العظمى لسرطان عنق الرحم (أكثر من ٩٥٪) إلى الإصابة المزمنة بالأنماط عالية الخطورة من فيروس الورم الحليمي البشري (HPV) الذي ينتقل بالاتصال.'
                        : 'Over 95% of cervical cancer clinical cases trace back directly to high-risk subtypes of the Human Papillomavirus (HPV).'}
                    </p>
                    <div className="p-3.5 bg-slate-50 dark:bg-[#0f1717] rounded-xl space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'عوامل تزيد خطر الإصابة بالعدوى ونشاطها:' : 'Additional Risk Factors:'}</strong>
                      <ul className="list-disc list-inside space-y-1 leading-relaxed">
                        <li>{language === 'ar' ? 'العلاقات والنشاط الجنسي المبكر خارج إطار الزواج.' : 'Early or unprotected intercourse outside marriage.'}</li>
                        <li>{language === 'ar' ? 'تعدد شركاء العلاقة الزوجية أو إصابة الشريك بعدوى نشطة.' : 'Partner exposure to multiple risk profiles.'}</li>
                        <li>{language === 'ar' ? 'ضعف الجهاز المناعي التام (مثل نقص المناعة أو الأدوية المثبطة).' : 'Immune compromise or immunosuppresive drugs.'}</li>
                        <li>{language === 'ar' ? 'التدخين (حيث تؤثر سموم النيكوتين والقطران على خلايا الرحم).' : 'Smoking, as tobacco toxins concentrate locally.'}</li>
                        <li>{language === 'ar' ? 'إصابات سابقة بسرطانات الفرج، المهبل، أو المسالك.' : 'History of adjacent genital tract malignancies.'}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right / Pap smear process & Prep */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Detailed Pap smear guide */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                    <div className="space-y-1.5 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <span className="text-[10px] bg-rose-50 dark:bg-rose-950/40 text-rose-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
                        {language === 'ar' ? 'بروتوكول مسحة عنق الرحم' : 'Standard PAP Smear Protocol'}
                      </span>
                      <h4 className="font-display font-black text-rose-900 dark:text-rose-200 text-sm sm:text-base leading-snug">
                        {language === 'ar' ? 'ما هي مسحة عنق الرحم؟ وكيف يجري التحضير لها؟' : 'How is a Pap Smear Done & Prepared?'}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {language === 'ar'
                          ? 'هي فحص روتيني وعلاجي يوصي به الأطباء لجميع المتزوجات ابتداءً من عمر ٢٥ سنة إلى ٤٩ سنة، ويجب تكراره دورياً بانتظام كل ٣ إلى ٥ سنوات لبلوغ الأمان الكامل.'
                          : 'A painless preventive sample collected dynamically from your cervical surface, recommended for married women age 25 to 49, repeated every 3 to 5 years.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Precautions & Preparation */}
                      <div className="bg-slate-50/50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3.5">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 border-e-3 border-rose-500 pe-2 inline-block">
                          {language === 'ar' ? 'التحضير والاشتراطات قبل الفحص:' : 'Required Screening Preparations:'}
                        </h5>
                        <ul className="list-decimal list-inside space-y-2 text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-semibold">
                          <li>
                            {language === 'ar' 
                              ? 'موعد الفحص المختار: يجب أن يكون بعد انتهاء الدورة الشهرية بخمسة أيام على الأقل.' 
                              : 'Timing: Ensure the screen is scheduled at least 5 days post-menstruation.'}
                          </li>
                          <li>
                            {language === 'ar' 
                              ? 'عدم أخذ عينات مسحة PAP مطلقاً أثناء فترة النفاس إلا عقب مرور ٦ أسابيع من الولادة.' 
                              : 'Post-delivery: Delay screening until 6 weeks post-partum.'}
                          </li>
                          <li>
                            {language === 'ar' 
                              ? 'الامتناع الكامل عن استخدام أي كريمات مهبلية، أو تحاميل، أو دش مهبلي لمدة ٢٤ ساعة قبل الموعد.' 
                              : 'Avoid creams: Skip any vaginal tablets, creams, or douches 24-48 hours prior.'}
                          </li>
                          <li>
                            {language === 'ar' 
                              ? 'تجنب العلاقة الحميمة الزوجية بمدة يوم كامل مسبق قبل إجراء المسحة.' 
                              : 'Abstinence: Avoid sexual intercourse for 24 hours leading up to the test.'}
                          </li>
                        </ul>
                      </div>

                      {/* What happens during testing */}
                      <div className="bg-slate-50/50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3.5">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 border-e-3 border-rose-500 pe-2 inline-block">
                          {language === 'ar' ? 'خطوات إجراء الفحص بالمركز الصحي:' : 'The Clinical Procedure Steps:'}
                        </h5>
                        <ol className="list-decimal list-inside space-y-2 text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          <li>
                            <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'الوضعية المريحة:' : 'Comfortable alignment:'} </strong>
                            {language === 'ar' ? 'تستلقي السيدة فوق سرير الفحص المعتدل الاستقرار وبمنتهى الاسترخاء.' : 'Client lies relaxed on the clinical bed.'}
                          </li>
                          <li>
                            <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'توسيع الرؤية:' : 'Speculum placement:'} </strong>
                            {language === 'ar' ? 'تدخل الطبيبة أداة بلاستيكية طبية ناعمة للاستكشاف لرؤية وتحديد جدار عنق الرحم بسلاسة.' : 'Clinician guides a sterile speculum (plastic/metal) gently.'}
                          </li>
                          <li>
                            <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'أخذ العينة الفراشية:' : 'Soft brush sweep:'} </strong>
                            {language === 'ar' ? 'تجمع خلايا سطحية رقيقة بفرشاة بالغة الصغر والنعومة دون أدنى شعور بالألم أو تسببه لخدوش.' : 'A tiny, extra-soft screening brush sweeps cells painlessly.'}
                          </li>
                          <li>
                            <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'الإرسال للمختبر:' : 'Lab transit:'} </strong>
                            {language === 'ar' ? 'توضع المسحة في وعاء سائل خاص وترسل للمختبر الباثولوجي المعتمد لتقصي الخلايا.' : 'The collected sample goes to pathologist labs in minutes.'}
                          </li>
                        </ol>
                      </div>
                    </div>

                    {/* After effects & Results meaning */}
                    <div className="bg-rose-500/5 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-2xl p-5 space-y-3.5">
                      <h5 className="font-display font-bold text-xs text-rose-900 dark:text-rose-200">
                        {language === 'ar' ? '💡 قراءة وفهم النتائج والآثار الجانبية:' : '💡 Understanding Normal vs Abnormal Results & Side Effects:'}
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        <div className="space-y-1">
                          <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'الآثار الجانبية الممكنة:' : 'Mild Side Effects:'}</strong>
                          <p>{language === 'ar' ? 'لا تعاني الغالبية من أي عرض، لكن نزول قطرات دم طفيفة ومؤقتة تتبدد خلال يومين هو أمر طبيعي وفسيولوجي كلياً ولا يحمل دافعاً للقلق.' : 'Most experience no symptoms; negligible spot bleeding wrapping up in 48 hours is perfectly benign.'}</p>
                        </div>
                        <div className="space-y-1">
                          <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? 'تفسير طبيب المختبر:' : 'Decoding the Lab Outcome:'}</strong>
                          <p>{language === 'ar' ? 'النتيجة الطبيعية تعني تكرار المسحة بعد ٣ سنوات. النتيجة غير الطبيعية تعني مجرد وجود التهابات أو خلايا نشطة تتطلب تفقد المتابعة قبل تحولها لسرطان.' : 'Normal results mean a standard 3-year track. Abnormal results mean simple localized changes requiring care.'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: Menopause / Age of Safety Symptoms & Solutions Grid */}
          {activeTab === 'menopause' && (
            <motion.div
              key="menopause-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Definition, Family support & HRT */}
                <div className="lg:col-span-1 space-y-6">
                  {/* definition card */}
                  <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-3xl p-6 space-y-3">
                    <span className="text-[10px] bg-rose-500 dark:bg-rose-950/40 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                      {language === 'ar' ? 'تعريف طبي موثق وممكّن' : 'Medical Classification'}
                    </span>
                    <h3 className="font-display font-black text-rose-900 dark:text-rose-200 text-base sm:text-lg leading-snug">
                      {language === 'ar' ? 'سن الأمان: مطلع مرحلة الراحة والعطاء والتميز' : 'Menopause: Transition to Wisdom'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'تؤكد التوجيهات الطبية والإرشادية المعتمدة أن تسميتها هي \"سن الأمان\" لتلافي الاسم الخاطئ السلبي (سن اليأس). هي قفزة انتقالية تفاعلية فطرية وطبيعية بعد توقف المبيض وعمليات نزف الدورة لـ ١٢ شهراً متتالياً، تقع عادة بين سن ٤١ - ٥٥ عاماً.'
                        : 'Commonly known as the Golden Age. Formally designated Menopause, diagnosed clinically after 12 consecutive months of menstrual absence.'}
                    </p>
                  </div>

                  {/* Family and Social role */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-3">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'دور الأسرة والزوج الداعم والمجتمع:' : 'Essential Spousal & Family Support:'}
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                      {language === 'ar' 
                        ? 'تأقلم وتكامل المرأة مع التغيرات الحركية والهرمونية يرتبط ارتباطاً وثيقاً بتقدير من حولها وعائلتها (خاصة الزوج). توفير مساحة هادئة واسترخاء، وتجنب اللوم على تقلبات المزاج ومشاكل التوتر يضمن استقراراً نفسياً وجسدياً فائقاً.'
                        : 'Successful resolution of emotional and biological changes depends majorly on close spousal warmth and emotional validations from children.'}
                    </p>
                  </div>

                  {/* Hormone replacement brief */}
                  <div className="bg-amber-500/5 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-3xl p-5 space-y-3">
                    <h4 className="font-display font-black text-xs sm:text-sm text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                      <HelpCircle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-300" />
                      <span>{language === 'ar' ? 'العلاج الهرموني البديل (HRT):' : 'Hormone Replacement Therapy (HRT):'}</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {language === 'ar' 
                        ? 'يقوم على تعويض نقص الأستروجين والبروجسترون للحد من شدة الفورات الساخنة وتفتت نسيج العظام، لكن لابد من استشارة سريرية دقيقة مسبقة قبل تناولها لتفادي المخاطر النسبية.'
                        : 'Compensates low estrogen to curb flash currents and counter bone mineral attrition.'}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[10px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                      <li>{language === 'ar' ? 'يستمر العلاج من ٢-٤ سنوات لتخفيف الأعراض الحادة.' : 'Therapy typically runs for 2-4 years.'}</li>
                      <li>{language === 'ar' ? 'يتوجب إجراء مسحة عنق رحم وماموجرام سنوي قبل وخلاله.' : 'Prior Pap and mammograms are mandatory.'}</li>
                    </ul>
                  </div>
                </div>

                {/* Right Column / Interactive symptoms & clinical solution grid */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Grid layout title banner */}
                  <div className="bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                    <div className="space-y-1 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <span className="text-[10px] bg-rose-50 dark:bg-rose-950/40 text-rose-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
                        {language === 'ar' ? 'مستشاركِ الصحي لسن الأمان' : 'Interactive Menopause Clinician'}
                      </span>
                      <h4 className="font-display font-black text-slate-800 dark:text-slate-100 text-sm sm:text-base">
                        {language === 'ar' ? 'التعامل مع الأعراض: اختاري العرض لمعرفة المشورة والحل الطبي' : 'Symptom Guide: Click any dynamic marker to view certified clinical solutions'}
                      </h4>
                    </div>

                    {/* Symptoms Selector list */}
                    <div className="flex flex-wrap gap-2" id="menopause-symptom-switches">
                      {symptomsData.map((symptom) => {
                        const Icon = symptom.icon;
                        const isSelected = activeSymptom === symptom.id;
                        return (
                          <button
                            key={symptom.id}
                            onClick={() => setActiveSymptom(symptom.id)}
                            className={`flex items-center gap-2 py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                              isSelected 
                                ? 'bg-rose-500 dark:bg-rose-950/40 text-white border-rose-500 shadow-xs' 
                                : 'bg-slate-50 dark:bg-[#0f1717] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{language === 'ar' ? symptom.titleAr : symptom.titleEn}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Symptom Solution Box Panel */}
                    <div className="pt-2">
                      <AnimatePresence mode="wait">
                        {activeSymptom && (() => {
                          const currentSymptom = symptomsData.find(s => s.id === activeSymptom);
                          if (!currentSymptom) return null;
                          const Icon = currentSymptom.icon;
                          return (
                            <motion.div
                              key={currentSymptom.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.15 }}
                              className="border border-rose-100 dark:border-rose-900/60 bg-rose-500/5 dark:bg-rose-950/40 rounded-2xl p-5 sm:p-6 space-y-4"
                            >
                              <div className="flex items-start gap-4">
                                <span className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center shrink-0">
                                  <Icon className="w-5 h-5" />
                                </span>
                                <div className="space-y-1 text-end sm:text-start" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                  <h5 className="font-display font-black text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                                    {language === 'ar' ? currentSymptom.titleAr : currentSymptom.titleEn}
                                  </h5>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                                    {language === 'ar' ? currentSymptom.descAr : currentSymptom.descEn}
                                  </p>
                                </div>
                              </div>

                              <div className="border-t border-rose-100/50 dark:border-rose-900/60 pt-4 space-y-3">
                                <h6 className="font-display font-extrabold text-[11px] text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                                  {language === 'ar' ? '🛡️ المشورة والتعديلات الحياتية المقترحة للحل:' : '🛡️ Certified Clinical Solutions & Adjustments:'}
                                </h6>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {(language === 'ar' ? currentSymptom.solutionsAr : currentSymptom.solutionsEn).map((solution, sIdx) => (
                                    <div key={sIdx} className="bg-white dark:bg-[#162222] border border-slate-100/80 p-3.5 rounded-xl flex gap-2.5 items-start">
                                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                      <span className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                                        {solution}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })()}
                      </AnimatePresence>
                    </div>

                    {/* Pre-clinical check requirements summary */}
                    <div className="p-4 bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-800 dark:text-slate-100">{language === 'ar' ? '📋 الفحوصات الأساسية لتأمين سن الأمان الذهبي (قبل بدء العلاج):' : '📋 Vital Clinical Screens for Golden Era Wellbeing:'}</strong>
                      <p className="leading-relaxed">
                        {language === 'ar' 
                          ? 'استشيري طبيبتكِ لإجراء الفحوصات الأساسية سنوياً: فحص ضغط الدم، قياس الوزن، تحليل دهون الدم، مسحة عنق رحم دورية، وأشعة الماموجرام السنوية.'
                          : 'Verify your markers regularly: Blood pressure screenings, lipid panels, weight alignment checks, periodic Pap smear, and standard mammograms.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
