/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  HealthCenter,
  PremaritalChecklist,
  PregnancyWeekData,
  HospitalBagItem,
  CommonBreastfeedingIssue,
  WeaningRecipe,
  VaccineItem
} from '../types';

export const HEALTH_CENTERS: HealthCenter[] = [
  {
    id: 'center-1',
    name: 'مركز الخوير الصحي - الفحص والتحصين قبل الزواج',
    nameEn: 'Al Khuwair Health Center - Premarital Screening',
    city: 'Muscat',
    address: 'مسقط - الخوير، شارع المجمع',
    addressEn: 'Muscat - Al Khuwair, Complex Street',
    phone: '24484111',
    workingHours: 'من الأحد إلى الخميس: ٧:٣٠ ص - ٢:٣٠ م',
    workingHoursEn: 'Sunday to Thursday: 7:30 AM - 2:30 PM',
    isCertified: true
  },
  {
    id: 'center-2',
    name: 'مجمع صلالة الصحي - الفحص الوراثي والمخبري',
    nameEn: 'Salalah Health Complex - Genetic & Lab Screening',
    city: 'Salalah',
    address: 'ظفار - صلالة، شارع الرباط',
    addressEn: 'Dhofar - Salalah, Al Ribat Street',
    phone: '23211111',
    workingHours: 'من الأحد إلى الخميس: ٧:٣٠ ص - ٢:٣٠ م',
    workingHoursEn: 'Sunday to Thursday: 7:30 AM - 2:30 PM',
    isCertified: true
  },
  {
    id: 'center-3',
    name: 'مجمع صحار الصحي الممتد - عيادات الفحص الآمن',
    nameEn: 'Sohar Extended Health Complex - Premarital Clinics',
    city: 'Sohar',
    address: 'شمال الباطنة - صحار، قرب المستشفى المرجعي',
    addressEn: 'North Al Batinah - Sohar, near Referral Hospital',
    phone: '26841222',
    workingHours: 'من الأحد إلى الخميس: ٧:٣٠ ص - ٢:٣٠ م',
    workingHoursEn: 'Sunday to Thursday: 7:30 AM - 2:30 PM',
    isCertified: true
  },
  {
    id: 'center-4',
    name: 'مجمع نزوى الصحي - الفحص الوراثي والمخبري',
    nameEn: 'Nizwa Health Complex - Genetic & Lab Screening',
    city: 'Nizwa',
    address: 'الداخلية - نزوى، شارع الحصن',
    addressEn: 'Al Dakhiliyah - Nizwa, Al Hisn Street',
    phone: '25411111',
    workingHours: 'من الأحد إلى الخميس: ٧:٣٠ ص - ٢:٣٠ م',
    workingHoursEn: 'Sunday to Thursday: 7:30 AM - 2:30 PM',
    isCertified: true
  },
  {
    id: 'center-5',
    name: 'مجمع صور الصحي - عيادة الفحوصات الجينية والمعدية',
    nameEn: 'Sur Health Complex - Genetic & Infectious Screening',
    city: 'Sur',
    address: 'جنوب الشرقية - صور، حي العيجة',
    addressEn: 'South Al Sharqiyah - Sur, Al Ayjah',
    phone: '25541111',
    workingHours: 'من الأحد إلى الخميس: ٧:٣٠ ص - ٢:٣٠ م',
    workingHoursEn: 'Sunday to Thursday: 7:30 AM - 2:30 PM',
    isCertified: true
  }
];

export const INITIAL_PREMARITAL_CHECKLIST: PremaritalChecklist[] = [
  { id: 'chk-1', taskAr: 'البطاقة الشخصية سارية المفعول للطرفين (أصل وصورة)', taskEn: 'Valid National ID for both partners (original & copy)', requiredFor: 'both', isDone: false },
  { id: 'chk-2', taskAr: 'حجز موعد مسبق عبر البوابة الصحية الموحدة أو تطبيق شِفاء (Shifa)', taskEn: 'Pre-book appointment via Oman MoH portal or Shifa app', requiredFor: 'both', isDone: false },
  { id: 'chk-3', taskAr: 'صورة شخصية حديثة مقاس 4x6 سم', taskEn: 'Recent 4x6 cm personal photograph', requiredFor: 'husband', isDone: false },
  { id: 'chk-4', taskAr: 'تقرير طبي من مستشفى سلطاني مرجعي في حال وجود أمراض وراثية معروفة بالعائلة', taskEn: 'Medical report if hereditary blood disorders exist in the family', requiredFor: 'both', isDone: false },
  { id: 'chk-5', taskAr: 'وثيقة الإقامة لغير العمانيين مع دفع الرسوم المقررة (الفحص مجاني ومباشر للمواطنين)', taskEn: 'Residence card for non-Omanis (free of charge for Omani citizens)', requiredFor: 'both', isDone: false },
];

