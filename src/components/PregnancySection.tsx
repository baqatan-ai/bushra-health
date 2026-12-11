/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Clock, 
  Sparkles, 
  Heart, 
  Dumbbell, 
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  ListTodo,
  AlertTriangle,
  Eye,
  Wind,
  Thermometer,
  Droplets,
  Zap,
  Activity,
  Smile,
  Info,
  PhoneCall,
  BookOpen,
  Brain,
  HeartHandshake
} from 'lucide-react';
import { PREGNANCY_WEEKS, PREGNANCY_SYMPTOMS, EXERCISE_GUIDELINES } from '../data/staticData';
import { PregnancyWeekData } from '../types';
import { useLanguage } from '../context/LanguageContext';
import PregnancyDueDateCalculator from './PregnancyDueDateCalculator';
import MaternalMentalHealthSection from './MaternalMentalHealthSection';

export default function PregnancySection() {
  const { language } = useLanguage();
  const { week: weekParam } = useParams<{ week?: string }>();
  const [selectedWeek, setSelectedWeek] = useState<number>(12);

  useEffect(() => {
    if (!weekParam) return;
    const parsed = Number(weekParam);
    if (!Number.isFinite(parsed)) return;
    const available = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40];
    const nearest = available.reduce((prev, curr) =>
      Math.abs(curr - parsed) < Math.abs(prev - parsed) ? curr : prev
    );
    setSelectedWeek(nearest);
  }, [weekParam]);
  // Focused single-topic view state to avoid stacking all pregnancy modules vertically
  const [activePregTopic, setActivePregTopic] = useState<'guides' | 'danger' | 'calculator' | 'exercise'>('guides');
  const [activeTrimesterExercise, setActiveTrimesterExercise] = useState<number>(2);
  const [activeEduTab, setActiveEduTab] = useState<'changes' | 'guide' | 'labor' | 'booklets' | 'mental-health'>('booklets');
  const [activeEduTrimester, setActiveEduTrimester] = useState<number>(1);
  const [selectedBooklet, setSelectedBooklet] = useState<'early' | 'mid' | 'late' | 'postpartum'>('early');
  const [activeBookletFaq, setActiveBookletFaq] = useState<number | null>(null);

  const currentWeekRaw = PREGNANCY_WEEKS.find(w => w.week === selectedWeek) || PREGNANCY_WEEKS[2];

  const isRtl = language !== 'en';

  // ----------------------------------------------------
  // TRANSLATION MAPS FOR THE 40-WEEKS DATA
  // ----------------------------------------------------
  const getFetalTranslation = (week: number) => {
    if (language !== 'en') {
      return {
        babySize: currentWeekRaw.babySizeAr,
        babySizeComparison: currentWeekRaw.babySizeComparisonAr,
        motherChanges: currentWeekRaw.motherChangesAr,
        importantTips: currentWeekRaw.importantTipsAr,
        stageLabel: currentWeekRaw.trimester === 1 ? 'الأول (المبكر)' : currentWeekRaw.trimester === 2 ? 'الثاني (المتوسط)' : 'الثالث (المخاض والتهيؤ)'
      };
    }

    const dict: Record<number, { babySize: string, babySizeComparison: string, motherChanges: string, importantTips: string[], stageLabel: string }> = {
      4: {
        babySize: 'Size of a poppy seed / tiny sesame seed (about 1 mm)',
        babySizeComparison: 'Tiny Sesame Seed',
        motherChanges: 'The fertilized egg implants firmly into the lush uterine wall. You may experience minor spotting or brief cramps. Estrogen and hCG levels begin climbing.',
        importantTips: [
          'Start taking daily 400 mcg of Folic Acid immediately to help protect against future neural tube defects.',
          'Formally avoid any medications without professional prescription and evaluation.',
          'Eliminate nicotine or second-hand exposure; limit caffeine strictly.'
        ],
        stageLabel: 'First Trimester (Early)'
      },
      8: {
        babySize: 'Size of a fresh raspberry / strawberry (about 1.6 cm)',
        babySizeComparison: 'Wild Blueberry / Strawberry',
        motherChanges: 'Morning sickness symptoms may peak. You might experience minor fatigue, aversions to strong smells, and gradual expansion of the uterus, which is now the size of a lemon.',
        importantTips: [
          'Consume frequent small meals; keep dry crackers by your bedside for quick relief before getting up.',
          'Ensure hydration by drinking at least 8 to 10 cups of pure water daily.',
          'Book your first ultrasound scan to listen to the fetal heartbeat.'
        ],
        stageLabel: 'First Trimester (Early)'
      },
      12: {
        babySize: 'Size of a lime or smooth plum (about 5.4 cm)',
        babySizeComparison: 'Small Key Lime',
        motherChanges: 'Organs are almost fully mapped. Sickness symptoms drop as the second trimester nears. Uterine muscles adapt and expand.',
        importantTips: [
          'Stick to your prenatal vitamins and review early genetic safety screeners with your physician.',
          'Enjoy short, safe walking paths to sustain blood flow without muscular strain.',
          'Moisturize stretching skin areas to minimize development of marks.'
        ],
        stageLabel: 'First Trimester (Early)'
      },
      16: {
        babySize: 'Size of a rich avocado (about 11.6 cm)',
        babySizeComparison: 'Ripe Avocado',
        motherChanges: 'You regain systemic energy. Mild, fluttering feelings in the womb appear. A delicate, round bump starts to emerge below the waist.',
        importantTips: [
          'Rest primarily on your left side to secure blood and oxygen flow, avoiding compression of major blood vessels.',
          'Ensure adequate dietary calcium and iron intake.',
          'Routinely track your blood pressure values to identify early indicators of preeclampsia.'
        ],
        stageLabel: 'Second Trimester (Midway)'
      },
      20: {
        babySize: 'Size of a long banana (about 25.6 cm)',
        babySizeComparison: 'Medium Banana',
        motherChanges: 'You have reached the halfway mark! Your baby hears your heartbeat and external voices. Hair and eyebrows grow. Mild Braxton Hicks contractions may begin.',
        importantTips: [
          'This is the perfect timeline for an anatomy ultrasound scan to verify healthy baby progression.',
          'Talk and read stories daily; research exhibits babies respond to familiar parents\' audio tones.',
          'Massage and stretch leg muscles to block nocturnal muscle cramps.'
        ],
        stageLabel: 'Second Trimester (Midway)'
      },
      24: {
        babySize: 'Size of an ear of corn (about 30 cm)',
        babySizeComparison: 'Fresh Corn Cob',
        motherChanges: 'Lungs map and visual skin pigments solidify. Bladder capacity decreases as the baby presses down. Skin stretching may cause minor itchiness.',
        importantTips: [
          'The ideal window for gestational diabetes screenings (GTT tests) is between weeks 24 and 28.',
          'Soothe abdominal skin with cocoa butter or natural almond oil.',
          'Avoid standing still for prolonged intervals to relieve feet swelling.'
        ],
        stageLabel: 'Second Trimester (Midway)'
      },
      28: {
        babySize: 'Size of a large eggplant (about 37.6 cm)',
        babySizeComparison: 'Large Purple Eggplant',
        motherChanges: 'Welcome to the third trimester! Baby blinks and moves actively in response to outer lights. Heartburn or gastric reflux may increase due to baby size.',
        importantTips: [
          'Conquer heartburn by eating 5 or 6 smaller meals; avoid heavy or spicy foods close to sleep.',
          'Count kicks daily; you should easily count 10 movements in a span of 2 relaxed hours.',
          'Lean on a supportive body pillow to optimize lateral sleep alignments.'
        ],
        stageLabel: 'Third Trimester (Late / Pre-Labor)'
      },
      32: {
        babySize: 'Size of a butternut squash (about 42.4 cm)',
        babySizeComparison: 'Butternut Squash',
        motherChanges: 'The skeleton model solidifies but skull bones remain soft. Slight breathlessness is natural as the womb matches diaphragm spaces.',
        importantTips: [
          'Strengthen calcium resources to support baby bone calcification.',
          'Keep your hospital bag inventory ready; check off essentials.',
          'Perform slow, lateral rib breaths to promote lung expansion.'
        ],
        stageLabel: 'Third Trimester (Late / Pre-Labor)'
      },
      36: {
        babySize: 'Size of a large Romaine cabbage (about 47.4 cm)',
        babySizeComparison: 'Romaine Lettuce',
        motherChanges: 'Baby drops into the pelvic cavity to prepare for delivery, releasing diaphragm pressure but squeezing the lower bladder.',
        importantTips: [
          'Consult with your doctor regarding Group B Strep (GBS) swab protocols.',
          'Apply gentle pelvic floor relaxation stretches.',
          'Review birth plans and ensure critical hospital routes are clear.'
        ],
        stageLabel: 'Third Trimester (Late / Pre-Labor)'
      },
      40: {
        babySize: 'Size of a ripe round watermelon (about 51.2 cm)',
        babySizeComparison: 'Ripe Watermelon',
        motherChanges: 'Full term! The cervix prepares to soften, and natural nesting instincts peaks. Birth tracks stand ready.',
        importantTips: [
          'Be mindful of fluid leaks or true labor contraction patterns.',
          'Soothe nerves; excessive stress can inhibit natural oxytocin flows.',
          'Walk gently around the room to encourage pelvic descent.'
        ],
        stageLabel: 'Third Trimester (Late / Pre-Labor)'
      }
    };

    return dict[week] || {
      babySize: currentWeekRaw.babySizeAr,
      babySizeComparison: currentWeekRaw.babySizeComparisonAr,
      motherChanges: currentWeekRaw.motherChangesAr,
      importantTips: currentWeekRaw.importantTipsAr,
      stageLabel: 'Fetal Progression'
    };
  };

  const currentWeek = getFetalTranslation(selectedWeek);

  // ----------------------------------------------------
  // HOSPITAL BAG TRANSLATION HELPERS
  // ----------------------------------------------------
  const getBagItemText = (id: string, defaultText: string) => {
    if (language !== 'en') return defaultText;
    const bagItemMap: Record<string, string> = {
      'bag-mother-1': 'Active National ID or Medical Insurance documentation folder',
      'bag-mother-2': 'Loose, front-opening nursing gowns (2-3 pieces)',
      'bag-mother-3': 'Personal grooming supplies (soaps, toothbrushes, safe lotions)',
      'bag-mother-4': 'Highly absorbent sanitary maternity pads',
      'bag-mother-5': 'Supportive nursing brassieres and soft nipple pads',
      'bag-mother-6': 'Comfortable going-home clothing set',
      'bag-baby-1': 'Pure newborn cotton onesies and pajama sets (3-4 sets)',
      'bag-baby-2': 'Gentle, warm swaddling towels and blankets (2 pieces)',
      'bag-baby-3': 'Newborn medical-grade diapers and water-based baby wipes',
      'bag-baby-4': 'Soft newborn cotton gloves, booties, and hats',
      'bag-baby-5': 'Approved newborn car seat installed in vehicle',
      'bag-partner-1': 'National ID card and essential cash or payment cards',
      'bag-partner-2': 'Fast phone charging devices and portable power banks',
      'bag-partner-3': 'Comfortable clothing layers and hygienic toiletries',
      'bag-partner-4': 'Quick energizing snacks and hydration bottles'
    };
    return bagItemMap[id] || defaultText;
  };

  // ----------------------------------------------------
  // SYMPTOMS TRANSLATION HELPERS
  // ----------------------------------------------------
  const getSymptomsText = (index: number, sym: any) => {
    if (language !== 'en') {
      return {
        symptom: sym.symptomAr,
        why: sym.whyAr,
        remedies: sym.remediesAr
      };
    }
    const data = [
      {
        symptom: 'Morning Nausea & Sickness',
        why: 'Rising hCG and estrogen balance slows gastric activity and sharpens your olfactory senses.',
        remedies: [
          'Drink warm ginger infusions; eat dry biscuits or toast immediately before leaving your bed.',
          'Eat small, protein-rich snacks regularly to stabilize glucose levels.'
        ]
      },
      {
        symptom: 'Heartburn & Acid Reflux',
        why: 'Progesterone levels relax esophageal valves, allowing stomach acids to flow upwards.',
        remedies: [
          'Keep your head elevated during sleep with thick pillows; avoid heavy meals close to bedtime.',
          'Do not wash meals down with dense fluids; sip water between courses instead.'
        ]
      },
      {
        symptom: 'Nocturnal Leg Cramps',
        why: 'Imbalanced load patterns on leg muscles, sometimes triggered by calcium or magnesium adjustments.',
        remedies: [
          'Stretch your feet upwards (dorsiflexion) before sleep to extend calves.',
          'Boost magnesium and potassium intake with bananas, leafy greens, and nuts.'
        ]
      },
      {
        symptom: 'Fluid Retention & Swelling',
        why: 'Systemic blood volume expansion causing fluids to gather in your lower joints.',
        remedies: [
          'Elevate your legs above heart level when resting; prefer comfortable compression wear.',
          'Minimize tableside salt use and sustain healthy fluid intake to clear retention.'
        ]
      }
    ];
    return data[index] || { symptom: sym.symptomAr, why: sym.whyAr, remedies: sym.remediesAr };
  };

  // ----------------------------------------------------
  // EXERCISES TRANSLATION HELPERS
  // ----------------------------------------------------
  const getExerciseTranslation = (index: number, ex: any) => {
    if (language !== 'en') {
      return {
        title: ex.titleAr,
        overview: ex.overviewAr,
        safe: ex.safeExercisesAr,
        warnings: ex.warningsAr
      };
    }
    const exercises = [
      {
        title: 'First Trimester Fitness (Weeks 1 to 12)',
        overview: 'Focus on establishing a core breathing baseline, maintaining joint flexibility, and gentle walks to reduce stress.',
        safe: [
          'Light walking paths (20 to 30 minutes daily)',
          'Controlled Pelvic Floor (Kegel) pulse patterns',
          'Gentle lateral shoulder and hip stretches'
        ],
        warnings: [
          'High impact activities, sudden drops, or abdominal contacts',
          'Overheating or heavy, rapid workouts',
          'Holding your breath during exercises'
        ]
      },
      {
        title: 'Second Trimester Fitness (Weeks 13 to 26)',
        overview: 'Sustain moderate muscular activity, open your hip range, and avoid postures that involve lying completely flat on your back.',
        safe: [
          'Low-impact aquanatal swimming paths',
          'Seated moderate resistance bands or light dumbbells',
          'Upright prenatal spine extensions'
        ],
        warnings: [
          'Lying completely flat on your back (supine) after week 16',
          'Exercises requiring complex balances or posing slip risks',
          'Lifting heavy weights over your head'
        ]
      },
      {
        title: 'Third Trimester Fitness (Weeks 27 to 40)',
        overview: 'Nurture pelvic flexibilities, align hips, and study deep, meditative breathing patterns to prepare for labor.',
        safe: [
          'Gentle squats seated on a soft birthing ball',
          'Deep butterfly poses and open hip flexor stretches',
          'Slow evening strolls to encourage baby head descent'
        ],
        warnings: [
          'Over-straining or holding your breath',
          'Intense vertical jumps or deep spine bends',
          'Sudden changes in direction or high-impact balance tests'
        ]
      }
    ];
    // Find matching by index
    return exercises[index] || { title: ex.titleAr, overview: ex.overviewAr, safe: ex.safeExercisesAr, warnings: ex.warningsAr };
  };

  // ----------------------------------------------------
  // BOOKLET DATA STORAGE & ACCESS HELPERS (Oman MOH 2021)
  // ----------------------------------------------------
  const getBookletFaq = (booklet: 'early' | 'mid' | 'late' | 'postpartum') => {
    switch (booklet) {
      case 'early':
        return [
          {
            qAr: "ما هي العناصر الغذائية الهامة لحماية طفلي من التشوهات الخلقية؟",
            qEn: "What are the essential nutrients to protect my baby from birth defects?",
            aAr: "حمض الفوليك واليود هما أهم عنصرين في الأشهر الأولى لحماية الجهاز العصبي للجنين من التشوهات الخلقية والعيوب التركيبية.",
            aEn: "Folic acid and iodine are the two most crucial nutrients in the first group of months, protecting the baby's neural tube from congenital disorders.",
            tipsAr: [
              "تناول الأطعمة الغنية باليود مثل الأسماك والمأكولات البحرية والمأكولات الورقية.",
              "استخدام الملح البحري المدعم بمادة اليود دائماً في الطبخ وإعداد الطعام المنزلي.",
              "الالتزام بحبوب حمض الفوليك بالجرعة الموصى بها يومياً."
            ],
            tipsEn: [
              "Consume iodine-rich foods like ocean fish, seafood, and safety greens.",
              "Always prefer iodine-fortified tableside salt in home cooking activities.",
              "Take your daily prescribed folic acid supplement faithfully."
            ]
          },
          {
            qAr: "كيف أحصل على اليود من الغذاء وكيف أتأكد من كفاية طفلي؟",
            qEn: "How do I get iodine from food and secure my child's growth?",
            aAr: "اليود متواجد بوفرة في المنتجات الطبيعية البحرية كالمأكولات البحرية (السردين، الهامور، الروبيان) وفي ملح الطعام المدعم باليود لضمان كفايته للأم والجنين.",
            aEn: "Iodine is richly found in aquatic nature, such as fish and shrimp, and in salt containing iodine to guarantee steady thyroid synthesis.",
            tipsAr: [
              "تجنبي الملح غير المدعم باليود؛ اقرئي الملصق جيداً قبل الشراء.",
              "تناول الأسماك مرتين في الأسبوع كجزء من نظامك الغذائي الصحي."
            ],
            tipsEn: [
              "Avoid using unfortified salts; inspect labels carefully when purchasing.",
              "Incorporate fresh seafood into your weekly meal planner at least twice."
            ]
          },
          {
            qAr: "متى يحق لي البدء بحمض الفوليك؟ وكيف أعلم الجرعة؟",
            qEn: "When should I start Folic Acid, and how do I verify dosage?",
            aAr: "من الأفضل والأصح البدء بتناول حبوب حمض الفوليك قبل التخطيط للحمل بـ 3 أشهر، ثم الاستمرار عليه فور ثبوت الحمل وبانتظام ويجب مراجعة الطبيب لتحديد الجرعة الملائمة لحالتك.",
            aEn: "The optimal clinical baseline is to initiate Folic Acid 3 months prior to active family planning and continue early on once pregnancy is confirmed.",
            tipsAr: [
              "الأطعمة الغنية بالفوليك: الخضروات الورقية (السبانخ، الخس، الملفوف)، الطماطم، البيض، الموز، الكبد والكلى.",
              "تأكدي عند شراء الطحين المنزلي والخبز من كونه مدعماً بحمض الفوليك والحديد."
            ],
            tipsEn: [
              "Green assets like spinach, cabbage, tomatoes, eggs, bananas, liver, and kidneys are rich in folate.",
              "Verify that your baking flour or bread is officially fortified with folic acid and iron."
            ]
          },
          {
            qAr: "هل يمكنني ممارسة الرياضة في الأشهر الأولى من الحمل؟",
            qEn: "Can I safely engage in physical exercise in the first months?",
            aAr: "نعم، إن ممارسة التمارين الرياضية الخفيفة كالمشي بانتظام لمدة 20-30 دقيقة يومياً بمكان مهيأ أمر مهم للغاية لتنشيط الدورة الدموية وتوفير الأكسجين لرحمك ومحيط طفلك، ولكن استشيري طبيبتك أولاً.",
            aEn: "Yes, lightweight physical schedules like taking dynamic strolls for 20-30 minutes daily is highly productive to active blood flow.",
            tipsAr: [
              "المشي في الطقس المعتدل وتجنب درجات الحرارة العالية لعدم الإجهاد والجفاف.",
              "استشيري الدكتورة أولاً إذا عانيتِ سابقاً من مشاكل صحية أو إجهاض مهدد."
            ],
            tipsEn: [
              "Walk in pleasant weather conditions, bypassing heated slots to block fluid exhaustion.",
              "Always check with your care provider first if you had prior high-risk markers or bleeding."
            ]
          },
          {
            qAr: "أعاني من كثرة التبول والتبول اللاإرادي أحياناً، ما السبب؟",
            qEn: "I run to the bathroom frequently, is this normal behavior?",
            aAr: "كثرة التبول ظاهرة طبيعية جداً في الحمل نتيجة تمدد الرحم والضغط على المثانة، ولكن إذا رافق التبول ألم أو حرقة أو نزول قطرات دم فقد يدل على التهاب المسالك البولية ويجب استشارة الطبيبة فوراً.",
            aEn: "Urination frequencies naturally climb as the enlarging womb presses onto the bladder capsule. However, pain or bleeding requires immediate checks.",
            tipsAr: [
              "أكثري من السوائل نهاراً وقللي منها قبل النوم لتجنب الاستيقاظ المتكرر.",
              "التبول المصحوب بألم أو دم علامة خطر تستوجب فحص عينة البول ومزرعة بكتيرية."
            ],
            tipsEn: [
              "Sip fluids generously during daytime; limit heavy drinking right before sleep.",
              "Unalleviated pain during urination is an alert demanding urine analysis and culture checks."
            ]
          },
          {
            qAr: "أعاني من الغثيان واللوعة الصباحية، كيف أخفف من ذلك؟",
            qEn: "I experience morning nausea and sick sensations, what can help?",
            aAr: "الغثيان ناتج عن التغيرات الهرمونية الحادة؛ يمكن التغلب عليه بنصائح غذائية هامة مثل تجنب المعدة الفارغة وتقسيم وجبات اليوم بذكاء.",
            aEn: "Sensitivities are caused by early hormonal shifts. Can be eased with smart meal pacing and dry solids.",
            tipsAr: [
              "تناولي قطعتين من البسكويت المملح أو الخبز المحمص الجاف قبل النهوض من السرير صباحاً.",
              "تناولي 5 - 7 وجبات صغيرة خفيفة طوال اليوم بدلاً من 3 وجبات ثقيلة دسمة.",
              "تجنبي الروائح النفاذة والتوابل الثقيلة، واشربي السوائل والمياه بين الوجبات (وليس مع الطعام)."
            ],
            tipsEn: [
              "Dine on plain crackers or dry toast pieces 15 minutes before getting out of bed.",
              "Opt for 5 to 7 bite-sized meals throughout your day instead of 3 large dense feedings.",
              "Keep away from intense scents or spices; sip fluids exclusively between your food courses."
            ]
          }
        ];
      case 'mid':
        return [
          {
            qAr: "كيف أتجنب الإصابة بفقر الدم ونقص مخزون الحديد؟",
            qEn: "How do I prevent iron-deficiency anemia in the second stage?",
            aAr: "يزداد حجم الدم مع تقدم الحمل مما يتطلب كمية حديد مضاعفة؛ تجنب فقر الدم بالتركيز على اللحوم الحمراء والكبد وبدء أخذ حبوب الحديد من الشهر الرابع بانتظام.",
            aEn: "Maternal blood expanders call for doubled iron intake. Target meats, green leaves, and take your iron pills regularly starting month 4.",
            tipsAr: [
              "أغذية غنية بالحديد: اللحوم، الكبد، الكلى، صفار البيض، الخضروات ذات الأوراق الداكنة كالسبانخ، والفواكه المجففة.",
              "يجب أخذ حبوب الحديد والجرعة التكميلية بدءاً من الشهر الرابع بإشراف مباشر من الطبيبة."
            ],
            tipsEn: [
              "Select meats, liver, kidneys, egg yolks, dark green assets like spinach, and raisins.",
              "Maintain your iron tablet medication regimen starting from the first day of the 4th month."
            ]
          },
          {
            qAr: "هل تؤثر بعض عاداتي الغذائية اليومية على امتصاص جسمي للحديد؟",
            qEn: "Do my coffee and tea routines affect my body absorbing iron?",
            aAr: "نعم وبشدة! الشاي يثبط امتصاص الحديد بشكل لافت إذا شُرِب بعد الطعام مباشرة، بينما فيتامين (سي) يعزز الامتصاص ويسرعه.",
            aEn: "Yes! Drinking black tea immediately after solid meals stalls clear absorption of iron, while Vitamin C accelerates digestion.",
            tipsAr: [
              "تجنبي شرب الشاي بعد تناول الأكل مباشرة، واتركي فاصلاً لا يقل عن ساعتين.",
              "اشربي عصائر الحمضيات الطبيعية الغنية بفيتامين سي مثل عصير البرتقال أو الليمون الطازج مع حبوب الحديد أو الوجبات الغنية به."
            ],
            tipsEn: [
              "Refrain from black tea immediately post-menu; keep a clear 2-hour window.",
              "Take your daily iron tablets with fresh citrus juices like orange or lemonade to assist assimilation."
            ]
          },
          {
            qAr: "ما هو سبب ألم وحرق الصدر (الحموضة الارتجاعية)؟ وكيف أعالجها؟",
            qEn: "Why do I suffer intense heartburn, and what are home remedies?",
            aAr: "تحدث حرقة البلعوم والمعدة نتيجة ارتخاء الصمام العلوي للمعدة تحت تأثير هرمونات الحمل الوفيرة، مما يسهل تسرب أحماض الهضم الهاضمة للأعلى.",
            aEn: "Progesterone relaxes the gastroesophageal junction, promoting acid leaks and burn sensations, mainly when lying down.",
            tipsAr: [
              "تناولي وجبات صغيرة متفرقة وتجنبي امتلاء البطن المفرط.",
              "احصري الأغذية الدهنية الدسمة والمبهرة الحارة وقللي كافيين القهوة تماماً.",
              "تجنبي الاستلقاء بعد الأكل مباشرة؛ اتركي فاصل 3 ساعات واستخدمي وسادة مريحة ترفع رأسك وصدرك."
            ],
            tipsEn: [
              "Enjoy frequent small food servings; avoid eating to the point of complete fullness.",
              "Scale down fat consumption, fiery spices, and eliminate heavy coffee mugs.",
              "Avoid sleeping right after dining; allow a 3-hour digestion space and elevate your head pillow."
            ]
          },
          {
            qAr: "أعاني من الدوالي والبواسير المزعجة، كيف أخفف منها؟",
            qEn: "I suffer from varicose veins and hemorrhoids, how to ease them?",
            aAr: "الدوالي والبواسير هي عروق متوسعة ناتجة عن ثقل حجم الرحم الضاغط على الأوردة الدموية، بالإضافة لعسر التبرز الجاف (الإمساك).",
            aEn: "These conditions are swollen venous systems triggered by pelvic congestion and straining during bowel evacuations.",
            tipsAr: [
              "تجنبي الوقوف الطويل أو الجلوس المتصل لساعات طويلة.",
              "ارفعي قدميك إلى مستوى أعلى فوق وسادة وثيرة عند الاستلقاء لتنشيط الدوران.",
              "عالجي الإمساك فوراً بالأغذية الغنية بالألياف والسوائل لمنع تهيج البواسير ومراجعة الطبيبة."
            ],
            tipsEn: [
              "Avoid standing or sitting in one place for exhaustive, prolonged periods.",
              "Elevate your legs above heart level using fluffy pillows to back flow veins.",
              "Actively control constipation using rich fibers to prevent pressure loading on hemorrhoids."
            ]
          }
        ];
      case 'late':
        return [
          {
            qAr: "أيهما أفضل وكيف أنام بأمان في الشهور الأخيرة (الـ 3 الأخيرة)؟",
            qEn: "Back or side? What is the safest sleep position in Trimester 3?",
            aAr: "وضعية النوم على أحد الجانبين (خصوصاً الجانب الأيسر) هي الخيار الطبي الأكثر أماناً؛ فالنوم على الظهر يجعل وزن وثقل الرحم كلياً يضغط على الأوعية الدموية المغذية للمشيمة والجنين، مما يقلل تدفق الأكسجين وتغذية طفلك.",
            aEn: "Lying on either of your sides (ideally your left) is medically recommended. Sleeping flat on your back forces the uterus to compress major veins.",
            tipsAr: [
              "استخدمي وسادة حمل مخصصة تسند البطن وتحت الركبتين لدعم ثبات الظهر.",
              "تجنبي تماماً النوم المسطح على الظهر لمنع ضيق التنفس وهبوط الدورة الدموية للأم والجنين."
            ],
            tipsEn: [
              "Leverage a structural pregnancy body pillow to cradle your tummy and brace knees.",
              "Avoid supine flat-on-back sleep to thwart maternal hypoxia and baby distress."
            ]
          },
          {
            qAr: "هل أحتاج لمراقبة حركة الجنين اليومية؟ وكيف أقوم بعدّها؟",
            qEn: "Do I need to count kicks daily, and what is the target?",
            aAr: "نعم وبشكل أساسي! يجب أن يستمر إحساسك بحركة وتدحرج الجنين بانتظام؛ المعدل الطبيعي الآمن هو 10 حركات على الأقل في غضون 12 ساعة متواصلة.",
            aEn: "Yes, vital monitoring! You must calculate fetal movements: the standard baseline is 10 individual moves inside a maximum of 12 hours.",
            tipsAr: [
              "سجلي الحركات؛ الجنين يمر بفترات نوم روتينية لا تحرك فيها ثم يستيقظ.",
              "إذا لاحظتِ انخفاض العدد عن 10 حركات، فتناولي فطوركِ أو عصير برتقال واستقري على جانبكِ لعدّ الحركات، وإذا استمر الضعف فراجعي المستشفى فوراً."
            ],
            tipsEn: [
              "Log daily runs; babies have active sleep cycles with zero movement for short spans.",
              "If movements feel weak, take a light meal or cold juice, lie on your left, and count; seek checkups if sluggish."
            ]
          },
          {
            qAr: "أعاني من الحكة في منطقة البطن وظهور خطوط، ماذا أفعل؟",
            qEn: "I have intense stretching itchiness around my belly, what eases it?",
            aAr: "البشرة تصبح مشدودة للغاية ومستثارة؛ مما يؤدي لحكة وظهور شقوق حمراء مائلة للزرقة (تتحول للون الفضي الصدفي بعد الولادة).",
            aEn: "Skin stretches to limits, draining natural oil resources. It may present red/purple lines which fade later.",
            tipsAr: [
              "الاستحمام بانتظام لمنع تهيجات العرق، والحرص على ارتداء ملابس قطنية ناعمة فضفاضة.",
              "ترطيب دائم ومستمر لجلد بطنك بالزيوت الطبيعية الآمنة (كزيت اللوز أو كريم الكاكاو) لتهدئة الألياف المتمددة."
            ],
            tipsEn: [
              "Bathe regularly to soothe perspiration triggers; wear loose organic cotton outfits.",
              "Hydrate abdominal skin using pure natural almond oil or safe body butter cream."
            ]
          },
          {
            qAr: "كيف أستعد للولادة؟ وما هي الأوراق والأغراض المطلوبة بحقيبتي؟",
            qEn: "How do I prepare for labor, and what is the hospital bag list?",
            aAr: "الاستعداد والتخطيط يمنعان الفوضى؛ خططي لمسار المستشفى السريع وجهزي حقيبتك الهامة في الشهر الثامن.",
            aEn: "Proactive organizing blocks panic; design emergency routes and pack your delivery suitcase in month 8.",
            tipsAr: [
              "الوثائق المطلوبة: البطاقة الخضراء لعيادة الحوامل بسلطنة عُمان، والبطاقة الشخصية أو الجواز للأم والزوج.",
              "أغراض الأم: ملابس مريحة بفتحة أمامية للرضاعة، فرشاة ومعجون، مشط، وفوط صحية فائقة الامتصاص.",
              "أغراض الطفل: ملابس قطنية لحديثي الولادة (3-4 قطعم)، مناشف دافئة، حفاضات، ومقعد سيارة آمن ومثبت للرجوع."
            ],
            tipsEn: [
              "Essentials: The Green Maternal Book (Oman MOH), official ID/Passport of you and your spouse.",
              "Mother package: Front-opening soft nursing gowns, comb, dental kit, and maternity pads.",
              "Newborn package: Cotton onesies, cozy receiving blankets, wet wipes, and a safety car seat."
            ]
          },
          {
            qAr: "ما هو قص العجان (episiotomy)؟ وهل يؤثر على قياسات المهبل؟",
            qEn: "What is an episiotomy, and does it alter my body permanently?",
            aAr: "هي عملية جراحية بسيطة للغاية تجرى كخيار طبي تحت التخدير الموضعي، حيث يقوم الطبيب بشق وتوسيع جزء من الجلد والنسيج بين المهبل والشرج لمنع تمزقات عشوائية تصعب خياطتها.",
            aEn: "This is a clean surgical cut made under local anesthesia to prevent jagged tearing. It heals clean with proper care.",
            tipsAr: [
              "العملية جيدة لإنقاذ الجنين المتعسر لعدم حدوث نقص أكسجين.",
              "لا تغير العملية قياس أو حجم العضلات ويشفى الجرح سريعاً بالاعتناء والنظافة الدورية."
            ],
            tipsEn: [
              "Highly essential when birth progresses with hurdles, guarding the child from lack of oxygen.",
              "It does not compromise muscular integrity; sutures heal perfectly with consistent dry hygiene."
            ]
          }
        ];
      case 'postpartum':
        return [
          {
            qAr: "ما سبب ألم المغص الحاد بعد الولادة مباشرة؟ وكيف أخففه؟",
            qEn: "Why do I experience intense uterine cramps after delivering?",
            aAr: "يعود الرحم لحجمه الطبيعي بواسطة انقباضات منتظمة متصلة تسمى (مغص الخلاص)؛ وتزداد هذه التقلصات شدة أثناء القيام بالرضاعة الطبيعية بفعل هرمون الأوكسيتوسين الذي يدر الحليب ويقلص الرحم لحماية الأم من النزيف.",
            aEn: "The womb contracts to return to pre-pregnancy sizes. Tightenings peak during breastfeeding sessions.",
            tipsAr: [
              "احرصي على تفريغ المثانة من البول أولاً بأول؛ فامتلاء المثانة يعيق انكماش عضلات الرحم ويزيد الوجع.",
              "خذي أقراص مسكنة بسيطة (كالباراسيتامول) لتهدئة الألم بعد استشارة الكادر الطبي المتابع."
            ],
            tipsEn: [
              "Urinate regularly; a full bladder prevents direct uterine contractions, worsening pelvic aches.",
              "Take mild over-the-counter pain relievers (like paracetamol) under advisory of your midwife."
            ]
          },
          {
            qAr: "كيف أعتني بجرح عملية توسيع المهبل (قص العجان) لتعجيل شفاءي؟",
            qEn: "How do I sanitize and care for active episiotomy stitches?",
            aAr: "الاعتناء بجرح العجان صمام أمان لتجنب التلوثات والتمزق اللحمي.",
            aEn: "Appropriate care prevents suture ruptures and edits healing speeds. Keep the target completely dry and raw.",
            tipsAr: [
              "استحمي يومياً بماء دافئ نظيف، وبدلي الفوط الصحية بانتظام شديد كل 3-4 ساعات.",
              "صبي ماءً دافئاً على جرح المنطقة أثناء التبول لتقليل الحرقة والتشنج العصبي.",
              "جففي المنطقة جيداً بالمناديل الورقية الطبية بطريقة الطبطبة وباتجاه من الأمام للخلف."
            ],
            tipsEn: [
              "Shower daily with fresh warm water; change soft sanitary pads every 3-4 hours.",
              "Pour warm plain water over the area during urination to alleviate stinging sensations.",
              "Dry the perineum gently by patting with soft pure white tissues, from front to back."
            ]
          },
          {
            qAr: "أعاني من احتقان شديد وحرارة في الثديين بعد الولادة، ماذا أفعل؟",
            qEn: "My breasts are swollen, painful, and engorged, what can I do?",
            aAr: "يحدث الاحتقان بسبب تدفق وسيلان حليب اللبأ وتراكم سوائل الغدد؛ ويمكن السيطرة عليه بالرضاعة وإفراغ الثديين.",
            aEn: "Swelling occurs as antibody-rich primary milk (colostrum) loads, causing temporary pain.",
            tipsAr: [
              "أرضعي طفلك باستمرار بحرية تامة وعند الطلب لإفراغ وتليين الثديين.",
              "استخدمي كمادات وأوراق ملفوف خضراء نظيفة باردة (ضعينها بالثلاجة) وضعيها على الثدي 20-30 دقيقة مرتين باليوم لتخفيف الاحتقان وتنشيط القنوات.",
              "فرغي الحليب المتراكم يدوياً أو بمضخة واحفظيه مبرداً لتغذية الرضيع لاحقاً."
            ],
            tipsEn: [
              "Feed your infant continuously and on demand to empty the ducts and ease the tissue.",
              "Use chilled, clean cabbage leaves directly over the breasts for 20-30 minutes to reduce inflammation.",
              "Express extra milk manually or with a pump; freeze or chill for posterior feedings."
            ]
          },
          {
            qAr: "هل صحيح أن هناك اكتئاباً حقيقياً بعد الولادة؟ وكيف أتجاوزه؟",
            qEn: "Is postpartum depression real, and how do I cope?",
            aAr: "نعم وصحيح تماماً! تعاني كثير من الأمهات من \"الكرب العاطفي\" والتقلب المزاجي الحاد والضيق مجهول السبب، نتيجة الهبوط الحاد والسريع جداً لنسب وتركيز هرموني البروجسترون والإستروجين بعد الولادة مباشرة.",
            aEn: "Yes! High levels of 'baby blues' and actual depression are triggered by sharp hormone crashes after birth.",
            tipsAr: [
              "تمتعي بقسط وافر من الراحة البدنية والنوم العميق نهاراً وساعة القيلولة.",
              "تقاسمي بالاتفاق مسؤوليات الصغير والعناية بالبيت مع زوجكِ وأهلكِ وذويكِ المقربين.",
              "استمري بالرضاعة الطبيعية؛ فالإرضاع يحفز إفراز هرمونات الاسترخاء والسعادة (البرولاكتين والأوكسيتوسين) ويساعد على السكينة."
            ],
            tipsEn: [
              "Secure plenty of sleep; take rejuvenating power naps while the newborn rests.",
              "Delegate and share household or baby tasks with your partner and caring family members.",
              "Keep breastfeeding; milk production releases oxytocin, reducing anxiety and assisting mood."
            ]
          }
        ];
    }
  };

  const getBookletGolden = (booklet: 'early' | 'mid' | 'late' | 'postpartum') => {
    switch (booklet) {
      case 'early':
        return [
          { ar: "تناولي غذاءً صحياً متوازناً يحتوي كافة الأصناف واغسِلي الخضروات والفواكه جيداً للتأكد من خلوها من المبيدات والكيماويات.", en: "Dine on a healthy, balanced menu with diverse food categories and wash fresh greens deeply." },
          { ar: "تناولي حبوب حمض الفوليك بانتظام ويوميّاً وتجنّبي كليّاً أخذ أي أدوية كيميائية أو علاجات دون استشارة الطبيبة.", en: "Take daily folic acid supplements routinely and avoid taking any medications without direct prescription." },
          { ar: "مارسي رياضة المشي الخفيف والمريح واستشيري دكتورتكِ في حال وجود مجهود حركي مستمر لتحديد السلامة الميكانيكية للرحم.", en: "Go for gentle, relaxing walks daily and review your heavy routines with your caregiver." },
          { ar: "يمنع الجماع تماماً في عوارض تهديد الإجهاض، أو نزول قطرات دم، أو وجود التهابات مهبلية تجنباً للتبعات.", en: "Strictly avoid intercourse if there are threats of miscarriage, vaginal spotting, or infections." },
          { ar: "ابتعدي تماماً عن أماكن التدخين السلبي والمدخنين ولا تعرضي نفسكِ للموجات الإشعاعية كالأشعة السينية (X-rays).", en: "Stay fully away from secondhand smoking zones and avoid any direct exposure to toxic diagnostic radiation." }
        ];
      case 'mid':
        return [
          { ar: "تناولي الأغذية الغنية بالحديد لتعويض حجم الدم مثل الكبد واللحوم الحمراء والسبانخ والفواكه المجففة الشهية.", en: "Focus on iron-rich foods like liver, red meat, deep spinach leaves, and raisins to bolster oxygen count." },
          { ar: "حبوب الحديد يجب أخذها بانتظام بدءاً من الشهر الرابع والحرص التام على عدم شرب الشاي مع الوجبات تجنباً لتثبيط الامتصاص.", en: "Maintain your daily iron tablets starting month 4 and keep black tea far from your dining sessions." },
          { ar: "ارتدي ملابس فضفاضة ناعمة وأحذية مسطحة مريحة لتحافظي على مرونة خطواتك وتجنب التواء القدمين والسقوط المباغت.", en: "Select loose organic garments and low, flat shoes to ensure stable balance and mitigate slip hazards." },
          { ar: "حافظي على نظافة وصحة لثتك وأسنانك وتفريشها مرتين باليوم وتجنبي الإفراط بأكل السكريات والحلويات.", en: "Brush your teeth and gums twice daily and limit intake of sugary snacks to prevent tooth decay." },
          { ar: "مارسي التمارين الرياضية الخفيفة ومارس المشي للاستشفاء وخذي قسطاً من الراحة البدنية في منتصف نهارك.", en: "Engage in moderate walking paths and reserve an hour of direct rest in the middle of your day." }
        ];
      case 'late':
        return [
          { ar: "أكثري من السوائل خصوصاً المياه النقية الطبيعية والحليب واللبن لدر الرضاعة وتجنب الجفاف والمسالك.", en: "Drink abundant fluids, especially fresh water and milk, to facilitate milk production and hydrate." },
          { ar: "يفضل النوم الهادئ على أحد الجانبين (الأيسر خصوصاً) لمنع ضغط الرحم على مجرى الدم ونقص أكسجين الجنين.", en: "Sleep on either of your sides (ideally your left) to safeguard blood flow and oxygenate the fetus." },
          { ar: "استمري برياضة المشي التمهيدي لتسهيل نزول رأس جنينكِ باتساق الحوض ومرونة الولادة الطبيعية.", en: "Walk on steady pavements to support pelvic expansion and prompt the child's head downward." },
          { ar: "راقبي بالعدّ الحركي ركلات طفلكِ اليومية، ولا تترددي بمستشفاكِ إذا قلت الحركات عن 10 في غضون 12 ساعة.", en: "Track and count fetal movements daily; visit your care center if rolls drop under 10 kicks in 12 hours." },
          { ar: "جهزي مستنداتكِ الطبية (البطاقة الخضراء ووثائق الهوية للزوجين) وحقيبة المستشفى بكافة متطلبات طفلكِ.", en: "Pack your green clinic card, official IDs, and clear newborn assets in your ready hospital baggage." }
        ];
      case 'postpartum':
        return [
          { ar: "احرصي جيداً على تفريغ المثانة من البول بانتظام؛ ليتمكن عضل الرحم من الانضغاط والعودة الفطرية لحجمه الحقيقي.", en: "Make sure to empty your bladder frequently to assist the postpartum uterus to contract to original sizes." },
          { ar: "اهتمي الفائق بنظافة وجفاف غرز (قص العجان) وغسلها أثناء الاستحمام وتدبر تطهيرها لسرعة العلاج.", en: "Sustain dry hygiene for your episiotomy sutures, showering daily without harsh chemicals." },
          { ar: "راجعي الطبيبة المعالجة فور ملاحظتكِ إفرازات ذات رائحة كريهة من المهبل أو شعور بحمى وقشعريرة.", en: "Seek immediate medical attention if vaginal lochia emits high foul odor or if experiencing fever shifts." },
          { ar: "استمري بإرضاع وليدكِ الطبيعي مع مراعاة وضعية الالتقام الطبية الصحيحة والملائمة لتجنب الشقوق.", en: "Breastfeed continuously on demand, verifying correct oral latch lines to block nipple fissures." },
          { ar: "ناقشي باستفاضة مع شريكِ حياتكِ واستشيري الدكتورة لتحديد جرعة ووسيلة مباعدة مأمونة ومدروسة.", en: "Co-design child spacing plans with your husband and obstetrician using lactation-safe methods." }
        ];
    }
  };

  const getBookletWarnings = (booklet: 'early' | 'mid' | 'late' | 'postpartum') => {
    switch (booklet) {
      case 'early':
        return [
          { ar: "نزيف مهبلي واضح وصريح أو تنقيط قطرات دم متصلة (تهديد بمسقط أو إجهاض مهدد).", en: "Vaginal spot bleeding or raw blood discharges (miscarriage risks)." },
          { ar: "ألم ومغص أسفل البطن حاد ومستمر (احتمال وجود وعارض حمل خارج الرحم).", en: "Severe, constant lower stomach pain (potential ectopic pregnancy)." },
          { ar: "حمى وقشعريرة حادة تفوق الحرارة الطبيعية للجسم دون أعراض برد.", en: "Acute fever or chills without general cold or flu symptoms." }
        ];
      case 'mid':
        return [
          { ar: "صداع متواصل شديد وزغللة أو تشوش حاد في الرؤية (إشارات تسمم الحمل المبكر).", en: "Constant fierce headaches and visual blurring (early preeclampsia warnings)." },
          { ar: "تورم حاد مفاجئ بالوجه وجفون العينين واليدين والقدمين نتيجة احتباس الدم.", en: "Sudden heavy swelling of the face, eyelids, hands, and feet." },
          { ar: "ألم شديد أو عميق بساق واحدة كالحرق عند لمس عضل الربلة الخلفي (قابلية جلطات).", en: "Localized deep calf pain or unilateral warm leg swelling (vein clotting)." }
        ];
      case 'late':
        return [
          { ar: "انخفاض تدحرج وحركة الجنين لأقل من 10 حركات نهاراً في مجمع 12 ساعة.", en: "Decreased fetal activity count under 10 movements in a span of 12 hours." },
          { ar: "نزول وتدفق ماء دافئ غزير مائي مفاجئ من المهبل (تفتق مبدئي لغشاء الجنين).", en: "Sudden clear warm fluid splash leaking from your vagina (amniotic rupture)." },
          { ar: "صعوبة وضيق فجائي هائل بالتنفس مع وجع شديد بالصدر (احتقان رئوي ودموي).", en: "Sudden harsh difficulty in breathing or severe chest pains." }
        ];
      case 'postpartum':
        return [
          { ar: "ارتفاع منسوب الحرارة إلى 38 درجة مئوية أو أكثر (حمى النفاس الإنتانية الحادة).", en: "Body temperature climbing to 38°C or above (postpartum septic fever)." },
          { ar: "نزيف دموي مفاجئ غزير مستمر يبلل الفوطة خلال ساعة (نزيف ما بعد الولادة الارتخائي وعوالق).", en: "Sudden, excessive vaginal postpartum hemorrhage soaking a pad in an hour." },
          { ar: "ألم شديد واحمرار ساخن وموضعي حارق في أحد الثديين (التهاب قنوات الثدي البكتيري).", en: "Intense local warmth, redness, and pain in a single breast area (acute mastitis)." }
        ];
    }
  };

  return (
    <div className="space-y-10 py-6" id="pregnancy-section-container" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Header Description */}
      <section className={`${isRtl ? 'text-end' : 'text-start'} space-y-2`}>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-xl">
            <Clock className="w-6 h-6" />
          </span>
          {language === 'en' ? 'Pregnancy Companion: Week-by-Week Tracker' : 'رحلة الحمل والولادة أسبوعاً بأسبوع'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          {language === 'en'
            ? 'Access highly detailed medical tracking for the magical 280 days of gestational growth. Learn how your baby evolves and prepares for labor, ensuring your body remains healthy and strong.'
            : 'نرافقكِ يوماً بيوم في رحلة الـ ٢٨٠ يوماً السحرية. تعرفي على تطورات معافاة جنينكِ الدقيقة بالتفصيل، وتجهزي عاطفياً وجسدياً لمرحلة المخاض وتلقي التربية الأولى بوعي تام وصحة مستقرة.'}
        </p>

        {/* Focused Topic Switcher (1 module visible at a time) */}
        <div
          role="tablist"
          aria-label={language === 'en' ? 'Pregnancy topics' : 'أقسام صحة الحمل'}
          className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 scrollbar-none"
        >
          {(
            [
              { id: 'guides', ar: 'الأدلة والأسابيع', en: 'Guides & Weeks' },
              { id: 'danger', ar: 'علامات الخطر', en: 'Danger Signs' },
              { id: 'calculator', ar: 'حاسبة الولادة والأعراض', en: 'Due Date & Symptoms' },
              { id: 'exercise', ar: 'تمارين الحمل', en: 'Prenatal Exercise' },
            ] as const
          ).map((tab) => {
            const active = activePregTopic === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePregTopic(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#095c5c] text-white shadow-2xs'
                    : 'bg-white dark:bg-[#162222] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-teal-900 hover:border-[#095c5c]'
                }`}
              >
                {language === 'en' ? tab.en : tab.ar}
              </button>
            );
          })}
        </div>
      </section>

      {/* EARLY PREGNANCY REGISTRATION BANNER / SECTION */}
      {activePregTopic === 'guides' && (
      <>
      <section className="bg-linear-to-r from-emerald-50 dark:from-teal-950/40 dark:via-[#162222] dark:to-[#0f1717] via-teal-50/20 to-amber-50/20 border border-emerald-100 dark:border-emerald-900/60 rounded-3xl p-5 sm:p-7 shadow-xs">
        <div className={`flex flex-col md:flex-row gap-5 items-start ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="p-3 bg-emerald-500 dark:bg-emerald-950/40 text-white rounded-2xl flex-none">
            <CheckCircle2 className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-3 flex-1">
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              {language === 'en' 
                ? 'Importance of Early Pregnancy Registration' 
                : 'أهمية التسجيل المبكر للحمل'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? 'Healthcare guidelines in the Sultanate strongly advise pregnant mothers to register their pregnancy at their local healthcare center or maternal clinic during the first trimester (ideally before the 10th or 12th week). Early registration acts as a protective shield for both mother and child.'
                : 'تؤكد التوجيهات الطبية الوطنية المعتمدة بسلطنة عمان على الأمهات بضرورة المبادرة بالتسجيل المبكر للحمل في مجمعات ومراكز الرعاية الصحية الأولية خلال الثلث الأول من الحمل (قبل الأسبوع العاشر أو الثاني عشر)، حيث يمثل التسجيل المبكر صمام الأمان الصحي للأم والوليد.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="bg-white/80 dark:bg-[#162222]/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-950/40 font-bold">•</span>
                  {language === 'en' ? 'Early Risk Management' : 'تقييم وإدارة المخاطر مبكراً'}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                  {language === 'en'
                    ? 'Detects and controls pre-existing medical risks such as high blood pressure, anemia, and diabetes at the very onset.'
                    : 'يضمن الكشف المسبق والتقييم للأمراض والاضطرابات المرافقة وتحديد فصيلة الدم وعامل الريسوس لمكافحة أي تعقيدات صحية مسبقاً.'}
                </span>
              </div>

              <div className="bg-white/80 dark:bg-[#162222]/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-950/40"></span>
                  {language === 'en' ? 'Critical Early Supplementation' : 'صرف المكملات الغذائية الهامة في وقتها'}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                  {language === 'en'
                    ? 'Immediate prescription of Folic Acid prior to the 12th week prevents neural tube and congenital birth defects.'
                    : 'صرف حمض الفوليك بالجرعة الطبية الدقيقة خلال الـ 12 أسبوعاً الأولى يساهم جذرياً في حماية جهاز جنينك العصبي من العيوب التشوهية.'}
                </span>
              </div>

              <div className="bg-white/80 dark:bg-[#162222]/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-950/40"></span>
                  {language === 'en' ? 'Accurate Gestational Calendar' : 'تحديد دقيق لعمر الحمل والولادة'}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                  {language === 'en'
                    ? 'Early ultrasound screens allow doctors to pin down gestational age and delivery dates with exceptional precision.'
                    : 'إجراء الفحص الإشعاعي (السونار) المبكر يمكنك من تحديد دقيق لتاريخ الولادة المقدر وعمر الجنين الحركي بمصداقية عالية جداً.'}
                </span>
              </div>

              <div className="bg-white/80 dark:bg-[#162222]/90 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-950/40"></span>
                  {language === 'en' ? 'Issuing the Green Maternal Record' : 'استخراج سجل المتابعة الأخضر'}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                  {language === 'en'
                    ? 'Your records go straight into Shifa platform, securing your official Maternal Green Book for continuous monitoring.'
                    : 'الدمج المباشر لملفك الصحي في النظام الوطني المعتمد (الكتاب الأخضر الموحد) لتسهيل مراجعاتك الطبية بجميع المستشفيات الحكومية بالسلطنة.'}
                </span>
              </div>
            </div>
            
            <div className="pt-2">
              <a 
                href="https://shifa.moh.gov.om" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-300 hover:text-emerald-700 bg-emerald-100/60 dark:bg-emerald-950/60 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                {language === 'en' ? 'Access Unified Shifa Portal' : 'الانتقال إلى منصة شفاء الموحدة العمانية'}
                <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OMANI MINISTRY OF HEALTH - MATERNAL HEALTH EDUCATION PORTAL (COGNITIVE COMPLIANCE INITIATIVE "كلنا معزز للصحة") */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6" id="moh-maternal-education-portal">
        <div className={`flex flex-col md:flex-row gap-5 justify-between items-start md:items-center border-b border-slate-100 dark:border-slate-800 pb-5 ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="space-y-1">
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-800 dark:text-slate-100">
              {language === 'en' 
                ? 'Maternal & Fetal Care During Pregnancy' 
                : 'الامومة ورعاية الجنين خلال شهور الحمل'}
            </h3>
          </div>
        </div>

        {/* Primary Education Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 bg-slate-50 dark:bg-[#0f1717] p-1 rounded-2xl border border-slate-100 dark:border-slate-800 select-none">
          <button
            onClick={() => {
              setActiveEduTab('booklets');
              setActiveBookletFaq(null);
            }}
            className={`py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeEduTab === 'booklets' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/60'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            {language === 'en' ? 'National Pregnancy & Postpartum Booklets' : 'الحمل والنفاس (الأدلة الأربعة)'}
          </button>
          <button
            onClick={() => setActiveEduTab('mental-health')}
            className={`py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeEduTab === 'mental-health' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/60'
            }`}
          >
            <Brain className="w-4 h-4" />
            {language === 'en' ? 'Maternal Mental Health' : 'الصحة النفسية للحامل'}
          </button>
          <button
            onClick={() => setActiveEduTab('changes')}
            className={`py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeEduTab === 'changes' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            {language === 'en' ? 'Trimester Transitions' : 'تغيرات شهور الحمل الثلاثة'}
          </button>
          <button
            onClick={() => setActiveEduTab('guide')}
            className={`py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeEduTab === 'guide' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/60'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {language === 'en' ? 'Healthy Choices & Safety' : 'سلوكيات الحمل ومحاذير البيئة'}
          </button>
          <button
            onClick={() => setActiveEduTab('labor')}
            className={`py-3 text-center text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeEduTab === 'labor' ? 'bg-amber-700 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100/60'
            }`}
          >
            <Clock className="w-4 h-4" />
            {language === 'en' ? 'Labor Stages & True Contractions' : 'تفاصيل المخاض وصالة الولادة'}
          </button>
        </div>

        {/* Tab 0 Content: MOH Pregnancy & Postpartum Booklets */}
        {activeEduTab === 'booklets' && (
          <div className="space-y-8 transition-opacity">
            {/* Booklet Cover Selector - Clean Month Titles Only */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 select-none">
              {[
                {
                  id: 'early' as const,
                  titleAr: 'الشهور الأولى من الحمل',
                  titleEn: 'Early Pregnancy Months',
                  activeStyle: 'bg-amber-500 text-white border-amber-500 shadow-xs',
                  inactiveStyle: 'bg-white hover:bg-amber-50/40 text-slate-700 hover:text-amber-800 border-slate-200 hover:border-amber-300',
                },
                {
                  id: 'mid' as const,
                  titleAr: 'الشهور الوسطى من الحمل',
                  titleEn: 'Middle Pregnancy Months',
                  activeStyle: 'bg-teal-700 text-white border-teal-700 shadow-xs',
                  inactiveStyle: 'bg-white dark:bg-[#162222] hover:bg-teal-50/40 dark:hover:bg-teal-950/50 text-slate-700 dark:text-slate-200 hover:text-teal-800 dark:hover:text-teal-200 border-slate-200 dark:border-slate-800 hover:border-teal-300',
                },
                {
                  id: 'late' as const,
                  titleAr: 'الشهور الأخيرة من الحمل',
                  titleEn: 'Last Pregnancy Months',
                  activeStyle: 'bg-emerald-500 text-white border-emerald-500 shadow-xs',
                  inactiveStyle: 'bg-white hover:bg-emerald-50/40 text-slate-700 hover:text-emerald-800 border-slate-200 hover:border-emerald-300',
                },
                {
                  id: 'postpartum' as const,
                  titleAr: 'صحتك في فترة النفاس',
                  titleEn: 'Postpartum Health Care',
                  activeStyle: 'bg-amber-700 text-white border-amber-700 shadow-xs',
                  inactiveStyle: 'bg-white dark:bg-[#162222] hover:bg-amber-50/40 dark:hover:bg-amber-950/40 text-slate-700 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-200 border-slate-200 dark:border-slate-800 hover:border-amber-300',
                }
              ].map((book) => {
                const isActive = selectedBooklet === book.id;
                return (
                  <button
                    key={book.id}
                    onClick={() => {
                      setSelectedBooklet(book.id);
                      setActiveBookletFaq(null);
                    }}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 text-center flex items-center justify-center cursor-pointer shadow-2xs ${
                      isActive ? book.activeStyle : book.inactiveStyle
                    }`}
                  >
                    <h4 className="font-display font-bold text-sm sm:text-base">
                      {language === 'en' ? book.titleEn : book.titleAr}
                    </h4>
                  </button>
                );
              })}
            </div>

            {/* Booklet Content Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
              
              {/* Q&A Accordions (Left 7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="font-display font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <HelpCircle className="w-5 h-5 text-amber-700 dark:text-amber-300" />
                  {language === 'en' ? 'Pregnancy Booklet FAQs & Expert Answers' : 'الأسئلة الشائعة والأجوبة الطبية المعتمدة'}
                </h4>

                <div className="space-y-3">
                  {/* Select corresponding FAQ data based on selectedBooklet */}
                  {getBookletFaq(selectedBooklet).map((faq, idx) => {
                    const isOpen = activeBookletFaq === idx;
                    return (
                      <div
                        key={idx}
                        className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                          isOpen ? 'bg-slate-50/50 dark:bg-[#0f1717] border-amber-200 dark:border-amber-900/60 shadow-2xs' : 'bg-white dark:bg-[#162222] border-slate-100 dark:border-slate-800 hover:border-slate-200'
                        }`}
                      >
                        <button
                          onClick={() => setActiveBookletFaq(isOpen ? null : idx)}
                          className="w-full p-4.5 text-end font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 hover:text-amber-800 transition-colors flex justify-between items-center gap-4 cursor-pointer"
                        >
                          <span className="flex-1 leading-snug">{language === 'en' ? faq.qEn : faq.qAr}</span>
                          <span className={`text-xs px-2.5 py-1 rounded-md transition-all ${isOpen ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold' : 'bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400'}`}>
                            {isOpen ? (language === 'en' ? 'Close' : 'إغلاق') : (language === 'en' ? 'View' : 'عرض')}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-3 transition-opacity">
                            <p className="font-normal">{language === 'en' ? faq.aEn : faq.aAr}</p>
                            {faq.tipsAr && (
                              <div className="bg-white dark:bg-[#162222] p-3.5 rounded-xl border border-slate-200/50 space-y-2">
                                <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-300 uppercase tracking-wider block">
                                  {language === 'en' ? 'Practical Tips:' : 'نصائح عملية وإرشادية:'}
                                </span>
                                <ul className="space-y-1.5 text-xs">
                                  {(language === 'en' ? faq.tipsEn : faq.tipsAr).map((tip, tIdx) => (
                                    <li key={tIdx} className="flex gap-2">
                                      <span className="text-amber-700 dark:text-amber-300 font-bold">•</span>
                                      <span>{tip}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gold Words & Specific Care Card (Right 5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Omani Traditional Styled Golden Boarder Card */}
                <div className="p-6 rounded-3xl bg-linear-to-b from-brand-50 via-white to-white border border-brand-200 shadow-2xs space-y-5 relative overflow-hidden">
                  <div className="absolute top-0 end-0 w-24 h-24 bg-brand-500/5 rounded-full pointer-events-none transform translate-x-8 -translate-y-8" />
                  
                  <div>
                    <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                      {language === 'en' ? 'Recommended Guidelines for a Safe Pregnancy' : 'ارشادات موصى بها لحمل آمن'}
                    </h4>
                  </div>

                  <ul className="space-y-4 pt-1 select-none">
                    {getBookletGolden(selectedBooklet).map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal hover:translate-x-[-2px] transition-transform">
                        <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-800 text-[10px] font-bold flex items-center justify-center flex-none">
                          {idx + 1}
                        </span>
                        <span>{language === 'en' ? item.en : item.ar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specific Warnings Block */}
                <div className="p-5.5 rounded-3xl bg-rose-50/50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-1.5 bg-rose-500 dark:bg-rose-950/40 text-white text-[10px] font-bold rounded-lg leading-none">
                      {language === 'en' ? 'Safety' : 'السلامة المباشرة'}
                    </span>
                    <h5 className="font-bold text-xs sm:text-sm text-rose-800 dark:text-rose-200 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                      {language === 'en' ? 'Phase-Specific Warning Signs' : 'علامات خطورة ينبغي الكشف الفوري عنها بمؤسستك'}
                    </h5>
                  </div>
                  <p className="text-[11px] sm:text-xs text-rose-700/80 leading-relaxed font-normal">
                    {language === 'en'
                      ? 'Be vigilant. If you experience these localized alarms during this phase, do not consult friends, proceed directly to your clinic:'
                      : 'كوني واعية تماماً. إذا ظهرت عليك أي من هذه الأعراض المباشرة لهذه المرحلة، فتوجهي مباشرة لعيادة رعاية الحوامل دون استشارة خارجية:'}
                  </p>
                  <ul className="space-y-2 text-[11px] sm:text-xs text-rose-700 dark:text-rose-200 font-medium">
                    {getBookletWarnings(selectedBooklet).map((warn, wIdx) => (
                      <li key={wIdx} className="flex gap-2">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{language === 'en' ? warn.en : warn.ar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* Tab Mental Health: Maternal Mental Health Section */}
        {activeEduTab === 'mental-health' && <MaternalMentalHealthSection language={language} isRtl={isRtl} />}
        {activeEduTab === 'changes' && (
          <div className="space-y-6">
            {/* Trimester Sub-Selector */}
            <div className={`flex gap-2 justify-center sm:justify-start ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
              {[1, 2, 3].map((tri) => (
                <button
                  key={tri}
                  onClick={() => setActiveEduTrimester(tri)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    activeEduTrimester === tri
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900/60 shadow-2xs'
                      : 'bg-white dark:bg-[#162222] border-slate-200/60 dark:border-slate-800 hover:bg-slate-50 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {tri === 1 && (language === 'en' ? 'First Trimester (Months 1-3)' : 'الأشهر الثلاثة الأولى (شهور ١ - ٣)')}
                  {tri === 2 && (language === 'en' ? 'Second Trimester (Months 4-6)' : 'الأشهر الثلاثة الثانية (شهور ٤ - ٦)')}
                  {tri === 3 && (language === 'en' ? 'Third Trimester (Months 7-9)' : 'الأشهر الثلاثة الأخيرة (شهور ٧ - ٩)')}
                </button>
              ))}
            </div>

            {activeEduTrimester === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { titleAr: "غثيان الصباح", titleEn: "Morning Sickness", descAr: "عَرَض شائع جداً؛ يكثر في الصباح الباكر ولكن السيدة قد تشعر بالغثيان أو التقيؤ في أي وقت آخر من اليوم.", descEn: "Highly common; peaks in the early morning but can occur at any hour during the day." },
                  { titleAr: "زيادة الوزن الخفيفة", titleEn: "Mild Weight Gain", descAr: "يزداد وزنك بمعدل 0.5 - 1 كغم بحلول الأسبوع الثامن، مع زيادة مجمّلة تبلغ 1 - 1.5 كغم بنهاية الأسبوع الـ 16.", descEn: "Weight climbs by 0.5-1 kg around week 8, reaching 1-1.5 kg total by week 16." },
                  { titleAr: "تغيرات الثديين", titleEn: "Breast Changes", descAr: "يزداد حجم الثديين ويصبحان أكثر تماسكاً وحساسية للمس، مع دكانة ملحوظة بلون الحلمتين.", descEn: "Breasts enlarge, feel firm/sensitive as milk glands activate, with darker nipple aureolas." },
                  { titleAr: "زيادة وتيرة التبول", titleEn: "Frequent Urination", descAr: "تزداد عدد مرات التبول يومياً نتيجة توسع الرحم والضغط الطبيعي التدريجي على المثانة البولية.", descEn: "Increased daily urination frequency as the expanding womb applies gentle pressure to the bladder." },
                  { titleAr: "التقلبات المزاجية الحادة", titleEn: "Mood Fluctuations", descAr: "تصبح الحامل أكثر انفعالية وحساسية وعاطفية نتيجة تغير نسب هرمونات البروجسترون والإستروجين.", descEn: "Becoming highly sensitive or emotional due to steep hormone climbs (estrogen & progesterone)." },
                  { titleAr: "التهابات اللثة واحتقان الأنف", titleEn: "Gum Issues & Stuffy Nose", descAr: "قد تتعرض اللثة لبعض الالتهابات البسيطة مسببة نزفاً طفيفاً، بالإضافة لتوسع شعيرات الأنف مسببة الاحتقان أو نزيف طفيف.", descEn: "Mild gum tenderness/bleeding and nasal swelling causing congestions or light nosebleeds." },
                  { titleAr: "انتفاخ الغازات والإمساك", titleEn: "Gases & Constipation", descAr: "تباطؤ حركة الأمعاء الطبيعية بسبب الهرمونات مما يؤدي للشعور بالامتلاء، انتفاخ البطن، والتعرض للإمساك.", descEn: "Hormones slow down bowel movements, leading to a full feeling, abdominal gas, and constipation." },
                  { titleAr: "زيادة ملحوظة بالشهية", titleEn: "Appetite Spikes", descAr: "الإحساس الشديد بالجوع والرغبة في تناول أطعمة معينة بحلول نهاية الأشهر الثلاثة الأولى للحمل.", descEn: "Increased nutrient demand leads to craving specific foods and intense hunger towards the late 12th week." },
                  { titleAr: "التعب والخمول الجسدي", titleEn: "Fatigue & Fatigue", descAr: "الشعور المستمر بالإعياء والرغبة في النوم والسكينة نظراً لجهد الجسم المضاعف في بناء المشيمة.", descEn: "Feeling continuously tired or sleepy as your body directs heavy metabolic forces to establish the placenta." }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50/50 dark:bg-[#0f1717] hover:bg-slate-50 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-1.5 transition-all">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 block">✓ {idx+1}</span>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{language === 'en' ? item.titleEn : item.titleAr}</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed font-normal">{language === 'en' ? item.descEn : item.descAr}</p>
                  </div>
                ))}
              </div>
            )}

            {activeEduTrimester === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { titleAr: "بروز وزيادة ملموسة للوزن", titleEn: "Consistent Weight Gain", descAr: "يبدأ الحمل بالظهور الفعلي للعيان، ويزداد وزنك بمعدل صحي يتراوح بين 1.5 - 2 كيلوغرام شهرياً.", descEn: "Pregnancy starts to show visibly; weight increases by a healthy 1.5 - 2 kg per month." },
                  { titleAr: "تغيرات الثدي وإفراز اللبأ", titleEn: "Breast Growth & Colostrum", descAr: "يزداد نمو الثدي ويستمر دكانة الحلمتين، وقد يتسرب سائل مائي أبيض مائل للاصفرار يسمى (اللبأ).", descEn: "Further breast expansion and darkening; clear premature milk (colostrum) may begin to leak." },
                  { titleAr: "خط البطن وعلامات التمدد", titleEn: "Linea Nigra & Stretch Marks", descAr: "يتحول لون خط البطن للون الداكن، وقد تظهر علامات تمدد وردية أو بنفسجية على البطن، الوركين والثديين.", descEn: "A dark vertical line appears down the belly (linea nigra). Stretch marks may develop on hips and breasts." },
                  { titleAr: "ليونة المفاصل والحوض", titleEn: "Relaxed Joints & Ligaments", descAr: "تصبح عظام ومفاصل الحوض أكثر ليونة ومرونة كاستعداد طبيعي وميكانيكي لتسهيل خروج الوليد.", descEn: "Maternal pelvic joints and ligaments loosen to naturally accommodate future delivery paths." },
                  { titleAr: "ألم أسفل الظهر", titleEn: "Lower Back Pain", descAr: "زيادة الضغط على العضلات. يُنصح بالنوم المريح على فراش ثابت متماسك، انتعال حذاء مسطح وتجنب الثقال.", descEn: "Strained spine. Sleep on a firm mattress, wear low-heeled footwear, and avoid lifting anything heavy." },
                  { titleAr: "العلاقة الذهنية والتركيز", titleEn: "Mental Focus & Concentration", descAr: "قد تلاحظ السيدة بعض التشتت المؤقت أو اضطراب طفيف في تسلسل التفكير والقدرة العالية على التركيز.", descEn: "Occasional minor mental fog or slight concentration issues can manifest under hormonal influence." },
                  { titleAr: "تغيرات الشعر والبشرة", titleEn: "Hair Thickness", descAr: "يصبح الشعر أكثر بريقاً وكثافة ويميل لأن يكون دهنياً، مع توهج ملحوظ بالبشرة نتيجة زيادة الدورة الدموية.", descEn: "Hair often becomes thicker and slightly oilier, accompanied by a natural pregnancy facial glow." },
                  { titleAr: "زيادة فرصة التهابات البول", titleEn: "Urinary Tract Infections (UTI)", descAr: "تتزايد فرصة الإصابة بالتهابات وتشنج المسالك البولية. احرصي تماماً على شرب ما لا يقل عن 8 أكواب ماء يومياً.", descEn: "Elevated risk of UTIs due to pelvic muscle relaxation. Secure 8 glasses of pure water daily to flush the tract." },
                  { titleAr: "حرقة المعدة والحموضة", titleEn: "Heartburn & Indigestion", descAr: "ارتجاع أحماض المعدة خصوصاً بعد تناول وجبات دسمة ممتلئة بالدهون، الأطعمة المقلية، أو كثيرة البهارات الحارة.", descEn: "Gastric acid reflux triggers easily, especially after high-fat, rich, heavily fried, or spicy dishes." },
                  { titleAr: "تمدد وشد عضلات الرحم", titleEn: "Uterine Muscle Stretching", descAr: "الشعور بنوبات خفيفة متباعدة من الشد والارتخاء على جانبي الرحم نتيجة تمدد أربطته الداعمة لثقل الجنين.", descEn: "Experiencing periodic mild tightening and relaxing spans as uterine support ligaments stretch." }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50/50 dark:bg-[#0f1717] hover:bg-slate-50 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-1.5 transition-all">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 block">✓ {idx+1}</span>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{language === 'en' ? item.titleEn : item.titleAr}</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed font-normal">{language === 'en' ? item.descEn : item.descAr}</p>
                  </div>
                ))}
              </div>
            )}

            {activeEduTrimester === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { titleAr: "تسارع زيادة الوزن الكلية", titleEn: "Rapid Monthy Weight Gain", descAr: "يزداد وزن الجسم الكلي بنسق أسرع ومكثف مقارنة بالسابق تزامناً مع اكتمال نمو أعضاء جنينكِ.", descEn: "Your physical weight increases swiftly in the final weeks as the baby rapidly formats survival fat cells." },
                  { titleAr: "تسرب حليب الثدي التمهيدي", titleEn: "Premature Milk Secretion", descAr: "قد يزداد إفراز وتسرب حليب التغذية الأولي تدريجياً ليكون جاهزاً لإرضاع وتمنيع جهاز الطفل الهضمي.", descEn: "Occasional visible dripping of primary antibody-rich milk ready to guard your newborn's stomach." },
                  { titleAr: "ركل وحركات الجنين المرئية", titleEn: "Strong Visible Fetal Kicks", descAr: "تصبح تشنجات والتفافات الجنين قوية جداً بحيث يمكنكِ مراقبة تحرك جدار البطن بشكل واضح وصارخ.", descEn: "Active rolls and kicks become highly vigorous; you can easily observe abdominal shifts from outside." },
                  { titleAr: "تورم الأطراف السفلية والآلام", titleEn: "Leg, Feet & Hand Swelling", descAr: "زيادة حجم الدم وثقل الرحم يؤدي لتجمع السوائل وتورم القدمين واليدين والكاحلين، مع ألم مستمر بالساقين والظهر.", descEn: "Increased blood volume and fluid deposits may swell feet, ankles, and hands, causing skeletal strain." },
                  { titleAr: "ضيق وصعوبة التنفس", titleEn: "Shortness of Breath", descAr: "الشعور بضيق ملحوظ في هواء التنفس والشهيق عندما يدفع الرحم الحجاب الحاجز ويضغط على قاعدة الرئتين.", descEn: "Mild breathlessness when the uterus pushes high up, compressing the diaphragm and space for lungs." },
                  { titleAr: "صعوبة النوم والراحة الصحية", titleEn: "Insomnia & Sleep Distress", descAr: "صعوبة الاستقرار في سرير النوم وصعوبة الحصول على قسط وافر من الراحة نتيجة ثقل حجم البطن وعضلاته.", descEn: "Finding a comfortable resting angle becomes challenging due to abdominal load, leading to sleep issues." },
                  { titleAr: "بروز البواسير الشرجية المزعجة", titleEn: "Hemorrhoid Discomfort", descAr: "بروز وتورم أوردة منطقة الشرج نتيجة ضغط الرحم والثقل العالي للبطن وحالات الإمساك غير المعالجة.", descEn: "Swollen venous clusters around the anal canal prompted by high pelvic pressure and untreated constipation." },
                  { titleAr: "كثرة التبول وسلس البول", titleEn: "Frequent Checks & Urine Leaks", descAr: "هبوط رأس الجنين في الحوض واقترابه من عنق الرحم يضغط على جزء المثانة مسبباً حاجة تبول مستمرة وتسرب البول.", descEn: "A dropping fetal head presses firmly on your bladder, keeping urine levels low and causing trace leaks." },
                  { titleAr: "ازدياد شدة حموضة وحرق المعدة", titleEn: "Severe Heartburn & Acidity", descAr: "ارتفاع منسوب عصارات الهضم والحرقة الشديدة بالمعدة لضيق جوف البطن ووصول الرحم لأعلى الحدود.", descEn: "Stomach reflux worsens significantly as the uterine top space reaches high levels near the digestion area." },
                  { titleAr: "هبوط الرحم وزيادة الانقباضات", titleEn: "Dropping Uterus & Pre-contractions", descAr: "ينخفض الرحم لأسفل لتهيؤ قناة الولادة، وتزداد انقباضات الحوض الخفيفة التمهيدية وتكرار تدفقها كتدريب.", descEn: "The womb drops into the pelvis as birth pre-contractions become frequent, preparing the body for active labor." }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50/50 dark:bg-[#0f1717] hover:bg-slate-50 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-1.5 transition-all">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 block">✓ {idx+1}</span>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{language === 'en' ? item.titleEn : item.titleAr}</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed font-normal">{language === 'en' ? item.descEn : item.descAr}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2 Content: Healthy Choices & Safety */}
        {activeEduTab === 'guide' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Nutrition & Water */}
              <div className="p-5 sm:p-6 bg-emerald-50/30 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 rounded-3xl space-y-4">
                <span className="p-2 bg-emerald-500 dark:bg-emerald-950/40 text-white rounded-xl inline-block">
                  <Activity className="w-5 h-5" />
                </span>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                    {language === 'en' ? 'Healthy Nutrition & Fluid Guidelines' : 'إرشادات التغذية السليمة وتحديات الوزن'}
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    <li className="flex gap-2">
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">•</span>
                      <span>{language === 'en' ? 'Normal Pregnancy weight gain targets a moderate (10 - 15) kilograms range.' : 'المعدل الطبيعي لزيادة الوزن الإجمالية للحامل ذات الوزن المعتدل تتراوح بين (١٠ - ١٥) كغم مجملاً.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">•</span>
                      <span>{language === 'en' ? 'Drink 6 to 8 cups of pure water daily to avoid system fatigue and block UTIs.' : 'تناولي الوفير من المياه بمعدل ٦ إلى ٨ أكواب من الماء يومياً لدعم رطوبة خلاياك وطرد السموم.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">•</span>
                      <span>{language === 'en' ? 'Consume small, balanced, frequent meals to minimize digestive loads.' : 'قومي بتقسيم الأغذية لوجبات متوازنة صغيرة الحجم وكرريها عدة مرات تجنباً لكسل الهضم والحرقة.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">•</span>
                      <span>{language === 'en' ? 'Limit caffeine strictly (limit daily tea/coffee to only 1 or 2 cups maximum).' : 'قللي واحتوي حصيلة الكافيين والمنبهات (كالشاي والقهوة) إلى كوب واحد أو اثنين كأقصى حد يومياً.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">•</span>
                      <span>{language === 'en' ? 'Avoid high-sugar treats, heavily fried oil dishes, and artificial diet sweeteners.' : 'تجنبي المأكولات المقلية الغارقة بالزيوت، الأطعمة السكرية الغنية، والمحليات الصناعية وصودا الدايت.'}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Safety Precautions & Dangers */}
              <div className="p-5 sm:p-6 bg-rose-50/30 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/60 rounded-3xl space-y-4">
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                    {language === 'en' ? 'General Protective Warnings & Measures' : 'محاذير بيئية وحركية بالغة الأهمية للسلامة'}
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    <li className="flex gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{language === 'en' ? 'Strictly avoid any exposure to diagnostic X-ray radiation during pregnancy.' : 'تجنبي التعرض لأي من موجات الأشعة السينية (X-rays) منعاً للتشوه الجنيني المبكر.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{language === 'en' ? 'Never clean cat litter boxes personally due to risk of Toxoplasmosis.' : 'تجنبي تماماً تنظيف ومعالجة مفرغات وصناديق فضلات القطط خشية مرض داء المقوسات (التوكسوبلازما).'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{language === 'en' ? 'Wash hands deeply and ensure meat is fully cooked under high heat.' : 'اغسلي يديكِ جيداً فوراً بعد لمس اللحوم النيئة واحرصي تماماً على طهي وتثبيت نضج اللحوم كلياً بالحرارة.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{language === 'en' ? 'Avoid chemical cosmetics, paint sprays, and strong household pesticides.' : 'تجنبي مستحضرات التجميل مجهولة الصنع، كيماويات البخ، الرش الكيميائي ومبيدات الحشرات القوية.'}</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{language === 'en' ? 'Car Safety: Fasten the belt above and below your stomach, never across it.' : 'أمان المركبة: اربطي حزام أمان السيارة دائماً بحيث ينقسم فوق البطن وتحته وتجنبي سحبه فوق البطن مباشرة.'}</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 3 Content: Labor Stages & True Contractions */}
        {activeEduTab === 'labor' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Labor physiological metrics (Left 5 cols) */}
              <div className="lg:col-span-5 bg-slate-50 dark:bg-[#0f1717] border border-slate-100 dark:border-slate-800 p-5 rounded-3xl space-y-4">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'How Active Labor Prepares Your Body' : 'التحولات الميكانيكية لعنق الرحم والمخاض'}
                </h4>
                
                <div className="space-y-4">
                  <div className="bg-white dark:bg-[#162222] p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Effacement (Cervix Thinning)' : 'إمحاء وتقصير عنق الرحم'}
                    </span>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal font-normal">
                      {language === 'en' 
                        ? 'Before active labor begins, the bottom cervix (originally 3.5 to 4 cm long) softens and thins out as a smooth gateway.' 
                        : 'خلال نهاية شهور الحمل، يلين عنق الرحم الذي يبلغ طوله المعتاد من ٣.٥ إلى ٤ سم، ويبدأ بالقصر والترقق تدريجياً ليكون ممراً سلساً.'}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#162222] p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Dilation (Opening 0 to 10 cm)' : 'انفتاح وتوسع فتحة الرحم'}
                    </span>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal font-normal">
                      {language === 'en' 
                        ? 'Measured in centimeters by specialized medical midwives, starting slow and opening fully up to 10 cm (complete expansion).' 
                        : 'يُقاس معدل توسع الرحم من صفر سم إلى ١٠ سم (توسع كامل). تبدأ هذه التغيرات بطيئة جداً في المراحل الأولى ثم تتسارع.'}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#162222] p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Water Leaking (Rupture of Membranes)' : 'تمزق الأغشية ونزول كيس السائل'}
                    </span>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal font-normal">
                      {language === 'en' 
                        ? 'When the water bag wrapping the baby ruptures, warm amniotic fluids begin trickling down, signaling urgent delivery preparation.' 
                        : 'انفجار غشاء كيس الماء المحيط بالجنين يؤدي لتدفق سائل دافئ مائي، تليق بك المبادرة العاجلة والتواصل المباشر مع صالة الولادة.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Real vs False Contractions Comparison (Right 7 cols) */}
              <div className="lg:col-span-7 bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 p-5 rounded-3xl space-y-4">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100">
                  {language === 'en' ? 'How to tell Real Labor from Braxton Hicks contractions' : 'مفرّق الفروقات: طلق الولادة الحقيقي مقابل الطلق الكاذب'}
                </h4>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-end text-slate-500 dark:text-slate-400 border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100 font-bold bg-slate-50 dark:bg-[#0f1717]">
                        <th className="p-2 bg-amber-50/50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 rounded-s-md">{language === 'en' ? 'Feature' : 'العلامة المقارنة'}</th>
                        <th className="p-2">{language === 'en' ? 'False Labor (Braxton Hicks)' : 'تقلصات الولادة الكاذبة'}</th>
                        <th className="p-2 bg-amber-50/20 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 rounded-e-md">{language === 'en' ? 'Real Labor Contractions' : 'تقلصات الولادة الحقيقية'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-normal text-[11px] sm:text-xs">
                      <tr>
                        <td className="p-2 font-bold bg-slate-50/30">{language === 'en' ? 'Regularity' : 'الانتظام الزمني'}</td>
                        <td className="p-2 text-slate-500 dark:text-slate-400">{language === 'en' ? 'Irregular, far apart, stops after brief time.' : 'غير منتظمة التوقيت ومتباعدة نسبياً.'}</td>
                        <td className="p-2 text-slate-800 dark:text-slate-100 font-bold">{language === 'en' ? 'Extremely regular; starts at intervals of 30-60 secs.' : 'منتظمة بامتياز، تتقارب بالتدريج، وتستمر لمدة ٣٠ - ٦٠ ثانية.'}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-bold bg-slate-50/30">{language === 'en' ? 'Location of pain' : 'موقع تركز الألم'}</td>
                        <td className="p-2 text-slate-500 dark:text-slate-400">{language === 'en' ? 'Felt only in general abdominal or front.' : 'غالباً تتركز في منطقة البطن أو واجهة الرحم.'}</td>
                        <td className="p-2 text-slate-800 dark:text-slate-100 font-bold">{language === 'en' ? 'Felt intensely in low back and wraps to abdomen.' : 'ألم شديد يبدأ بأسفل الظهر وينعكس كلياً بأسفل البطن.'}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-bold bg-slate-50/30">{language === 'en' ? 'Response to motion' : 'التفاعل مع الحركة'}</td>
                        <td className="p-2 text-slate-500 dark:text-slate-400">{language === 'en' ? 'Fades and stops when resting or walking.' : 'تتوقف أو تهدأ التقلصات بالحركة أو الاسترخاء.'}</td>
                        <td className="p-2 text-slate-800 dark:text-slate-100 font-bold">{language === 'en' ? 'Continues or even increases in strength on walking.' : 'تستمر الشدة كلياً وتتضاعف القوة عند الوقوف والمشي.'}</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-bold bg-slate-50/30">{language === 'en' ? 'Cervix thinning' : 'أثرها على عنق الرحم'}</td>
                        <td className="p-2 text-slate-500 dark:text-slate-400">{language === 'en' ? 'Never leads to any change in cervix.' : 'لا تؤثر على عنق الرحم ولا تؤدي لأي ترقق.'}</td>
                        <td className="p-2 text-slate-800 dark:text-slate-100 font-bold">{language === 'en' ? 'Actively thins, softens, and dilates the cervix.' : 'تساعد بفاعلية عالية على تليين عنق الرحم وتوسيعه تهيؤاً.'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Direct Urgent Transport to Delivery Room (Page 27) */}
            <div className="p-5 sm:p-6 bg-red-50 dark:bg-rose-950/40 border border-red-100 dark:border-rose-900/60 rounded-3xl space-y-4">
              <span className="p-2 bg-red-600 text-white rounded-xl inline-block font-bold">
                <AlertCircle className="w-5 h-5" />
              </span>
              <div className="space-y-2">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-red-800 dark:text-rose-200">
                  {language === 'en' ? 'OBSTETRIC URGENCY: Do not delay, proceed directly to delivery room!' : 'هام وعاجل جداً: أمور طبية لا يجب السكوت عنها وتستدعي التوجه المباشر لصالة الولادة!'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  {language === 'en' 
                    ? 'According to official medical directives, if a pregnant mother experiences any of these 5 symptoms prior or close to week 36, transport her to the nearest emergency hospital immediately:'
                    : 'بناءً على الضوابط الطبية العاجلة في الدليل الإرشادي للأمومة، إذا ظهرت على الحامل أي من هذه الأعراض الـ 5 المباشرة، توجهي فوراً ودون انتظار لغرفة الطوارئ أو صالة الولادة بالمستشفى:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
                  <div className="p-3 bg-white dark:bg-[#162222] rounded-2xl border border-red-100 dark:border-rose-900/60 text-center space-y-1">
                    <Droplets className="w-5 h-5 text-red-600 mx-auto" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{language === 'en' ? 'Amniotic Fluid Burst' : 'انفجار كيس الماء'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block leading-tight">{language === 'en' ? 'Amniotic fluid leaking' : 'نزول أو تسرب كيس السوائل'}</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#162222] rounded-2xl border border-red-100 dark:border-rose-900/60 text-center space-y-1">
                    <Activity className="w-5 h-5 text-red-600 mx-auto" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{language === 'en' ? 'Decreased Fetal Moves' : 'ضعف حركة الجنين'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block leading-tight">{language === 'en' ? 'Less than 10-12 kicks daily' : 'أقل من ١٠ إلى ١٢ حركة واضحة في اليوم'}</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#162222] rounded-2xl border border-red-100 dark:border-rose-900/60 text-center space-y-1">
                    <AlertTriangle className="w-5 h-5 text-red-600 mx-auto" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{language === 'en' ? 'Vaginal Bleeding' : 'نزول دم أو نزيف'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block leading-tight">{language === 'en' ? 'Vaginal spotting/bleeding' : 'نزيف مهبلي واضح وصريح'}</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#162222] rounded-2xl border border-red-100 dark:border-rose-900/60 text-center space-y-1">
                    <Thermometer className="w-5 h-5 text-red-600 mx-auto" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{language === 'en' ? 'High Systemic Fever' : 'ارتفاع حاد بالحرارة'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block leading-tight">{language === 'en' ? 'Body temperature spike' : 'حمى حادة تفوق الحرارة الطبيعية'}</span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#162222] rounded-2xl border border-red-100 dark:border-rose-900/60 text-center space-y-1">
                    <Wind className="w-5 h-5 text-red-600 mx-auto" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{language === 'en' ? 'Severe Headache / Dyspnea' : 'صداع شديد وضيق نفس'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block leading-tight">{language === 'en' ? 'Continuous severe headache' : 'صداع متواصل أو صعوبة بالغة بالتنفس'}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </section>
      </>
      )}

      {/* DANGER SIGNS DURING PREGNANCY */}
      {activePregTopic === 'danger' && (
      <section className="bg-gradient-to-br from-rose-50/50 via-amber-50/20 to-white border border-rose-100 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className={`flex flex-col md:flex-row gap-5 justify-between items-start md:items-center border-b border-rose-100 dark:border-rose-900/60 pb-5 ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-200 text-xs font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              {language === 'en' ? 'National Healthcare Guidelines' : 'الأدلة الإرشادية الوطنية المعتمدة'}
            </span>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
              {language === 'en' 
                ? 'Danger Signs in Pregnancy: Safe Maternal Guard' 
                : 'لحمايتك وحماية جنينك: انتبهي لعلامات الخطورة'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {language === 'en'
                ? 'If you experience any of these symptoms, do not hesitate, consult your physician, or visit your nearest primary health clinic or regional hospital immediately.'
                : 'انتبهي جيداً لهذه العلامات الـ 11 التحذيرية، واستشيري طبيبكِ أو توجهي لقسم الطوارئ دون أي تأخير.'}
            </p>
          </div>
          
          <a
            href="tel:24441999"
            className="flex-none inline-flex items-center gap-2 bg-rose-500 dark:bg-rose-950/40 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-md cursor-pointer transition-all hover:scale-103"
          >
            <PhoneCall className="w-4 h-4" />
            {language === 'en' ? 'Medical Contact Center: 24441999' : 'مركز الاتصال والاستفسارات: ٢٤٤٤١٩٩٩'}
          </a>
        </div>

        {/* 11 Signs Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: 1,
              titleAr: "تورم الجسد العام",
              titleEn: "Generalized Body Swelling",
              descAr: "انتفاخ غير طبيعي بالوجه، اليدين، أو سائر الجسم قد يدل على مضاعفات في ضغط الدم أو الكلى.",
              descEn: "Abnormal swelling of the face, hands, or general body signaling blood pressure or renal distress.",
              icon: <Activity className="w-4 h-4" />,
              color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/60"
            },
            {
              id: 2,
              titleAr: "صداع مستمر وحاد",
              titleEn: "Continuous Severe Headache",
              descAr: "تشعرين بصداع متواصل شديد لا يزول بمسكنات خفيفة، وقد يشير لمؤشر ارتفاع ضغط الدم المفاجئ.",
              descEn: "A continuous, intense headache that doesn't disappear with light analgesics, indicating high BP risk.",
              icon: <AlertCircle className="w-4 h-4" />,
              color: "text-rose-500 bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/60"
            },
            {
              id: 3,
              titleAr: "تشوش أو زغللة في الرؤية",
              titleEn: "Blurred or Disturbed Vision",
              descAr: "ضبابية الرؤية، تضاعف المشاهد، أو توهجات مضيئة بالعين قد تسبق حالات نوبات تسمم الحمل.",
              descEn: "Vision blurring, double eyesight, or flashing light spots which can precede preeclampsia fits.",
              icon: <Eye className="w-4 h-4" />,
              color: "text-teal-600 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900"
            },
            {
              id: 4,
              titleAr: "صعوبة وضيق في التنفس",
              titleEn: "Difficulty Breathing",
              descAr: "صعوبة حادة ومفاجئة بالتنفس أو الشعور بالاختناق تمنع تدفق الأكسجين الطبيعي لمشيمة جنينك.",
              descEn: "Acute, sudden breathing difficulty or shortness of breath affecting crucial placental oxygen delivery.",
              icon: <Wind className="w-4 h-4" />,
              color: "text-teal-600 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900"
            },
            {
              id: 5,
              titleAr: "الشحوب الشديد للأطراف والوجه",
              titleEn: "Severe Paleness",
              descAr: "شحوب واصفرار ملحوظ بالبشرة وباطن الجفون والشفاه ينتج عن فقر الدم الحاد المؤثر على الجنين.",
              descEn: "Pronounced skin, eyelid, and facial paleness from severe anemia which stalls proper fetal growth.",
              icon: <Heart className="w-4 h-4" />,
              color: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/60"
            },
            {
              id: 6,
              titleAr: "تشنجات (اختلاجات حركية)",
              titleEn: "Convulsions or Seizures",
              descAr: "رعشات لا إرادية ونوبات تشنجية عصبية، وهي حالة طبية طارئة تستدعي الإنعاش والتدخل المباشر.",
              descEn: "Involuntary tremors or nervous fits, representing an absolute obstetric emergency for recovery.",
              icon: <Zap className="w-4 h-4" />,
              color: "text-yellow-600 bg-yellow-50 border-yellow-100"
            },
            {
              id: 7,
              titleAr: "تورم مؤلم في أحد الساقين دون الأخرى",
              titleEn: "Swelling in One of the Legs",
              descAr: "انتفاخ وتصلب مع حرارة خفيفة يتركز بساق واحدة، قد ينذر بقابلية تجلط الدم بالأوردة العميقة.",
              descEn: "Unilateral leg swelling with mild warmth, signaling potential risk of deep vein thrombosis.",
              icon: <Activity className="w-4 h-4" />,
              color: "text-teal-500 bg-teal-50 dark:bg-teal-950/50 border-teal-100 dark:border-teal-900"
            },
            {
              id: 8,
              titleAr: "ألم شديد أو مستمر في البطن",
              titleEn: "Severe or Continuous Abdominal Pain",
              descAr: "مغص مؤلم متواصل في منطقة الرحم أو أعلى المعدة دون تراجع، قد ينذر بانفصال جزئي للمشيمة.",
              descEn: "Severe, unyielding pain in the womb or upper abdomen, which may signal early placental abruption.",
              icon: <AlertTriangle className="w-4 h-4" />,
              color: "text-orange-500 bg-orange-50 border-orange-100"
            },
            {
              id: 9,
              titleAr: "حمى مستمرة مجهولة السبب",
              titleEn: "Continuous Fever of Unknown Cause",
              descAr: "ارتفاع ملحوظ بحرارة الجسم (أعلى من 38 درجة مئوية) دون أعراض إنفلونزا، مما يعني التهاباً داخلياً.",
              descEn: "Persistent high body temp (above 38°C) without flue signs, indicating systemic infection risks.",
              icon: <Thermometer className="w-4 h-4" />,
              color: "text-red-500 bg-red-50 dark:bg-rose-950/40 border-red-100 dark:border-rose-900/60"
            },
            {
              id: 10,
              titleAr: "نزف مهبلي أو تسرب السائل الأمنيوسي",
              titleEn: "Vaginal Bleeding or Amniotic Fluid Leakage",
              descAr: "نزول قطرات أو بقع دموية، أو تدفق مفاجئ للسائل المحيط بالجنين يبعث على الخطر الفوري.",
              descEn: "Any vaginal spotting/bleeding, or sudden clear warm fluid leaking of the sac, highly critical.",
              icon: <Droplets className="w-4 h-4" />,
              color: "text-red-600 bg-red-50 dark:bg-rose-950/40 border-red-100 dark:border-rose-900/60"
            },
            {
              id: 11,
              titleAr: "ألم حاد عند الضغط على عضلات الساق الخلفية",
              titleEn: "Pain on Pressing Back Calf Muscles",
              descAr: "وجع شديد وغصة تحت الركبة عند لمس ربلة الساق الخلفية يزداد مع الوقوف أو ثني أصابع القدم لأعلى.",
              descEn: "Sharp localized pain when massaging or pressing the back calf muscles, worsened during standing.",
              icon: <AlertTriangle className="w-4 h-4" />,
              color: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/60"
            }
          ].map((sign) => (
            <div 
              key={sign.id} 
              className={`flex gap-3 p-4 rounded-2xl bg-white dark:bg-[#162222] border border-slate-100 dark:border-slate-800 shadow-2xs hover:scale-102 hover:shadow-xs transition-all ${isRtl ? 'text-end' : 'text-start'}`}
            >
              {/* Left/Right circle badge for MOH Number IDs */}
              <div className="flex flex-col items-center justify-start gap-2 flex-none">
                <span className="w-6 h-6 rounded-full bg-rose-500 dark:bg-rose-950/40 text-white font-display text-xs font-bold flex items-center justify-center shadow-xs">
                  {sign.id}
                </span>
                <span className={`p-1.5 rounded-lg border ${sign.color}`}>
                  {sign.icon}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                  {language === 'en' ? sign.titleEn : sign.titleAr}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed font-medium">
                  {language === 'en' ? sign.descEn : sign.descAr}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* DYNAMIC DUE DATE & GESTATIONAL AGE CALCULATOR */}
      {activePregTopic === 'calculator' && (
      <>
      <PregnancyDueDateCalculator onSelectWeek={setSelectedWeek} />



      {/* CLINICAL GESTATIONAL SYMPTOMS & HOME CARE SUPPORT */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-start">
          <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 dark:text-slate-100">
            {language === 'en' ? 'Common Pregnancy Symptoms & How to Handle Them' : 'اعراض الحمل الشائعة وكيفية التعامل معها'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pe-1">
          {PREGNANCY_SYMPTOMS.map((sym, index) => {
            const localizedSym = getSymptomsText(index, sym);
            return (
              <div 
                key={index}
                className={`bg-slate-50/45 dark:bg-[#0f1717] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 ${isRtl ? 'text-end' : 'text-start'}`}
              >
                <div className="border-b border-slate-200/55 dark:border-slate-800 pb-1.5">
                  <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 block">
                    {localizedSym.symptom}
                  </h4>
                  <span className="text-[10px] text-slate-400 dark:text-slate-400 mt-1 block leading-relaxed">
                    <strong className="text-slate-500 dark:text-slate-400 font-bold">{language === 'en' ? 'Clinical Cause: ' : 'لماذا يحدث ذلك؟ '}</strong> {localizedSym.why}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold block">{language === 'en' ? 'Safe Home Remedies:' : 'طرق التسكين المنزلية الآمنة:'}</span>
                  <ul className="space-y-1">
                    {localizedSym.remedies.map((rem: string, remIdx: number) => (
                      <li key={remIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-1.5 leading-normal">
                        <span className="text-amber-700 dark:text-amber-300 mt-1 flex-none">•</span>
                        <span>{rem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      </>
      )}

      {/* GESTATIONAL PRENATAL FITNESS GUIDE */}
      {activePregTopic === 'exercise' && (
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-start">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-amber-700 dark:text-amber-300" />
            {language === 'en' ? 'Clinical Prenatal Exercise Guidelines' : 'دليل التمارين الرياضية الآمنة لكل ثلث حملي'}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            {language === 'en' ? 'Medically monitored movement advice supporting systemic circulation, labor flexibility, and posture.' : 'مخطط إرشادي بالحركات الفيزيائية السلمية للحفاظ على صحة الدوران والمرونة'}
          </p>
        </div>

        {/* Trimester selections in exercise */}
        <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-[#0f1717] p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 select-none">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTrimesterExercise(t)}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTrimesterExercise === t 
                  ? 'bg-amber-700 text-white shadow-xs' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 hover:bg-slate-100'
              }`}
            >
              {language === 'en' ? `Trimester ${t}` : `الثلث ${t === 1 ? 'الأول (شهور ١-٣)' : t === 2 ? 'الثاني (شهور ٤-٦)' : 'الثالث (شهور ٧-٩)'}`}
            </button>
          ))}
        </div>

        {/* Exercise display contents */}
        {EXERCISE_GUIDELINES.filter(e => e.trimester === activeTrimesterExercise).map((ex, exIdx) => {
          // Compute index in original static data array to find correct translations
          const origIdx = EXERCISE_GUIDELINES.findIndex(o => o.trimester === activeTrimesterExercise);
          const localizedEx = getExerciseTranslation(origIdx !== -1 ? origIdx : 1, ex);
          return (
            <div key={exIdx} className={`grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 ${isRtl ? 'text-end' : 'text-start'}`}>
              
              {/* Left overview */}
              <div className="md:col-span-4 bg-linear-to-bl from-rose-50/20 to-amber-50/60 p-5 rounded-2xl border border-amber-100/50 dark:border-amber-900/60 space-y-2.5">
                <h4 className="font-display font-bold text-sm sm:text-base text-amber-700 dark:text-amber-300">{localizedEx.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">{localizedEx.overview}</p>
              </div>

              {/* Right details */}
              <div className="md:col-span-8 space-y-4">
                <div className="space-y-2">
                  <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold block">{language === 'en' ? 'Medically Safe Exercises & Movements:' : 'التدريبات الحركية المسموحة والفعالة:'}</strong>
                  <div className="space-y-1.5">
                    {localizedEx.safe.map((item: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-normal">
                        <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 text-[10px] font-bold flex items-center justify-center flex-none mt-0.5">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Warning lines */}
                <div className="p-3.5 bg-red-50 dark:bg-rose-950/40 border border-red-100 dark:border-rose-900/60 rounded-xl text-xs text-red-800 dark:text-rose-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-none mt-0.5" />
                  <div>
                    <strong className="font-bold block">{language === 'en' ? 'Severe Protective Constraints & Warnings:' : 'تحذيرات وموانع السلامة البالغة:'}</strong>
                    <div className="space-y-1 mt-1 font-normal leading-normal text-slate-700 dark:text-slate-200 text-[11px]">
                      {localizedEx.warnings.map((warn: string, warnIdx: number) => <p key={warnIdx}>• {warn}</p>)}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </section>
      )}

    </div>
  );
}
