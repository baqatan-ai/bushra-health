import {
  ALLERGY_ALARM_FOODS,
  BREASTFEEDING_POSITIONS,
  COMMON_BREASTFEEDING_ISSUES,
  DEVELOPMENTAL_MILESTONES,
  PREGNANCY_SYMPTOMS,
  PREGNANCY_WEEKS,
  VACCINATION_SCHEDULE,
  WEANING_RECIPES,
  WEANING_STAGES,
} from '../data/staticData';
import feverDosingRaw from '../content/fever-dosing.json';
import supportContactsRaw from '../content/support-contacts.json';
import { resolveClinicalDataset } from '../content/loader';
import type { ClinicalEnvelope, FeverDosingPolicyItem } from '../content/types';
import type { SearchItem } from './search';

export function buildGlobalSearchIndex(options?: { isProd?: boolean }): SearchItem[] {
  const items: SearchItem[] = [];

  // 1. Fever Dose Calculator (only if approved or in dev)
  const feverResolved = resolveClinicalDataset(
    feverDosingRaw as ClinicalEnvelope<FeverDosingPolicyItem>,
    options
  );
  if (feverResolved.available) {
    items.push({
      id: 'tool-fever-dose',
      category: 'tool',
      route: '/tools/fever-dose',
      title: {
        ar: 'حاسبة جرعة خافض الحرارة والحمى الآمنة (باراسيتامول وإيبوبروفين)',
        en: 'Safe Pediatric Fever Dose Calculator (Paracetamol & Ibuprofen)',
      },
      summary: {
        ar: 'حساب جرعة خافض الحرارة والحمى بالوزن وتركيز العبوة مع التحقق من العمر (أقل من ٣ أشهر / ٦ أشهر) وسجل الجرعات.',
        en: 'Weight-based fever medicine calculator with bottle strength check, oral syringe, and dose timer.',
      },
      keywords: [
        'باراسيتامول',
        'ايبوبروفين',
        'ادول',
        'بنادول',
        'حمى',
        'حرارة',
        'سخونة',
        'جرعة',
        'قطرات',
        'شراب',
        'fever',
        'paracetamol',
        'ibuprofen',
        'dose',
        'dosage',
        'temperature',
      ],
      stageTags: ['child'],
    });
  }

  // 2. WHO Growth Tool
  items.push({
    id: 'tool-who-growth',
    category: 'tool',
    route: '/tools/growth',
    title: {
      ar: 'منحنى نمو الطفل القياسي (منظمة الصحة العالمية WHO)',
      en: 'WHO Child Growth Standards (0–60 Months)',
    },
    summary: {
      ar: 'قياس الوزن والطول ومحيط الرأس ومؤشر الكتلة ومراعاة العمر المصحح للأطفال الخدج.',
      en: 'Track weight, length/height, head circumference, and BMI percentiles with preterm corrected age.',
    },
    keywords: [
      'نمو',
      'وزن',
      'طول',
      'محيط الرأس',
      'منحنى',
      'خدج',
      'who',
      'growth',
      'percentile',
      'weight',
      'height',
      'bmi',
    ],
    stageTags: ['child'],
  });

  // 3. Cycle & Family Planning
  items.push({
    id: 'tool-cycle',
    category: 'tool',
    route: '/tools/cycle',
    title: {
      ar: 'حاسبة الدورة والإباضة والتخطيط الأسري',
      en: 'Cycle, Ovulation & Family Planning Tracker',
    },
    summary: {
      ar: 'حساب أيام الإباضة ونافذة الخصوبة التقديرية ووسائل المباعدة بين الولادات.',
      en: 'Estimate cycle days, ovulation window, and birth spacing methods.',
    },
    keywords: [
      'دورة',
      'تبويض',
      'إباضة',
      'خصوبة',
      'مباعدة',
      'تخطيط أسري',
      'cycle',
      'ovulation',
      'fertility',
      'spacing',
    ],
    stageTags: ['cycle'],
  });

  // 4. Premarital Screening & Thalassemia / Sickle Cell
  items.push({
    id: 'guide-premarital',
    category: 'guide',
    route: '/premarital',
    title: {
      ar: 'فحص ما قبل الزواج (الثلاسيميا والأنيميا المنجلية)',
      en: 'Premarital Genetic Screening (Thalassemia & Sickle Cell)',
    },
    summary: {
      ar: 'محاكاة التوافق الوراثي للوقاية من الثلاسيميا وفقر الدم المنجلي والمراكز المعتمدة في عُمان.',
      en: 'Genetic compatibility simulator for thalassemia and sickle cell traits plus certified Oman clinics.',
    },
    keywords: [
      'فحص قبل الزواج',
      'ثلاسيميا',
      'منجلية',
      'توافق وراثي',
      'أمراض الدم',
      'premarital',
      'thalassemia',
      'sickle cell',
      'genetic',
    ],
  });

  // 5. Autism Screening (M-CHAT-R)
  items.push({
    id: 'tool-autism',
    category: 'tool',
    route: '/tools/autism-screening',
    title: {
      ar: 'استبيان مسح طيف التوحد المبكر (M-CHAT-R) ١٦–٣٠ شهراً',
      en: 'Early Autism Screening Checklist (M-CHAT-R) 16–30 Months',
    },
    summary: {
      ar: 'فحص تطوري من ٢٠ سؤالاً معتمداً عند زيارة ١٨ شهراً في عُمان لمتابعة التواصل المبكر.',
      en: '20-question developmental screening administered at 18–24 months in Oman.',
    },
    keywords: [
      'توحد',
      'طيف التوحد',
      'تواصل',
      '١٨ شهر',
      'autism',
      'm-chat',
      'mchat',
      'screening',
      'toddler',
    ],
    stageTags: ['child'],
  });

  // 6. Breastfeeding & Women's Health & Weaning
  items.push({
    id: 'guide-breastfeeding',
    category: 'guide',
    route: '/breastfeeding',
    title: {
      ar: 'الرضاعة الطبيعية، وضعيات الإرضاع وحاسبة الحليب',
      en: 'Breastfeeding Holds, Latch & Milk Intake Guide',
    },
    summary: {
      ar: 'الوضعيات الصحيحة للالتقام وحل مشاكل التشققات والاحتقان وإدرار الحليب للأم العاملة.',
      en: 'Ergonomic nursing holds, latching guidance, engorgement relief, and expressed milk storage.',
    },
    keywords: ['رضاعة', 'حليب', 'إدرار', 'التقام', 'breastfeeding', 'latch', 'milk'],
    stageTags: ['child', 'pregnancy'],
  });

  items.push({
    id: 'guide-womens-health',
    category: 'women',
    route: '/womens-health',
    title: {
      ar: 'صحة المرأة: فحص الثدي، مسحة عنق الرحم، وسن الأمان',
      en: "Women's Wellness: Breast Screening, Pap Smear & Menopause",
    },
    summary: {
      ar: 'خطوات الفحص الذاتي، إرشادات الماموجرام، الفحص الوقائي لعنق الرحم، وصحة العظام.',
      en: 'Breast self-exam steps, mammogram schedule, cervical screening, and menopause care.',
    },
    keywords: [
      'صحة المرأة',
      'ثدي',
      'ماموجرام',
      'عنق الرحم',
      'سن الأمان',
      'mammogram',
      'pap',
      'menopause',
      'breast',
    ],
  });

  items.push({
    id: 'guide-child-card',
    category: 'child',
    route: '/child/default/vaccines',
    title: {
      ar: 'بطاقة صحة الطفل (الوردية والزرقاء) وفحص المواليد والتطعيمات',
      en: 'Child Health Record (Pink/Blue Card), Newborn Screening & Vaccines',
    },
    summary: {
      ar: 'متابعة جدول التطعيمات الوطني والبرنامج الوطني لفحص المواليد الـ ٢٦ مرضاً.',
      en: 'Track national immunization milestones and newborn metabolic & hearing screening.',
    },
    keywords: ['تطعيمات', 'لقاح', 'البطاقة الوردية', 'مواليد', 'vaccines', 'immunization', 'newborn'],
    stageTags: ['child'],
  });

  // 7. Pregnancy Weeks & Symptoms
  PREGNANCY_WEEKS.forEach((w) => {
    items.push({
      id: `preg-week-${w.week}`,
      category: 'pregnancy',
      route: `/pregnancy/week/${w.week}`,
      title: {
        ar: `الأسبوع ${w.week} من الحمل: ${w.babySizeComparisonAr}`,
        en: `Pregnancy Week ${w.week}: ${w.babySizeComparisonEn ?? w.babySizeComparisonAr}`,
      },
      summary: {
        ar: w.motherChangesAr,
        en: w.motherChangesEn ?? w.motherChangesAr,
      },
      keywords: [
        'حمل',
        `اسبوع ${w.week}`,
        `week ${w.week}`,
        w.babySizeComparisonAr,
        'pregnancy',
        'fetal',
      ],
      stageTags: ['pregnancy'],
    });
  });

  PREGNANCY_SYMPTOMS.forEach((s, idx) => {
    items.push({
      id: `preg-symptom-${idx}`,
      category: 'pregnancy',
      route: '/pregnancy/week/12',
      title: {
        ar: s.symptomAr,
        en: s.symptomAr,
      },
      summary: {
        ar: `${s.whyAr} — ${s.remediesAr[0] ?? ''}`,
        en: `${s.whyAr}`,
      },
      keywords: ['حمل', 'أعراض الحمل', 'غثيان', 'حموضة', 'ظهر', 'pregnancy', 'nausea', 'heartburn'],
      stageTags: ['pregnancy'],
    });
  });

  // 8. Breastfeeding holds & issues
  BREASTFEEDING_POSITIONS.forEach((pos, idx) => {
    items.push({
      id: `bf-pos-${idx}`,
      category: 'guide',
      route: '/breastfeeding',
      title: { ar: pos.titleAr, en: pos.titleAr },
      summary: { ar: pos.descAr, en: pos.descAr },
      keywords: ['رضاعة', 'وضعية', 'breastfeeding', 'hold', ...pos.tagsAr],
      stageTags: ['child'],
    });
  });

  COMMON_BREASTFEEDING_ISSUES.forEach((issue) => {
    items.push({
      id: `bf-issue-${issue.id}`,
      category: 'faq',
      route: '/breastfeeding',
      title: { ar: issue.problemAr, en: issue.problemEn ?? issue.problemAr },
      summary: {
        ar: issue.solutionsAr[0] ?? '',
        en: issue.solutionsEn?.[0] ?? issue.solutionsAr[0] ?? '',
      },
      keywords: ['رضاعة', 'حليب', 'تشققات', 'احتقان', 'breastfeeding', 'engorgement', 'supply'],
      stageTags: ['child'],
    });
  });

  // 9. Weaning stages, recipes, allergies
  WEANING_STAGES.forEach((st, idx) => {
    items.push({
      id: `weaning-stage-${idx}`,
      category: 'child',
      route: '/weaning',
      title: { ar: `الفطام: ${st.rangeAr}`, en: `Weaning: ${st.rangeEn}` },
      summary: { ar: st.introAr, en: st.introAr },
      keywords: ['فطام', 'أطعمة', 'تغذية', 'weaning', 'solids'],
      stageTags: ['child'],
    });
  });

  WEANING_RECIPES.forEach((rec) => {
    items.push({
      id: `weaning-rec-${rec.id}`,
      category: 'child',
      route: '/weaning',
      title: { ar: rec.titleAr, en: rec.titleEn ?? rec.titleAr },
      summary: {
        ar: `${rec.ageRangeAr} • ${rec.ingredientsAr.slice(0, 2).join('، ')}`,
        en: `${rec.ageRangeEn ?? rec.ageRangeAr} • ${rec.ingredientsEn?.slice(0, 2).join(', ') ?? ''}`,
      },
      keywords: ['وصفة', 'طعام رضيع', 'فطام', 'recipe', 'baby food'],
      stageTags: ['child'],
    });
  });

  ALLERGY_ALARM_FOODS.forEach((food, idx) => {
    items.push({
      id: `weaning-allergy-${idx}`,
      category: 'faq',
      route: '/weaning',
      title: { ar: food.titleAr, en: food.titleEn },
      summary: { ar: food.notesAr, en: food.notesEn },
      keywords: ['حساسية', 'عسل', 'حليب أبقار', 'ملح', 'allergy', 'honey', 'botulism'],
      stageTags: ['child'],
    });
  });

  // 10. Vaccines & Milestones
  VACCINATION_SCHEDULE.forEach((v) => {
    items.push({
      id: `vac-${v.id}`,
      category: 'child',
      route: '/child/default/vaccines',
      title: { ar: v.nameAr, en: v.nameEn ?? v.nameAr },
      summary: {
        ar: `${v.ageStageAr}: ${v.diseasesAr}`,
        en: `${v.ageStageEn ?? v.ageStageAr}: ${v.diseasesEn ?? v.diseasesAr}`,
      },
      keywords: ['تطعيم', 'لقاح', v.ageStageAr, v.diseasesAr, 'vaccine', 'immunization'],
      stageTags: ['child'],
    });
  });

  DEVELOPMENTAL_MILESTONES.forEach((m, idx) => {
    items.push({
      id: `milestone-${idx}`,
      category: 'child',
      route: '/child/default/vaccines',
      title: { ar: `تطور الطفل: ${m.ageRangeAr}`, en: `Child Milestones: ${m.ageRangeAr}` },
      summary: { ar: `${m.motorAr} ${m.socialAr}`, en: m.motorAr },
      keywords: ['تطور', 'مهارات', 'حبو', 'جلوس', 'ابتسامة', 'milestones', 'development'],
      stageTags: ['child'],
    });
  });

  // 11. Support Contacts
  const contactsResolved = resolveClinicalDataset(
    supportContactsRaw as ClinicalEnvelope<{
      id: string;
      phone: string;
      title: { ar: string; en: string };
      description: { ar: string; en: string };
      status: 'draft' | 'approved';
    }>,
    options
  );
  if (contactsResolved.available) {
    contactsResolved.items.forEach((c) => {
      items.push({
        id: `contact-${c.id}`,
        category: 'faq',
        route: '/ask',
        title: c.title,
        summary: c.description,
        keywords: ['طوارئ', 'اتصال', 'مستشفى', c.phone, 'emergency', 'helpline', 'oman'],
      });
    });
  }

  return items;
}