export const PREGNANCY_WEEKS: PregnancyWeekData[] = [
  {
    week: 4,
    trimester: 1,
    babySizeAr: "حجم بذرة الخشخاش (حوالي ١ ملم)",
    babySizeComparisonAr: "بذرة خشخاش صغيرة",
    babyWeight: "< 1 غرام",
    babyLength: "0.1 سم",
    motherChangesAr: "قد تلاحظين غياب الدورة الشهرية، وربما نزول قطرات دم خفيفة للغاية تسمى (دم التعشيش). تبدأ مستويات هرمون الحمل (HCG) بالارتفاع بشكل طفيف وقد تبدئين بالشعور بليونة في الثدي أو تغير طفيف بالمزاج.",
    importantTipsAr: [
      "ابدئي فوراً بتناول حمض الفوليك (Folic Acid) بجرعة ٤٠٠ ميكروغرام يوماً لحماية الجنين من عيوب الأنبوب العصبي.",
      "تجنبي تناول أي أدوية دون استشارة طبيبك المختص.",
      "تجنبي التدخين والتدخين السلبي تماماً والحد من كمية الكافيين المستهلكة."
    ]
  },
  {
    week: 8,
    trimester: 1,
    babySizeAr: "حجم حبة الفراولة (حوالي ١.٦ سم)",
    babySizeComparisonAr: "حبة توت بري / فراولة ناعمة",
    babyWeight: "1 غرام",
    babyLength: "1.6 سم",
    motherChangesAr: "تزداد أعراض غثيان الحمل الصباحي، والنفور من بعض الأطعمة أو الروائح. يزداد الشعور بالتعب والإرهاق بسبب الجهد الذي يبذله جسمك لبناء المشيمة والرحم ينمو تدريجياً ليكون بحجم حبة الليمون.",
    importantTipsAr: [
      "تناولي وجبات صغيرة متكررة طوال اليوم لتجنب الغثيان، والاحتفاظ ببعض البسكويت المالح بجانب السرير لتناوله فور الاستيقاظ.",
      "احرصي على شرب ما لا يقل عن ٨ إلى ١٠ أكواب من الماء يومياً للترطيب الفعال.",
      "احجزي موعد فحص الحمل الأول للتأكد من نبض الجنين وصحة كيس الحمل بالسونار."
    ]
  },
  {
    week: 12,
    trimester: 1,
    babySizeAr: "حجم حبة الليمون الصغير والبرقوق (حوالي ٥.٤ سم)",
    babySizeComparisonAr: "حبة ليمون أخضر صغيرة",
    babyWeight: "14 غرام",
    babyLength: "5.4 سم",
    motherChangesAr: "تتشكل أعضاء طفلك بالكامل تقريباً ويبدأ في الحركة العشوائية الخفيفة جداً التي لا تشعرين بها بعد. تتقلص احتمالات الإجهاض بشكل كبير هذا الأسبوع. ربما يبدأ غثيان الحمل بالتحسن تدريجياً، ويبدأ الوزن بالزيادة الطفيفة.",
    importantTipsAr: [
      "استمري على الفيتامينات الأساسية الموصوفة واستشيري طبيبك بخصوص إجراء فحوصات فحص التشوهات الكروموسومية المبكرة.",
      "مارسي رياضة المشي الخفيف والآمن لتحفيز الدورة الدموية.",
      "استخدمي مرطبات آمنة للجلد للوقاية من علامات تمدد البشرة التي قد تبدأ بالتطور."
    ]
  },
  {
    week: 16,
    trimester: 2,
    babySizeAr: "حجم حبة الأفوكادو (حوالي ١١.٦ سم)",
    babySizeComparisonAr: "حبة أفوكادو ناضجة",
    babyWeight: "100 غرام",
    babyLength: "11.6 سم",
    motherChangesAr: "تستعيدين طاقتك ونشاطك وتتخلصين من غثيان الثلث الأول. قد تبدئين بالشعور بضربات خفيفة للغاية في بطنك كرفرفة الفراشة (خاصة لو كان هذا حملك الثاني). يظهر الحمل بوضوح على شكل انتفاخ لطيف ومستدير في أسفل البطن.",
    importantTipsAr: [
      "النوم على ظهرك قد يبدأ بالضغط على الأوعية الدموية الكبرى؛ يفضل البدء بالنوم على الجانب الأيسر لضمان وصول الدم بالكامل للجنين.",
      "تأكدي من توافر كميات مناسبة من الكالسيوم والحديد في نظامك الغذائي اليومي.",
      "حافظي على فحوصات مراقبة ضغط الدم والبول الدورية لمنع أي مؤشرات على تسمم الحمل مبكراً."
    ]
  },
  {
    week: 20,
    trimester: 2,
    babySizeAr: "حجم الموزة الممتدة (حوالي ٢٥.٦ سم)",
    babySizeComparisonAr: "حبة موز متوسطة",
    babyWeight: "300 غرام",
    babyLength: "25.6 سم",
    motherChangesAr: "لقد وصلتِ لمنتصف الرحلة! يستطيع طفلك الآن سماع دقات قلبك وصوتك الخارجي. ينمو الشعر والأظافر بشكل ملحوظ. قد تواجهين تقلصات خفيفة غير مؤلمة تسمى (مخاض براكستون هكس) لتجهيز الرحم، وتزداد الإفرازات المهبلية الطبيعية.",
    importantTipsAr: [
      "هذا هو التوقيت الأمثل لعمل هاف-سونار (السونار التفصيلي للتشوهات الشامل أو الأوعية الدموية وأعضاء الجنين الدقيقة).",
      "تحدثي مع طفلك واقرئي له؛ إذ تشير الدراسات أن الجنين يستجيب جيداً لصوت والدته وأبيه.",
      "مارسي تمارين تمدد الساقين والظهر لتجنب التشنجات العضلية الليلية الشائعة."
    ]
  },
  {
    week: 24,
    trimester: 2,
    babySizeAr: "حجم كوز الذرة (حوالي ٣٠ سم)",
    babySizeComparisonAr: "كوز ذرة طازج",
    babyWeight: "600 غرام",
    babyLength: "30 سم",
    motherChangesAr: "تتشكل الرئتان وتبدأ بنية الأوعية الدموية بالتكامل، وتتطور الحواس بشكل مذهل. قد تعانين من جفاف العينين، أو حكة طفيفة في البطن بسبب تمدد الجلد، والحاجة المتكررة للتبول بسبب ضغط الرحم والطفل على المثانة.",
    importantTipsAr: [
      "فترة الكشف عن سكري الحمل (GTT) تبدأ ما بين الأسبوع ٢٤ و الأسبوع ٢٨ عن طريق فحص الدم ومحلول السكر؛ لا تفوتيها.",
      "احرصي على الحفاظ على ترطيب البطن باستخدام زبدة الكاكاو أو زيت اللوز الطبيعي.",
      "تجنبي الوقوف الطويل لحماية الساقين من التورم والدوالي."
    ]
  },
  {
    week: 28,
    trimester: 3,
    babySizeAr: "حجم حبة الباذنجان الكبيرة (حوالي ٣٧.٦ سم)",
    babySizeComparisonAr: "حبة باذنجان كبيرة",
    babyWeight: "1000 غرام (١ كغم)",
    babyLength: "37.6 سم",
    motherChangesAr: "مرحلة الثلث الأخير بدأت! يفتح الجنين عينيه ويغلقهما وتتأثر ضرباته بالضوء الخارجي. قد تشعرين بحرقة المعدة وعسر الهضم بسبب ارتجاع الحمض نتيجة ضغط الرحم على الجهاز الهضمي، وقد يزداد ثقل الحركة وصعوبة النوم المريح.",
    importantTipsAr: [
      "قسمي وجباتك إلى ٥ أو ٦ وجبات صغيرة جداً لتخفيف حرقة المعدة والابتعاد عن الأطعمة الحارة والدسمة قبل النوم.",
      "راقبي نمط حركة الجنين وعدد الركلات يومياً؛ ينبغي ألا تقل عن ١٠ ركلات في غضون ساعتين عند استرخائك.",
      "استعيني بوسادة الحمل المخصصة لدعم الظهر والبطن أثناء النوم الجانبي."
    ]
  },
  {
    week: 32,
    trimester: 3,
    babySizeAr: "حجم حبة الاسكواش / اليقطين المتوسطة (حوالي ٤٢.٤ سم)",
    babySizeComparisonAr: "حبة هندباء / يقطين ممتد",
    babyWeight: "1700 غرام",
    babyLength: "42.4 سم",
    motherChangesAr: "أصبح طفلك مكتملاً تقريباً وتتحول الحركات الحادة إلى تقلبات لقلة المساحة في الداخل. قد تعانين من تورم في الكاحلين واليدين بفعل احتباس السوائل، وألم خفيف في عظام الحوض تمهيداً للولادة.",
    importantTipsAr: [
      "اكتبي خطة ولادتك وشاركيها مع رفيق الحمل أو طبيبتك المختصة (الولادة الطبيعية، مسكنات الألم، الرضاعة الفورية).",
      "ارفعي قدميك كلما تسنى لكِ الجلوس لتقليل تورم الساقين وتدفق العائد الوريدي.",
      "تأكدي من تجهيز كافة مستندات وسجلات المستشفى لتكون في متناول اليد."
    ]
  },
  {
    week: 36,
    trimester: 3,
    babySizeAr: "حجم رزمة الخس الروماني الكبيرة (حوالي ٤٧.٤ سم)",
    babySizeComparisonAr: "خسة رومانية ممتلئة",
    babyWeight: "2600 غرام",
    babyLength: "47.4 سم",
    motherChangesAr: "يعتبر طفلك شبه مكتمل النمو الآن. ينزل الرأس غالباً لأسفل الحوض (وضعية الولادة)، مما يسهل تنفسك ويزيل الضغط عن المعدة، لكنه بالمقابل يرفع الضغط بشكل ملحوظ على المثاقة ويزيد من وجع الحوض والظهر.",
    importantTipsAr: [
      "امشِي بانتظام للمساعدة على تهيئة الحوض وتليين المفاصل بالتدريج للولادة الطبيعية.",
      "جهزي حقيبة الولادة بالكامل وضعيها في سيارتك أو عند مدخل المنزل.",
      "تعرفي على علامات المخاض الحقيقية (انقباضات منتظمة متقاربة، نزول الماء) لمغادرة المنزل فور حدوثها."
    ]
  },
  {
    week: 40,
    trimester: 3,
    babySizeAr: "حجم البطيخة الناضجة (حوالي ٥١.٢ سم)",
    babySizeComparisonAr: "حجم بطيخة ممتلئة دائرية",
    babyWeight: "3400 غرام (٣.٤ كغم تقريباً)",
    babyLength: "51.2 سم",
    motherChangesAr: "لقد نجحتِ ووصلتِ لخط النهاية! الجنين مستعد تماماً للخروج والتقاط أول شهيق له. قد تشعرين بنفاد الصبر والتوتر وربما تقلصات قوية جداً. يفرز الثدي مادة صفراء تسمى (اللبأ - Colostrum) الغني بالأجسام المضادة للطفل.",
    importantTipsAr: [
      "حافظي على هدوئك المطلق ومارسي تمارين التنفس العميق عند حدوث كل انقباضة.",
      "لا تترددي في التوجه للمستشفى في حال نزول السوائل أو حدوث آلام حوض حادة ومستمرة.",
      "تأكدي من غسل ملابس المولود الجديد بمنظف خالي من العطور وتركيب مقعد السيارة المخصص لحديثي الولادة."
    ]
  }
];

export const PREGNANCY_SYMPTOMS = [
  {
    symptomAr: "غثيان الصباح والقيء",
    whyAr: "نتيجة للارتفاع الحاد والمفاجئ في مستويات هرمون الحمل (HCG) والاستروجين.",
    remediesAr: [
      "تناول قطعة بسكويت جاف أو شابورة مالحة فور الاستيقاظ وقبل القيام من الفراش بـ ١٥ دقيقة.",
      "تقسيم الأطعمة إلى وجبات صغيرة خفيفة وتجنب حشو المعدة.",
      "ارتشاف مشروب الزنجبيل الدافئ أو تناول مكملات فيتامين B6 بعد استشارة الطبيبة."
    ]
  },
  {
    symptomAr: "التعب والإرهاق المستمر",
    whyAr: "يستهلك بناء المشيمة والرحم كميات هائلة من طاقة وأكسجين جسمك مع ارتفاع هرمون البروجسترون المهديء.",
    remediesAr: [
      "الاستسلام للراحة التامة وأخذ قيلولات قصيرة خلال النهار.",
      "التأكد من عدم وجود فقر دم بتناول مكملات الحديد الموصوفة بانتظام.",
      "المحافظة على الغذاء المتوازن الحاوي على البروتين والنشويات المعقدة لرفع مستويات الطاقة."
    ]
  },
  {
    symptomAr: "حموضة وحرقة المعدة",
    whyAr: "يرخي هرمون البروجسترون صمام المريء العلوي، فيما يضغط الرحم النامي على المعدة دافعاً الأحماض للأعلى.",
    remediesAr: [
      "تجنب الأطعمة المقلية، المسبكة، الحارة، والحمضيات تماماً.",
      "عدم الاستلقاء أو النوم مباشرة بعد تناول الطعام (الانتظار ساعتين على الأقل).",
      "استشارة طبيبك حول استخدام مضادات الحموضة الآمنة والمستخلصة من الكالسيوم."
    ]
  },
  {
    symptomAr: "ألم أسفل الظهر والحوض",
    whyAr: "ارتخاء الأربطة والمفاصل بفعل هرمون (الريلاكسين) بالإضافة لتغير مركز ثقل وتوازن الجسم مع تقدم عمر الجنين.",
    remediesAr: [
      "تجنب الكعب العالي تماماً وارتداء أحذية طبية مريحة وداعمة.",
      "استخدام وسائد حمل إضافية بين الركبتين وتحت البطن عند الاستلقاء الجانبي.",
      "أداء تمارين كيجل وتمارين تقوية الظهر اللطيفة والآمنة."
    ]
  }
];

export const INITIAL_HOSPITAL_BAG: HospitalBagItem[] = [
  // Mother's items
  { id: 'bag-m1', itemAr: 'أوراق التسجيل الطبي بالمستشفى وهوية الأم الوطنية ومذكرة الفحوصات', itemEn: 'Hospital registration papers, National ID, and antenatal card', category: 'mother', isPacked: false },
  { id: 'bag-m2', itemAr: 'قمصان ولادة قطنية مريحة وواسعة ذات فتحة أمامية لتسهيل الرضاعة الطبيعية (عدد ٣)', itemEn: '3 comfortable front-opening cotton nursing gowns', category: 'mother', isPacked: false },
  { id: 'bag-m3', itemAr: 'صدرية مخصصة للرضاعة بدون حدائد داعمة (عدد ٢)', itemEn: '2 wire-free nursing bras', category: 'mother', isPacked: false },
  { id: 'bag-m4', itemAr: 'فوط صحية مخصصة لفترة النفاس ذات امتصاص فائق وسراويل داخلية يمكن التخلص منها', itemEn: 'Postpartum maternity pads and disposable underwear', category: 'mother', isPacked: false },
  { id: 'bag-m5', itemAr: 'جوارب دافئة ونعال مريحة لحرية الحركة بالممرات', itemEn: 'Warm socks and comfortable non-slip slippers', category: 'mother', isPacked: false },
  { id: 'bag-m6', itemAr: 'مرطب شفاه وكريم العناية بتشققات الثدي (لانولين نقي)', itemEn: 'Lip balm and pure lanolin nipple cream', category: 'mother', isPacked: false },

  // Baby's items
  { id: 'bag-b1', itemAr: 'ملابس قطنية داخلية كاملة كافية (بربتوزات) (عدد ٤-٥)', itemEn: '4–5 soft cotton newborn bodysuits', category: 'baby', isPacked: false },
  { id: 'bag-b2', itemAr: 'أطقم خارجية (ملابس استقبال) وقبعات قطنية دافئة لحماية الرأس والأذنين', itemEn: 'Going-home outfits and soft cotton newborn hats', category: 'baby', isPacked: false },
  { id: 'bag-b3', itemAr: 'بطانيات قطنية ناعمة وخفيفة للف الطفل (قماط) عدد ٢', itemEn: '2 breathable cotton swaddle blankets', category: 'baby', isPacked: false },
  { id: 'bag-b4', itemAr: 'قنينة صغيرة من حفاضات حديثي الولادة ومناديل مبللة مائية خالية من العطور والكحول', itemEn: 'Newborn diapers and fragrance-free water wipes', category: 'baby', isPacked: false },
  { id: 'bag-b5', itemAr: 'مقعد السيارة الخاص بحديثي الولادة (يُثبت في السيارة مسبقاً قبل مغادرة المشفى)', itemEn: 'Rear-facing newborn car seat pre-installed in car', category: 'baby', isPacked: false },

  // Partner/Companion items
  { id: 'bag-p1', itemAr: 'ملابس مريحة إضافية وسماعات للهاتف وشاحن متنقل', itemEn: 'Spare comfortable clothes, earphones, and power bank', category: 'partner', isPacked: false },
  { id: 'bag-p2', itemAr: 'مستلزمات العناية الشخصية الأساسية (معجون أسنان وفرشاة وعطر خفيف)', itemEn: 'Basic toiletries (toothbrush, toothpaste)', category: 'partner', isPacked: false },
  { id: 'bag-p3', itemAr: 'بعض الوجبات الخفيفة والعملة النقدية والمشروبات المفضلة لمدى الانتظار', itemEn: 'Healthy snacks and water for companion', category: 'partner', isPacked: false },
];

export const EXERCISE_GUIDELINES = [
  {
    trimester: 1,
    titleAr: "تمارين الثلث الأول (من الأسبوع ١ إلى الأسبوع ١٣)",
    overviewAr: "الهدف في هذا الثلث هو المحافظة على روتين حركي بسيط وهادئ، دون إجهاد للجسم الذي يمر بتغيرات هرمونية سريعة.",
    safeExercisesAr: [
      "المشي السريع اللطيف لمدة ٢٠-٣٠ دقيقة يومياً بمعدل ٣-٤ مرات بالأسبوع.",
      "تمارين التمدد الخفيف لتقليل التوتر العضلي.",
      "تمارين قاع الحوض الأساسية (تمارين كيجل) لتقوية العضلات الداعمة للرحم."
    ],
    warningsAr: [
      "تجنبي القفز، الحركات الارتجاجية، أو زيادة درجة حرارة جسمك بشكل حاد.",
      "توقفي فوراً في حال شعرتِ بالدوار أو ضيق حاد بالتنفس."
    ]
  },
  {
    trimester: 2,
    titleAr: "تمارين الثلث الثاني (من الأسبوع ١٤ إلى الأسبوع ٢٧)",
    overviewAr: "هذه هي المرحلة الذهبية لممارسة التمارين واستعادة الحيوية بفعل انقضاء الغثيان وثبات الحمل نسبياً.",
    safeExercisesAr: [
      "اليوجا المخصصة للحوامل الاسترخائية ولتوسيع عضلات الحوض.",
      "السباحة والتمارين المائية الهوائية؛ خيار ممتاز لأن الماء يدعم وزن البطن كاملاً ويزيل الضغط عن مفاصل وركيكِ.",
      "تمارين الدوران اللطيف بالحوض باستخدام كرة الولادة الكبيرة (Kneeling/Swaying)."
    ],
    warningsAr: [
      "تجنبي تماماً التمارين التي تتطلب الاستلقاء التام على الظهر لأكثر من دقائق لمنع انضغاط الوريد الأجوف وتوجيه الدم.",
      "احذري الحركات التي تخل بالتوازن نظراً لتغير مركز الثقل بجسمك."
    ]
  },
  {
    trimester: 3,
    titleAr: "تمارين الثلث الثالث (من الأسبوع ٢٨ إلى الأسبوع ٤٠)",
    overviewAr: "التركيز هنا ينصب على تهيئة عضلات ومفاصل الحوض لعملية الولادة، وتخفيف ثقل وألم الظهر الزائد.",
    safeExercisesAr: [
      "تمارين القرفصاء اللطيفة المدعومة (Supported Squats) بتثبيت ظهرك على جدار أو التمسك بكرسي ثابت لتسهيل نزول رأس الجنين.",
      "المشي اليومي الخفيف وبخطوات ثابتة ووتيرة مهدئة.",
      "تمارين تليين عضلات الحوض على كرة الولادة بحركات دائرية وتكرارات مريحة."
    ],
    warningsAr: [
      "تجنبي التمارين الشديدة أو التي تضغط على ركبتيك ومفاصلك بشكل قاسي.",
      "احرصي على التوقف التام في حال ملاحظة أي تقلصات شديدة تشبه المخاض."
    ]
  }
];

export const BREASTFEEDING_POSITIONS = [
  {
    titleAr: "وضعية المهد التقليدية (Cradle Hold)",
    descAr: "هي الوضعية الأكثر شيوعاً. يرتكز رأس الطفل في انحناء كوع يد الأم على نفس الجانب الذي يرضع منه، وتدعم اليد الأخرى ظهره ومؤخرته. يُنصح بوضع وسادة تحت اليد وخلف ظهر الأم لدعم جلستها.",
    tipsAr: ["تأكدي من أن جسم طفلك مواجه لك تماماً (بطناً لبطن) ورأسه على خط مستقيم مع عموده الفقري."],
    tagsAr: ["مريحة للرضع الأكبر سناً", "تقليدية"]
  },
  {
    titleAr: "وضعية المهد المتقاطع (Cross-Cradle Hold)",
    descAr: "وضعية ممتازة للرضع الجدد أو الذين يواجهون صعوبة في الالتقام والسيطرة. تستخدم الأم اليد المعاكسة للثدي الذي يرضع منه لدعم رأس الطفل ورقبته عند قاعدة الجمجمة، بينما تدعم باليد الأخرى ثديها لتمريره بسلاسة للطفل.",
    tipsAr: ["امسكي رأس طفلك برفق خلف أذنيه دون الضغط على جبهته كي لا تدفعيه للخلف."],
    tagsAr: ["ممتازة للمواليد الصغار والخدج", "لتحكم فائق بالالتقام"]
  },
  {
    titleAr: "وضعية تحت الذراع أو كرة القدم الأمريكية (Football Hold)",
    descAr: "تحتضن الأم الطفل تحت ذراعها على الجانب بقرابة جانب الظهر، مثل حمل كرة القدم، ويرتكز رأسه على كف الأم الداعمة للرأس بمستوى الثدي. ممتازة جداً للأمهات اللاتي خضعن لولادة قيصرية لتجنب الضغط على الجرح.",
    tipsAr: ["استعيني بوسادة مريحة بجانبك ليرتكز عليها جسم الطفل بالكامل."],
    tagsAr: ["مثالية بعد العمليات القيصرية", "ممتازة لحجم الصدر الكبير"]
  },
  {
    titleAr: "الوضعية الجانبية / الاستلقاء الجانبي (Side-Lying Position)",
    descAr: "تستلقي الأم وطفلها على جانبيهما بشكل مواجه لبعضهما البعض، حيث يكون فم الطفل بمستوى الحلمة. يتيح هذا الخيار الراحة والاسترخاء للأم وبخاصة أثناء الليل أو بعد الخياطة الشرجية والولادات المنهكة.",
    tipsAr: ["احرصي تماماً على إبقاء المساحة حول وجه طفلك خالية من الأغطية والوسائد لتجنب كتم النفس المستقر."],
    tagsAr: ["مريحة للرضاعة الليلية", "تمنح راحة تامة للأم"]
  }
];

export const COMMON_BREASTFEEDING_ISSUES: CommonBreastfeedingIssue[] = [
  {
    id: 'issue-1',
    problemAr: 'ألم وتشققات الحلمة (Sore & Cracked Nipples)',
    symptomsAr: [
      'شعور بألم حاد وحارق عند الدقائق الأولى من التقاط الطفل للثدي.',
      'ظهور تشققات شعيرية خفيفة أو إحمرار مفرط بالجلد حول الحلمة.'
    ],
    solutionsAr: [
      'السبب الأكثر شيوعاً هو طريقة الالتقام غير الصحيحة للطفل؛ تأكدي أن الطفل يلتهم الهالة بالكامل وليس الحلمة فقط.',
      'ادهني الحلمة بقطرات من حليب ثديك بعد الفراغ من الرضاعة؛ حليب الأم يحتوي على مضادات طبيعية ومعقمة ومسرعة للشفاء والتئام الأنسجة.',
      'استخدمي كريم الانولين الطبي النقي المعالج والآمن تماماً للرضع دون حاجة لغسله قبل الرضعة القادمة.'
    ]
  },
  {
    id: 'issue-2',
    problemAr: 'احتقان وتورم الثدي (Breast Engorgement)',
    symptomsAr: [
      'تصلب الثدي وإحمراره بشكل مؤلم وشعور بالثقل الشديد.',
      'ارتفاع طفيف وموضعي في درجة حرارة الثدي وصعوبة التقاط الطفل للحشفة المتصلبة.'
    ],
    solutionsAr: [
      'احرصي على إرضاع طفلك بشكل مستمر على مدار اليوم (كل ساعتين لثلاث ساعات) وعصر الفائض يدوياً أو بمضخة الحليب.',
      'ضعي كمادات دافئة لطيفة أو خذي حمام دافئ قبل الرضاعة مباشرة لتحفيز وتسهيل إدرار الحليب المكتنز وسريانه.',
      'استخدمي كمادات باردة هادئة بين الرضعات لتخفيف الألم الضاغط والتورم الموضعي بالأنسجة.'
    ]
  },
  {
    id: 'issue-3',
    problemAr: 'قلة إدرار الحليب (Low Milk Supply)',
    symptomsAr: [
      'عدم سماع صوت ابتلاع منتظم من الرضيع أثناء الرضاعة.',
      'بكاء الرضيع المستمر بعد الرضاعة وشعوره بعدم الشبع، أو عدم زيادة وزنه بالشكل الطبيعي.'
    ],
    solutionsAr: [
      'تذكري أن حليب الثدي ينتج بمبدأ الطلب والعرض؛ كلما زاد الرضاعة والاستثارة وسحب الحليب، زاد إنتاج جسمك له.',
      'احرصي على شرب كميات هائلة من السوائل الطبيعية والمياه المغذية (٢.٥ إلى ٣ لتر يومياً) وأكثري من الشوفان والسمسم والشمر الدافئ وبذور الحلبة.',
      'أفرغي الثدي تماماً عند كل رضعة بمضخة الحليب اليدوية أو الكهربائية لتحفيز الغدد وتنشيط الهرمونات المنتجة.'
    ]
  }
];

export const WEANING_STAGES = [
  {
    rangeAr: "صفر - ٦ أشهر (رضاعة خالصة)",
    rangeEn: "0 - 6 Months (Exclusive)",
    introAr: "الخيار الذهبي للرضيع. تقتصر التغذية بالكامل وبشكل مطلق على الرضاعة الطبيعية الخالصة (أو الحليب المكمل النظيف عند الحاجة القهرية) دون إدخال أي ماء أو سوائل أو عصائر حتى في حر الصيف؛ إذ يحتوي حليب الأم على ٨٨٪ ماء نقي يروي ظمأ الرضيع تماماً.",
    allowedAr: ["الرضاعة الطبيعية المطلقة حسب الطلب للطفل (ليلاً ونهاراً)", "عند الحاجة: على الأقل ٦ رضعات بمعدل منتظم بالليل و٨ رضعات بالنهار خلال اليوم"],
    forbiddenAr: ["يمنع منعاً باتاً المياه المعدنية أو المحلاة", "يمنع شرب الأعشاب الطبية أو الشاي أو الجلوكوز الصيدلاني", "يمنع تماماً الحليب الحيواني البقري المباشر أو حليب الماعز", "يمنع إعطاء حليب مكثف أو عصائر صناعية"]
  },
  {
    rangeAr: "نهاية الشهر الرابع (حالات قهرية)",
    rangeEn: "End of 4 Months (Special Cases)",
    introAr: "أطوار استثنائية فقط. بعد استشارة طبيب الأطفال المتابع وعند ثبوت مؤشرات الجوع التنبيهية (عدم شبعه من الصدر، بكاء متواصل وبنية الطفل لا تزيد أو ظهور لهفة للأكل الصلب)، يُعطى الطفل كميات دقيقة جداً سهلة البلع ومصفاة تماماً.",
    allowedAr: ["أرز الأطفال المدعم بالحديد المخفف بحليب الأم (شبه سائل)", "هريس التفاح المطهو جيداً بالبخار والمصفى مائياً", "هريس الموز المستوي ناعماً جداً ومسحوقاً"],
    forbiddenAr: ["يمنع الملح أو السكر أو التوابل والمنكهات الصناعية", "يمنع العسل الطبيعي نهائياً لتلافي تسمم البوتيوليزم الوشيقي للرضع", "يمنع حليب الأبقار الطازج كمشروب", "يمنع قطع الفاكهة الصلبة تجنباً للغصة والشرقة عضلات البلع"]
  },
  {
    rangeAr: "نهاية الشهر السادس (٢ وجبة يومياً)",
    rangeEn: "End of 6 Months (2 Meals Daily)",
    introAr: "بداية الطور الفعلي للتغذية المكملة. حليب الأم وحده لم يعد كافياً لسلامة النمو وتعبئة الحديد ومقاومة الأنيميا؛ لذا يتحتم إدخال وجبتين يومياً بقوام مهروس متماسك (ليس سائلاً)، على أن يبقى حليب الأم مصدراً أساسياً.",
    allowedAr: ["إعطاء وجبتين يومياً بمقدار ٢ - ٣ ملاعق طعام ممتلئة في كل وجبة منفصلة", "مسلوق مهروس الشعير والأرز والشوفان والسميد", "صفار البيض المسلوق جيداً (الصفار فقط خالي تماماً من الزلال بياض البيض)", "هريس القرع والجزر والموز والإجاص مسلوقاً بالبخار"],
    forbiddenAr: ["يمنع زلال البيض (بياض البيض) الحامل لمؤشرات التحسس الفجائي", "يمنع تماماً إضافة الملح أو السكر أو العسل أو السمن البلدي في طعام الرضيع", "منع استخدام زجاجات الإرضاع (الغرشة)؛ لكونها تنقل البكتيريا وتشوش عملية الرضاعة"]
  },
  {
    rangeAr: "عمر ٧ - ٨ أشهر (٣ وجبات + وجبة خفيفة)",
    rangeEn: "Age 7 - 8 Months (3 Meals + 1 Snack)",
    introAr: "توسيع التنوع وقوام مهروس ناعم. تزداد الوجبات المكملة إلى ٣ وجبات بروتوبلازمية أساسية بالإضافة لوجبة واحدة خفيفة يومياً، ويثبت إدخال مصادر الحديد والدهون الصحية مع تكرار تقديم رشفات مياه الشرب النظيفة.",
    allowedAr: ["الكمية لكل وجبة أساسية: ٢.٥ فنجان قهوة ممتلئ، أو ما يعادل ثلثي (٢/٣) وعاء مخصص للرضع يسع ٢٥٠ مل", "اللحوم الطازجة والدجاج منزوع الجلد ومطحون الأنسجة جيداً", "البقوليات المطهية بعناية مثل الفول والعدس والماش المهروس", "زيت عباد الشمس وزيت الزيتون البكر المباشر بنسب خفيفة جداً"],
    forbiddenAr: ["ممنوع منعاً باتاً العسل والملح والسكر والتوابل الحارة", "ممنوع الشاي البني أو القهوة لتأثيرهما المدمر لامتصاص الحديد", "ممنوع تقديم الفاكهة دون إزالة البذور والقشور ونوى التمر والكرز"]
  },
  {
    rangeAr: "عمر ٩ - ١٢ شهراً (٣ وجبات + ٢ وجبة خفيفة)",
    rangeEn: "Age 9 - 12 Months (3 Meals + 2 Snacks)",
    introAr: "ترقية القوام للأطعمة المفرومة والصلبة الطيعة باليد. يتناول الطفل ٣ وجبات مفرومة خشناً ومهروسة بالشوكة وجبتين خفيفتين (مثل قطع الفواكه اللينة)، لتمكين الرضيع من تفعيل استخدام أصابعه وثقة الالتقاط للبلع الميكانيكي.",
    allowedAr: ["الكمية لكل وجبة أساسية: ٢.٥ فنجان قهوة ممتلئ، أو ثلاثة أرباع (٣/٤) وعاء رضع يسع ٢٥٠ مل", "الكبدة الحيوانية والبروتينات الكاملة والسمك منزوع العظام والشوك وقشر الحلمة", "بسكويت الرضع الدقيق والروب والجبن المبستر الطري قليل الملح بحسية وتدرج"],
    forbiddenAr: ["ممنوع العسل الطبيعي والملح الصناعي والسكر الأبيض", "ممنوع تماماً المشروبات الغازية والشيبس والمينو والحلويات الملونة المصنعة", "ممنوع المكسرات الكاملة، الفشار (الفرّاخ)، السجق، والحلوى الدائرية الصلبة تلافياً للاختناق الكامل"]
  },
  {
    rangeAr: "سنة فما فوق (نمو طعام العائلة الكامل)",
    rangeEn: "Age 12+ Months (Family Table)",
    introAr: "مرحلة السيادة والمائدة المفتوحة. يندمج الطفل كلياً في طعام العائلة المعتاد بعد تقطيع الأكلات لقطع آمنة صغيرة، وتستمر الرضاعة الطبيعية لتمام العامين لما يوفره حليب الأم من حنان وأمان وعناصر فسيولوجية ممتازة.",
    allowedAr: ["الكمية لكل وجبة أساسية: ٤ فناجين قهوة ممتلئة، أو وعاء كامل لوزن الطفل يسع ٢٥٠ مل", "الوجبات الثلاث الأساسية المعتادة (الافطار وجبة أساسية مع حليب كامل الدسم مبستر والخبز أو الخبز العماني الخفيف والدجاج)", "إدخال العسل الطبيعي، والبيض الكامل والملح المضاف إليه اليود بكمية خفيفة جداً"],
    forbiddenAr: ["تجنب المأكولات شديدة الملوحة أو البهارات الحارقة للغشاء المعوي للطفل", "تجنب المشروبات الغازية والمصنعة الملونة والمينو المالح والشيبس تجنباً للسمنة المفرطة وفقر الدم المستقبلي"]
  }
];

export const WEANING_RECIPES: WeaningRecipe[] = [
  {
    id: 'rec-1',
    titleAr: 'وجبة الشعير بصفار البيض وحليب الأم (دليل التغذية التكميلية الوطني ص ٣١/٣٤)',
    titleEn: 'Barley & Vital Egg Yolk Expressed Breast Milk Blend',
    ageRangeAr: 'نهاية ٦ أشهر فما فوق',
    ageRangeEn: '6 Months & Up',
    ingredientsAr: [
      '٣ ملاعق كبيرة من الشعير الطبيعي النظيف المطحون خفيفاً',
      'نصف كوب من الماء العذب النظيف الصالح للشرب لتسوية المسلوق',
      'صفار بيضة واحدة مطهية سلقاً بالكامل حتى الجفاف (يستبعد البياض تماماً قبل عمر السنة)',
      '٦ ملاعق كبيرة من حليب الأم المشفوط حديثاً لرنين المذاق والمناعة الفسيولوجية'
    ],
    ingredientsEn: [
      '3 full tablespoons of natural clean barley powder',
      '1/2 cup of clean purified water for boiling process',
      '1 hard-boiled organic egg yolk (avoid yolk whites completely before 12 months)',
      '6 tablespoons of freshly expressed breast milk for immune support'
    ],
    stepsAr: [
      'أضيفي الشعير الممسوح لماء الطهي ودعيه يطهى على نار هادئة ومنتظمة حتى ينضج الشعير المهروس تماماً ليمنح قواماً سلساً.',
      'افصلي صفار البيضة المسلوقة جيداً وأضيفيه لخليط الشعير الساخن.',
      'اهرسي المزيج بقوة باستخدام شوكة طعام نظيفة أو استعملي الخلاط الكهربائي حتى يصير الملمس مخملياً وناعماً.',
      'أضيفي الـ ٦ ملاعق المحددة من حليب الأم الدافئ، واخلطيها برفق؛ قدمي الوجبة دافئة ولذيذة ومشبّعة للرضيع.'
    ],
    stepsEn: [
      'Simmer barley powder in clean water on low heat until thoroughly cooked and soft-textured.',
      'Separate the hard-boiled yolk and add it to the warm cooked barley porridge.',
      'Mash the items aggressively with a sterilized fork or baby blender until thoroughly smooth.',
      'Pour 6 tablespoons of expressed breast milk, stir gently to achieve the ideal lukewarm temperature and serve.'
    ],
    prepTimeAr: '١٥ دقيقة',
    prepTimeEn: '15 Mins'
  },
  {
    id: 'rec-2',
    titleAr: 'وجبة الشوفان بقطع الدجاج والجزر وحليب الأم (دليل التغذية التكميلية الوطني ص ٣١/٣٤)',
    titleEn: 'Iron-Rich Oats with Minced Chicken, Carrots & Breast Milk',
    ageRangeAr: 'عمر ٦ - ٨ أشهر فما فوق',
    ageRangeEn: '6 - 8 Months & Up',
    ingredientsAr: [
      '٣ ملاعق كبيرة من رقائق الشوفان الكاملة النظيفة المخففة ومصفاة',
      'نصف كوب من الماء النظيف النقي المخصص للطبخ السليم للطفل',
      'قطعة صغيرة جداً من الدجاج البلدي الخالي كلياً من الدهون والشحوم والعظم والجلود',
      'حبة جزر صغيرة ناصعة طازجة ومغسولة مائياً ومقشرة ومحفزة بفيتامين أ',
      '٦ ملاعق كبيرة من حليب الأم لإعطاء رطوبة وبيلوجية الرضاعة والتجانس'
    ],
    ingredientsEn: [
      '3 full tablespoons of clean whole-grain oat flakes',
      '1/2 cup of clean drinking water for gentle boiling',
      'Small breast chicken chunk strictly skinless, boneless, and fat-free',
      '1 small fresh orange carrot, peeled, washed, and diced containing beta-carotene',
      '6 tablespoons of expressed warm breast milk to dilute the mixture'
    ],
    stepsAr: [
      'أضيفي الشوفان المصفى للماء ودعيه يطهى حتى يمتص السوائل كلياً وينتشر لزوجة دائرية ناعمة.',
      'اطهي قطعة الدجاج بشكل مستقل مع حبة الجزر المقطعة مكعبات في ماء سلق خفيف حتى يستوي جزئياً وبنعومة تامة بالمس.',
      'اهرسي الدجاج والجزر المطهو جيداً بفرك هادئ متماسك باستعمال شوكة أو خلاط للحصول على ألياف رقيقة سهلة البلع.',
      'أضيفي الشوفان اللزج المكتمل إلى مزيج الدجاج والجزر وادمجيها، ثم رطبي الوجبة بصب الغسيل الذهبي المتمثل بـ ٦ ملاعق حليب الأم وحركي وقدمي الوجبة.'
    ],
    stepsEn: [
      'Boil the oats flakes in water until they absorb the hydration and expand to a smooth density.',
      'Separately steam or boil the skinless chicken chunk and diced carrot until thoroughly tender.',
      'Finely slice, shred, or blend the cooked chicken and carrot into a uniform fine baby mash.',
      'Combine oats, chicken, and carrot. Stir in the 6 tablespoons of expressed breast milk to thin and warm up.'
    ],
    prepTimeAr: '٢٠ دقيقة',
    prepTimeEn: '20 Mins'
  },
  {
    id: 'rec-3',
    titleAr: 'وجبة الأرز مع السبانخ والروب والعدس المعزز بفتامين ج (دليل التغذية التكميلية الوطني ص ٣٢)',
    titleEn: 'Spinach & Lentil Rice with Rich Yogurt (YTT Booster)',
    ageRangeAr: 'عمر ٧ - ٩ أشهر فما فوق',
    ageRangeEn: '7 - 9 Months & Up',
    ingredientsAr: [
      '٣ ملاعق طعام كبيرة من الأرز الأبيض المغسول جيداً والمنقوع نصف ساعة بالماء',
      'معلقتان كبيرتان من العدس الأصفر المصفى والمنقوع نصف ساعة مسبقاً',
      'أوراق سبانخ خضراء طازجة ونظيفة منزوعة السيقان بالكامل ومقطعة ناعماً (مقدار كوب واحد)',
      'نصف كوب من الروب (الزبادي الطبيعي البارد المهدئ للمعدة والتسنين)',
      'قليل جداً من الزيت النباتي وزبدة عباد الشمس لمداد الطاقة السلوكية',
      'عصير نصف حبة برتقال طازجة (يُعطى للطفل بعد الوجبة لتمكين امتصاص الحديد من السبانخ)'
    ],
    ingredientsEn: [
      '3 tablespoons of white rice, washed and pre-soaked for 30 minutes',
      '2 tablespoons of split yellow lentils, washed and pre-soaked for 30 minutes',
      '1 cup of fresh dark-green spinach leaves, stems completely removed and finely chopped',
      '1/2 cup of natural cold yogurt (excellent for cooling teething gums)',
      'A drop of healthy vegetable oil or sunflower extract for calorie support',
      'Fresh juice of 1/2 orange (given post-meal to double iron absorption from spinach)'
    ],
    stepsAr: [
      'يسلق الأرز في وعاء مائي نظيف، وقبل اكتمال نضوجه بالكامل، أضيفي العدس المنقوع والسبانخ المقطعة لنفس الوعاء لتكتمل التسوية على نار هادئة.',
      'اخلطي المزيج الساخن بعد النضوج التام مع نصف كوب الروب البارد لتهدئة توازن الحرارة وتلطيف الملمس.',
      'اهرسي المكونات جيداً حتى تصبح ناعمة وقابلة للابتلاع السهل للمعدة.',
      'أضيفي قطرة الزيت النباتي، وحركيها؛ اعطي الطفل عصير برتقالة بعد الإفراغ من الوجبة لتقوية امتصاص الحديد فسيولوجياً.'
    ],
    stepsEn: [
      'Boil the pre-soaked rice. Right before it is fully done, add the lentils and spinach leaves to cook together on low heat.',
      'Blend the warm cooked rice, spinach, and lentils with half a cup of cold, natural cooling yogurt.',
      'Mash the ingredients into a smooth puree suitable for direct swallowing.',
      'Mix in a drop of vegetable oil. Ensure you offer 1/2 freshly squeezed orange juice juice after the meal to catalyze iron absorption.'
    ],
    prepTimeAr: '٢٥ دقيقة',
    prepTimeEn: '25 Mins'
  },
  {
    id: 'rec-4',
    titleAr: 'وجبة الأرز مع السمك الطازج والخضار والجلجلان والبرتقال (دليل التغذية التكميلية الوطني ص ٣٧)',
    titleEn: 'Savory Jasmine Rice with Flaky Fish & Ground Sesame',
    ageRangeAr: 'عمر ٩ - ١٢ شهراً فما فوق',
    ageRangeEn: '9 - 12 Months & Up',
    ingredientsAr: [
      '٣ ملاعق كبيرة من الأرز الأبيض المغسول والمنقوع بماء نظيف نصف ساعة',
      'قطعة صغيرة وفيرة من السمك الأبيض الفيليه (منظفة ومصفاة وخالية بالكامل من الجلد والشوك والقطع العظمية الحادة)',
      'كوب من أوراق الجلجلان الأخضر البلدي (الكزبرة الخضراء) المفروم ناعماً ومحسوس التذوق',
      'نصف حبة طماطم طازجة متوسطة، مغسولة ومقطعة ومنزوعة بذرها تماماً لتلافي عسر الهضم',
      'قليل من معلّقة زيت الزيتون أو الزيت النباتي الصحي وطاقة توازن فسيولوجية',
      'عصير مانجو أو جوافة طبيعي خالي من السكر والمحليات الصناعية (يُعطى للطفل بعد الوجبة مباشرة)'
    ],
    ingredientsEn: [
      '3 tablespoons of white jasmine rice, washed and pre-soaked for 30 minutes',
      'A small tender cut of white fish fillet (strictly checked to be skinless, boneless, and spine-free)',
      '1 cup of fresh local coriander (cilantro / jaljalan) leaves, finely chopped',
      '1/2 medium fresh tomato, thoroughly washed, skinned, and seeded to prevent colic',
      'A drop of healthy olive oil or vegetable oil for brain development lipids',
      'Raw fresh mango or protective guava juice (administered directly post-meal)'
    ],
    stepsAr: [
      'في وعاء طهي صغير، يسلق الأرز المنقوع مع نصف كوب ماء نظيف.',
      'اسلقي قطعة السمك البيضاء مع الجلجلان المفروم ومكعبات الطماطم في ماء طبخ دافئ حتى يستوي المزيج بالكامل على نار هادئة.',
      'ادمجي مسلوق السمك والجلجلان والطماطم مع الأرز واهرسي الأنسجة جيداً بالشوكة حتى يمتزج السمك والنشويات.',
      'اسكبي قطرة زيت الزيتون وحركيها؛ اعطي الطفل عصير المانجو الغني بفيتامين ج بعد الفراغ من الوجبة لإنعاش التذوق وتسريع توازن تغذية البصر.',
    ],
    stepsEn: [
      'Cook pre-soaked rice in a small, covered pot with clean drinking water.',
      'Gently steam or simmer the fresh fish fillet with chopped coriander and seedless tomato on low heat.',
      'Integrate the cooked fish and vegetables with the jasmine rice; mash thoroughly with a sterilized fork.',
      'Blend in a drop of extra virgin olive oil. Administer homemade sugar-free mango juice post-feed to maximize vitamin efficacy.'
    ],
    prepTimeAr: '٢٠ دقيقة',
    prepTimeEn: '20 Mins'
  }
];

export const ALLERGY_ALARM_FOODS = [
  {
    titleAr: "حليب الأبقار الطازج وحليب الماعز الحيواني كمشروب رئيسي",
    titleEn: "Fresh Raw Cow’s or Goat’s Animal Infant Milk",
    symptomsAr: "طفح جلدي شديد الإحمرار حول الفم والجفون، مغص حاد وصراخ تشنجي وبكاء هستيري متصل، حدوث نزيف معوي صامت فسيولوجياً وخروج خلايا دموية دقيقة بالأمعاء.",
    symptomsEn: "Immediate red skin hives across the cheeks, severe crying fits from abdominal cramps, or silent microscopic intestinal bleeding triggers.",
    notesAr: "تنبه الأدلة الإرشادية الوطنية للتغذية ص ٤٠ بشكل قاطع بعدم تقديم الحليب الحيواني البقري كمشروب طعام قبل إكمال الطفل عامه الأول؛ لكون كليتيه وجهازه الهضمي غير قادرين على تحمل الكازين الكثيف الذي يفتقر تماماً للحديد والفيتامينات الوقائية.",
    notesEn: "National pediatric nutrition guidelines strongly ban cow's milk before 12 months. It loads the baby's kidneys with heavy casein protein structures and completely lacks vital iron, triggering severe anemia."
  },
  {
    titleAr: "الملح الصناعي والتوابل والمنكهات المركّبة",
    titleEn: "Industrial Table Salt, Spicy Condiments, & MSG",
    symptomsAr: "إجهاد كلوي حاد، جفاف واحتقان للأوعية الدموية في جسم الرضيع وصعوبة استساغة الأغذية الطبيعية الهادئة بفعل تحسس خلايا اللسان المفرط.",
    symptomsEn: "Severe renal strain, systemic body dehydration, and future rejection of mild organic vegetables due to early sensory overstimulation.",
    notesAr: "يأخذ جسم الرضيع الملح الكافي لنموه من حليب الأم بشكل طبيعي وفير، وإضافة الملح تضر كليتي الرضيع بشكل بليغ قبل سن السنة. بعد عمر السنة يمكن استخدام ملح اليود فقط وبكمية ضئيلة جداً بالطبخ العائلي.",
    notesEn: "Infants naturally receive sufficient sodium levels from breast milk alone. Adding industrial table salt severely compromises developing kidneys. Post-1 year, only mild iodized salt is permitted."
  },
  {
    titleAr: "العسل الطبيعي النظيف (خطر التسمم السجقي الفتاك)",
    titleEn: "Pure Honey (Standard Infant Botulism Spore Risk)",
    symptomsAr: "شلل حركي تدريجي لعضلات الرضيع، وهن وضعف عام في العضلات والمص، إمساك حاد ومباغت، صعوبة تنزع النفس السليم وبكاء خفي ضعيف النبرات.",
    symptomsEn: "Gradual muscle weakness and poor sucking reflex, severe sudden constipation, shallow respiratory cycles, and a weak, muffled dynamic cry.",
    notesAr: "يمنع منعاً باتاً في الأدلة الإرشادية الطبية المعتمدة ص ٤٠ إعطاء العسل للطفل الذي لم يكمل عامه الأول بسبب احتواء العسل على بكتيريا نشطة سامة (Spore-forming Clostridium botulinum) تسبب التسمم المماتي لعدم نضج حمض معدته وقدرة تنقيته.",
    notesEn: "Strictly banned globally and by national clinical pediatric guidelines before 12 months. Honey contains dormant spores that survive baby's low-acidity stomach system, producing lethal botulinum neurotoxins and paralysis."
  }
];


export const VACCINATION_SCHEDULE: VaccineItem[] = [
  {
    id: 'vac-birth',
    nameAr: 'لقاح الدرن/السل (BCG) والتهاب الكبد الوبائي ب (Hep B)',
    nameEn: 'BCG & Hepatitis B at Birth',
    diseasesAr: 'السل الرئوي والالتهاب الكبدي الوبائي الفيروسي (ب)',
    diseasesEn: 'Tuberculosis (TB) and Hepatitis B',
    ageStageAr: 'عند الولادة (حديث الولادة)',
    ageStageEn: 'At Birth (Newborn)',
    ageMonths: 0,
    isCompulsory: true,
    notesAr: 'يُعطى لقاح الدرن بالكتف الأيسر وجرعة الكبدي ب بالفخذ الأيمن قبل إتمام أول ٢٤ ساعة من الولادة.'
  },
  {
    id: 'vac-2m',
    nameAr: 'اللقاح السداسي الأول (Hexa-1) + الروتا (Rota-1) + المكورات الرئوية (PCV-1)',
    nameEn: 'Hexavalent-1 + Rotavirus-1 + PCV-1',
    diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، المستدمية النزلية ب، شلل الأطفال المعطل (IPV)، فيروس الروتا، والمكورات الرئوية',
    diseasesEn: 'DTP, HepB, Hib, IPV, Rotavirus, and Pneumococcal Disease',
    ageStageAr: 'عند إتمام شهرين (٦٠ يوماً)',
    ageStageEn: 'At 2 Months Complete',
    ageMonths: 2,
    isCompulsory: true,
    notesAr: 'حقنتان عضليتان في الفخذين وقطرات فموية للقاح الروتا المقاوم للنزلات المعوية.'
  },
  {
    id: 'vac-4m',
    nameAr: 'اللقاح السداسي الثاني (Hexa-2) + الروتا (Rota-2) + المكورات الرئوية (PCV-2) + شلل الأطفال الفموي (OPV-1)',
    nameEn: 'Hexavalent-2 + Rotavirus-2 + PCV-2 + OPV-1',
    diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، المستدمية، شلل الأطفال الحقني والفموي، النزلات المعوية (الروتا)، والمكورات الرئوية',
    diseasesEn: 'DTP, HepB, Hib, IPV, OPV, Rotavirus, and Pneumococcal Disease',
    ageStageAr: 'عند إتمام 4 أشهر (١٢٠ يوماً)',
    ageStageEn: 'At 4 Months Complete',
    ageMonths: 4,
    isCompulsory: true,
    notesAr: 'الجرعة التعزيزية الثانية للسداسي والروتا والمكورات مع الجرعة الأولى لشلل الأطفال الفموي.'
  },
  {
    id: 'vac-6m',
    nameAr: 'اللقاح الخماسي الأول (Penta-1) + شلل الأطفال الفموي (OPV-2)',
    nameEn: 'Pentavalent-1 + OPV-2',
    diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، المستدمية النزلية ب، وشلل الأطفال',
    diseasesEn: 'DTP, HepB, Hib, and Poliovirus',
    ageStageAr: 'عند إتمام 6 أشهر (١٨٠ يوماً)',
    ageStageEn: 'At 6 Months Complete',
    ageMonths: 6,
    isCompulsory: true,
    notesAr: 'حقنة عضلية للقاح الخماسي بالإضافة لقطرات فموية لشلل الأطفال لرفع الأجسام المضادة المعوية.'
  },
  {
    id: 'vac-9m',
    nameAr: 'فحص خضاب الدم (الهيموجلوبين) + لقاح الإنفلونزا الموسمية (تحديث ٢٠٢٦)',
    nameEn: 'Hemoglobin Screening + Seasonal Influenza (2026 Update)',
    diseasesAr: 'الكشف عن فقر الدم ونقص الحديد + الوقاية من فيروسات الإنفلونزا الموسمية ومضاعفاتها الرئوية',
    diseasesEn: 'Iron deficiency anemia screening and Seasonal Influenza prevention',
    ageStageAr: 'عند إتمام 9 أشهر',
    ageStageEn: 'At 9 Months Complete',
    ageMonths: 9,
    isCompulsory: true,
    notesAr: 'تحديث ٢٠٢٦ الوطني: إدراج لقاح الإنفلونزا الموسمية في عمر ٩ أشهر لحماية الجهاز التنفسي مع فحص الهيموجلوبين.'
  },
  {
    id: 'vac-12m',
    nameAr: 'لقاح الحمى الشوكية السحائية (Meningococcal) + الثلاثي الفيروسي (MMR-1) + فيتامين أ (100k IU)',
    nameEn: 'Meningococcal + MMR-1 + Vitamin A (100k IU) (2026 Update)',
    diseasesAr: 'الحمى الشوكية (التهاب السحايا النيسري Meningococcal)، الحصبة، النكاف، الحصبة الألمانية، والوقاية من نقص فيتامين أ',
    diseasesEn: 'Meningococcal Meningitis, Measles, Mumps, Rubella, and Vitamin A deficiency',
    ageStageAr: 'عند إتمام سنة كاملة (12 شهراً)',
    ageStageEn: 'At 1 Year (12 Months)',
    ageMonths: 12,
    isCompulsory: true,
    notesAr: 'تحديث ٢٠٢٦ الوطني البارز: إدخال لقاح الحمى الشوكية (Meningococcal) عند عمر ١٢ شهراً بالتزامن مع MMR-1 وكبسولة فيتامين أ.'
  },
  {
    id: 'vac-13m',
    nameAr: 'اللقاح الخماسي الثاني (Penta-2) + لقاح الجدري المائي الجرعة الأولى (Varicella-1)',
    nameEn: 'Pentavalent-2 + Varicella 1st Dose (2026 Update)',
    diseasesAr: 'الدفتيريا، الكزاز، السعال الديكي، التهاب الكبد ب، المستدمية، والجدري المائي (العنقز)',
    diseasesEn: 'DTP, HepB, Hib, and Varicella (Chickenpox)',
    ageStageAr: 'عند عمر 13 شهراً',
    ageStageEn: 'At 13 Months',
    ageMonths: 13,
    isCompulsory: true,
    notesAr: 'تحديث ٢٠٢٦ الوطني البارز: إدراج الجرعة الأولى للقاح الجدري المائي (Varicella-1) مع الخماسي الثاني عند عمر ١٣ شهراً.'
  },
  {
    id: 'vac-15m',
    nameAr: 'منشط المكورات الرئوية (PCV Booster) + التهاب الكبد الوبائي أ الجرعة الأولى (Hep A-1)',
    nameEn: 'PCV Booster + Hepatitis A 1st Dose',
    diseasesAr: 'النزلات الصدرية الرئوية البكتيرية والتهاب الكبد الوبائي الفيروسي (أ)',
    diseasesEn: 'Pneumococcal infections and Hepatitis A virus',
    ageStageAr: 'عند عمر 15 شهراً',
    ageStageEn: 'At 15 Months',
    ageMonths: 15,
    isCompulsory: true,
    notesAr: 'تم تثبيت جرعة منشط المكورات والجرعة الأولى لالتهاب الكبد أ في عمر ١٥ شهراً وفق الجدول المحدث ٢٠٢٦.'
  },
  {
    id: 'vac-18m',
    nameAr: 'منشط الثلاثي الفيروسي (MMR Booster) + منشط شلل الأطفال (OPV Booster) + فيتامين أ (200k IU)',
    nameEn: 'MMR Booster + OPV Booster + Vitamin A (200k IU)',
    diseasesAr: 'الحصبة، النكاف، الحصبة الألمانية، شلل الأطفال المعوي، ودعم المناعة والبصر',
    diseasesEn: 'Measles, Mumps, Rubella, Poliovirus, and Vitamin A deficiency',
    ageStageAr: 'عند عمر 18 شهراً (سنة ونصف)',
    ageStageEn: 'At 18 Months',
    ageMonths: 18,
    isCompulsory: true,
    notesAr: 'حزمة وقائية لتثبيت مناعة الطفل ضد الحصبة والنكاف وشلل الأطفال مع كبسولة فيتامين أ المركزة (٢٠٠ ألف وحدة).'
  },
  {
    id: 'vac-24m',
    nameAr: 'التهاب الكبد الوبائي أ الجرعة الثانية (Hep A-2) + لقاح الإنفلونزا الموسمية (تحديث ٢٠٢٦)',
    nameEn: 'Hepatitis A 2nd Dose + Seasonal Influenza (2026 Update)',
    diseasesAr: 'التهاب الكبد الوبائي أ والإنفلونزا الموسمية',
    diseasesEn: 'Hepatitis A and Seasonal Influenza',
    ageStageAr: 'عند عمر 24 شهراً (سنتان)',
    ageStageEn: 'At 24 Months Complete (2 Years)',
    ageMonths: 24,
    isCompulsory: true,
    notesAr: 'إكمال سلسلة لقاح الكبد أ مدى الحياة، مع إعطاء الجرعة السنوية للإنفلونزا الموسمية وفق تحديث ٢٠٢٦.'
  },
  {
    id: 'vac-3y',
    nameAr: 'لقاح الإنفلونزا الموسمية (جرعة سنوية) (تحديث ٢٠٢٦)',
    nameEn: 'Seasonal Influenza (Annual Dose - 2026 Update)',
    diseasesAr: 'فيروسات الإنفلونزا الموسمية ومضاعفات الجهاز التنفسي والتهابات الشعب الهوائية',
    diseasesEn: 'Seasonal Influenza viruses and respiratory complications',
    ageStageAr: 'عند عمر 3 سنوات',
    ageStageEn: 'At 3 Years',
    ageMonths: 36,
    isCompulsory: true,
    notesAr: 'تحديث ٢٠٢٦: جرعة الإنفلونزا الموسمية السنوية للأطفال بعمر ٣ سنوات للوقاية في مرحلة الحضانة ومجتمعات اللعب.'
  },
  {
    id: 'vac-4y',
    nameAr: 'لقاح الجدري المائي الجرعة الثانية (Varicella-2) + لقاح الإنفلونزا الموسمية (تحديث ٢٠٢٦)',
    nameEn: 'Varicella 2nd Dose + Seasonal Influenza (2026 Update)',
    diseasesAr: 'الجدري المائي (العنقز) وفيروسات الإنفلونزا الموسمية',
    diseasesEn: 'Varicella (Chickenpox) and Seasonal Influenza',
    ageStageAr: 'عند عمر 4 سنوات',
    ageStageEn: 'At 4 Years',
    ageMonths: 48,
    isCompulsory: true,
    notesAr: 'تحديث ٢٠٢٦ البارز: استكمال الجرعة الثانية للجدري المائي (Varicella-2) والإنفلونزا الموسمية قبيل الدخول المدرسي لضمان مناعة كاملة.'
  }
];

export const DEVELOPMENTAL_MILESTONES = [
  {
    ageRangeAr: "من الولادة حتى عمر ٣ أشهر",
    motorAr: "يرفع رأسه عندما يستلقي على بطنه، يفتح ويلوح بأصابعه وكفيه، يتبع الأشخاص بعينيه بشكل لولبي خفيف.",
    languageAr: "يبدأ بالأصوات الحنجرية الوديعة (الهديل)، يبكي بنبرات مختلفة للتعبير عن الجوع أو النعاس أو المغص المعوي.",
    socialAr: "يبتسم بتفاعل تلقائي دافئ (الابتسامة الاجتماعية التلقائية) للأم والأب في الشهر الثاني والثالث."
  },
  {
    ageRangeAr: "من عمر ٣ أشهر إلى ٦ أشهر",
    motorAr: "يتدحرج من الظهر للبطن والعكس، يسند وزنه على ساقيه إذا تم وقوفه مدعوماً، يمد يده ليمسك الألعاب الكبيرة.",
    languageAr: "يضحك بصوت قهقهة عالٍ ورنان، يصدر أصواتاً مقطعية (با، ما، دا) ويبدي تجاوباً مع الصوت والنداء باسمه.",
    socialAr: "يرغب في اللعب مع الآخرين ويسر بالتسلية، ويبكي إذا توقفت ملاعبته ومصادقته بالنظر."
  },
  {
    ageRangeAr: "من عمر ٦ أشهر إلى ١٢ شهراً",
    motorAr: "يجلس بمفرده بثبات ودون مخدات داعمة، يبدأ بالزحف أو الحبو، ويقف ممسكاً بقطع الأثاث بخطوات ثقيلة.",
    languageAr: "يفهم كلمة (لا)، يستخدم إشارات اليد للوداع (باي باي)، ويردد مقاطع من الكلمات المأثورة كـ (ماما، بابا) عن علم ووعي.",
    socialAr: "يظهر الخوف والوجل من الغرباء وقلق الانفصال عن الأم، ويبدي تفضيلاً للعبته الخاصة بشكل لصيق."
  }
];
