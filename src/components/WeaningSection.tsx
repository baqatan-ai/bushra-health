/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Apple, 
  Sparkles, 
  Utensils, 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Calendar, 
  CheckCircle2, 
  Smile, 
  Meh, 
  Frown
} from 'lucide-react';
import { WEANING_STAGES, WEANING_RECIPES, ALLERGY_ALARM_FOODS } from '../data/staticData';
import { WeaningJournalEntry } from '../types';
import { useLanguage } from '../context/LanguageContext';

export default function WeaningSection() {
  const { language } = useLanguage();
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [journal, setJournal] = useState<WeaningJournalEntry[]>([]);
  const [activeRecipeIdx, setActiveRecipeIdx] = useState<number>(0);
  
  // Allergy filter state for journal list
  const [journalFilter, setJournalFilter] = useState<'all' | 'allergy' | 'loved'>('all');

  // New Journal Entry states
  const [foodName, setFoodName] = useState('');
  const [testDate, setTestDate] = useState('');
  const [reaction, setReaction] = useState<'love' | 'neutral' | 'dislike' | 'allergy'>('love');
  const [symptoms, setSymptoms] = useState('');

  // Default date
  useEffect(() => {
    setTestDate(new Date().toISOString().split('T')[0]);
  }, []);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('weaning_food_journal');
    if (saved) {
      try {
        setJournal(JSON.parse(saved));
      } catch (e) {
        setJournal([]);
      }
    } else {
      const preseeded: WeaningJournalEntry[] = [
        { 
          id: 'j-1', 
          foodNameAr: 'مهروس الجزر والأرز المصفى', 
          foodNameEn: 'Pureed carrot and white rice starch', 
          date: '2026-05-28', 
          babyReaction: 'love' 
        },
        { 
          id: 'j-2', 
          foodNameAr: 'صفار البيض المسلوق خفيفاً', 
          foodNameEn: 'Softly boiled organic egg yolk', 
          date: '2026-05-30', 
          babyReaction: 'allergy', 
          symptomsAr: 'طفح جلدي بسيط مائل للإحمرار حول الفم وجفن العين.',
          symptomsEn: 'Mild light red skin rash spots surrounding the mouth corners.'
        }
      ];
      setJournal(preseeded);
      saveJournal(preseeded);
    }
  }, []);

  const saveJournal = (newJournal: WeaningJournalEntry[]) => {
    setJournal(newJournal);
    localStorage.setItem('weaning_food_journal', JSON.stringify(newJournal));
  };

  const handleAddJournalEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName.trim() || !testDate) return;

    // Create entry supporting both language fields based on current input
    const newEntry: WeaningJournalEntry = {
      id: `journal-${Date.now()}`,
      foodNameAr: language !== 'en' ? foodName.trim() : '',
      foodNameEn: language === 'en' ? foodName.trim() : '',
      date: testDate,
      babyReaction: reaction,
      symptomsAr: reaction === 'allergy' && language !== 'en' ? symptoms.trim() || undefined : undefined,
      symptomsEn: reaction === 'allergy' && language === 'en' ? symptoms.trim() || undefined : undefined
    };

    const updated = [newEntry, ...journal];
    saveJournal(updated);

    // Reset fields
    setFoodName('');
    setSymptoms('');
    setReaction('love');
  };

  const handleDeleteEntry = (id: string) => {
    const updated = journal.filter(item => item.id !== id);
    saveJournal(updated);
  };

  const currentStageRaw = WEANING_STAGES[activeStageIdx] || WEANING_STAGES[0];
  const currentRecipeRaw = WEANING_RECIPES[activeRecipeIdx] || WEANING_RECIPES[0];

  // ----------------------------------------------------
  // AGE STAGES LOCAL DICTIONARY
  // ----------------------------------------------------
  const getStageText = (index: number, stage: any) => {
    if (language !== 'en') {
      return {
        range: stage.rangeAr,
        intro: stage.introAr,
        allowed: stage.allowedAr,
        forbidden: stage.forbiddenAr
      };
    }
    return {
      range: stage.rangeEn || stage.rangeAr,
      intro: index === 0 ? "Perfect starting point. Exclusively breastfeed upon demand day and night (at least 6-8 times each)." :
             index === 1 ? "In rare exceptional cases with pediatric guidance, start soft, thin vegetable purees (no salt or sugar)." :
             index === 2 ? "Official weaning phase starting block. Provide 2 meals daily with 2-3 spoonfuls of thick mashes alongside breast milk." :
             index === 3 ? "Expand nutrients to 3 meals plus 1 snack daily. Each main portion should equal 2/3 of a 250ml baby bowl." :
             index === 4 ? "Ages 9-12 months. Introduce minced family foods, offering 3 main meals and 2 soft healthy snacks." :
             "Age 1 year & up. Complete integration into family menu with safe pieces. Continue loving breast milk until age 2.",
      allowed: index === 0 ? ["Exclusive on-demand breast milk only (no added water or juices)", "Minimum 6 night feeds and 8 day feeds periodically"] :
               index === 1 ? ["Iron-fortified infant rice cereal thinned with breast milk", "Fully pureed steamed red apples or smooth bananas"] :
               index === 2 ? ["Offer 2 meals daily, 2-3 table spoons per meal", "Mashed pureed cooked barley, oats, and fine semolina", "Hard-boiled egg yolk only (absolutely no egg whites before age 1)", "Pureed steamed carrots, golden squash, and bananas"] :
               index === 3 ? ["Main portions: 2/3 of a baby bowl (250ml) per meal", "Finely minced boneless, skinless chicken breast or veal", "Thoroughly cooked yellow lentils, beans or mashed peas", "A drop of healthy olive or sunflower oil in mashes"] :
               index === 4 ? ["Main portions: 3/4 of a baby bowl (250ml) per meal", "Finely minced liver, boneless fish, or whole cooked egg yolks", "Mild pasteurized low-salt cheese and natural unsweetened yogurt"] :
               ["Main portions: 1 full baby bowl (250ml) or 4 Arabic coffee cups", "Integrate into healthy family table dining safely with tiny soft pieces", "Introduce pasteurized raw cow’s milk, whole hard boiled eggs, and honey"],
      forbidden: index === 0 ? ["No sugar, salt, water, herbal teas or syrups", "No animal milks, condensed milk or industrial juices"] :
                 index === 1 ? ["No added salt, sugar, honey or spices", "No cow's milk as a beverage", "No solid fruits or choking hazards"] :
                 index === 2 ? ["No raw or runny egg whites (potential high allergens)", "No salt, sugar, honey, spices, or heavy ghee", "No bottles (which convey bacteria and trigger breast rejection)"] :
                 index === 3 ? ["Strictly no honey, industrial salt, or white sugar", "No brown tea or coffee which destroys iron absorption", "No whole fruits without removing seeds, pits and skins"] :
                 index === 4 ? ["No honey, industrial salt, or processed white sugar", "No soft drinks, commercial potato chips, or colored candies", "No whole nuts, popcorn, round snacks, or hard foods"] :
                 ["Avoid highly salted foods or spicy condiments which damage the baby's stomach", "Avoid sugary sodas, artificial treats, and fatty junk food"]
    };
  };

  const currentStage = getStageText(activeStageIdx, currentStageRaw);

  // ----------------------------------------------------
  // RECIPES DYNAMIC LOCAL DICTIONARY
  // ----------------------------------------------------
  const getRecipeText = (index: number, rec: any) => {
    if (language !== 'en') {
      return {
        title: rec.titleAr,
        ageRange: rec.ageRangeAr,
        prepTime: rec.prepTimeAr,
        ingredients: rec.ingredientsAr,
        steps: rec.stepsAr
      };
    }
    return {
      title: rec.titleEn || rec.titleAr,
      ageRange: rec.ageRangeEn || rec.ageRangeAr,
      prepTime: rec.prepTimeEn || rec.prepTimeAr,
      ingredients: rec.ingredientsEn || rec.ingredientsAr,
      steps: rec.stepsEn || rec.stepsAr
    };
  };

  const currentRecipe = getRecipeText(activeRecipeIdx, currentRecipeRaw);

  // ----------------------------------------------------
  // MAJOR ALLERGENS LOCAL DICTIONARY
  // ----------------------------------------------------
  const getAllergyText = (index: number, item: any) => {
    if (language !== 'en') {
      return {
        title: item.titleAr,
        symptoms: item.symptomsAr,
        notes: item.notesAr
      };
    }
    return {
      title: item.titleEn || item.titleAr,
      symptoms: item.symptomsEn || item.symptomsAr,
      notes: item.notesEn || item.notesAr
    };
  };

  // Filtering for journals
  const filteredJournal = journal.filter(item => {
    if (journalFilter === 'allergy') return item.babyReaction === 'allergy';
    if (journalFilter === 'loved') return item.babyReaction === 'love';
    return true;
  });

  const isRtl = language !== 'en';

  return (
    <div className="space-y-10 py-6" id="weaning-section-container" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Title block */}
      <section className={`${isRtl ? 'text-end' : 'text-start'} space-y-2`}>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 rounded-xl">
            <Apple className="w-6 h-6" />
          </span>
          {language === 'en' ? 'Supplemental Nutrition & Weaning Guide' : 'التغذية المكملة ومذكرة الفطام الآمن'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          {language === 'en'
            ? 'Transitioning to solid foods is a biological milestone. Keep track of stage-by-stage age requirements, cook healthy salt-free meals, and record sweet milestones on our food reaction log.'
            : 'إدخال الطعام الصلب لطفلكِ محطة مفصلية في نموه وبناء جهازه المناعي وتفضيل التذوق لديه. تتبعي الأغذية المسموحة والمحذورة حسب عمر الرضيع بالأشهر، وحركي وصفاتنا الصحية، وسجلي ردود فعل طفلك بمفكرة التذوق.'}
        </p>
      </section>

      {/* WEANING STAGES TIMELINE */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-start">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-amber-500" />
            {language === 'en' ? 'Evidence-Based Stage & Age Guidelines' : 'جدول أطوار الأطعمة المفتوحة حسب الأشهر ببيانات علمية'}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            {language === 'en' ? 'Select current baby age group below to load certified allowed, restricted and textures guide.' : 'اضغطي لتحديد الفئة العمرية الحالية لرضيعك وقراءة المسموح والمحظور والملمس المفضل'}
          </p>
        </div>

        {/* Age group tab selectors */}
        <div className="flex gap-2 overflow-x-auto pb-1 select-none">
          {WEANING_STAGES.map((stage, idx) => {
            const translatedStg = getStageText(idx, stage);
            return (
              <button
                key={idx}
                onClick={() => setActiveStageIdx(idx)}
                className={`px-4.5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex-none border ${
                  activeStageIdx === idx 
                    ? 'bg-amber-500 dark:bg-amber-950/40 text-white border-amber-500 shadow-md scale-102' 
                    : 'bg-slate-50 dark:bg-[#0f1717] border-slate-200 dark:border-slate-800 hover:bg-slate-200/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                {translatedStg.range}
              </button>
            );
          })}
        </div>

        {/* Selected age info board */}
        {currentStage && (
          <div className={`grid grid-cols-1 md:grid-cols-12 gap-6 bg-linear-to-bl from-amber-50/15 via-white to-slate-50/50 border border-amber-100 dark:border-amber-900/60 rounded-3xl p-5 sm:p-7 ${isRtl ? 'text-end' : 'text-start'}`}>
            
            {/* Overview / Preparation method */}
            <div className={`md:col-span-4 bg-white dark:bg-[#162222] border border-amber-100/65 dark:border-amber-900/60 rounded-2xl p-5 flex flex-col justify-between space-y-3`}>
              <div>
                <span className="text-[9px] bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-full font-bold block mb-2 w-max">
                  {language === 'en' ? 'SUGGESTED INTENSITY' : 'القوام والملمس المقترح'}
                </span>
                <span className="font-display font-black text-sm text-slate-800 dark:text-slate-100 leading-tight block">
                  {language === 'en' ? `Nutrition guide for ${currentStage.range}:` : `توجيه التغذية لـ ${currentStage.range}:`}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal mt-2">
                  {currentStage.intro}
                </p>
              </div>

              <div className="text-[10px] text-slate-400 dark:text-slate-400 border-t border-slate-50 pt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>{language === 'en' ? 'Protective immune-building sequences' : 'إمداد صحي وبناء متوازن للمناعة'}</span>
              </div>
            </div>

            {/* Allowed & Forbidden Lists */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Allowed Foods list */}
              <div className={`bg-emerald-50/40 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 rounded-2xl p-4 space-y-3 ${isRtl ? 'text-end' : 'text-start'}`}>
                <h4 className={`font-display font-bold text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                  {isRtl && <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-950/40 block"></span>}
                  {language === 'en' ? 'Allowed & Nutrient-Rich Foods' : 'الأطعمة المسموحة والمحفزة'}
                  {!isRtl && <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-950/40 block"></span>}
                </h4>
                <ul className="space-y-1.5 font-medium text-slate-700 dark:text-slate-200">
                  {currentStage.allowed.map((food: string, fIdx: number) => (
                    <li key={fIdx} className="text-xs flex items-start gap-1.5 leading-normal">
                      <span className="text-emerald-500 mt-1 flex-none">•</span>
                      <span>{food}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Forbidden foods list */}
              <div className={`bg-red-50/40 dark:bg-rose-950/40 border border-red-100 dark:border-rose-900/60 rounded-2xl p-4 space-y-3 ${isRtl ? 'text-end' : 'text-start'}`}>
                <h4 className={`font-display font-bold text-xs sm:text-sm text-red-800 dark:text-rose-200 flex items-center gap-1.5 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                  {isRtl && <span className="w-2 h-2 rounded-full bg-red-500 dark:bg-rose-950/40 block"></span>}
                  {language === 'en' ? 'Forbidden Choking/Toxicity Risks' : 'الأغذية المحظورة والممنوعـة'}
                  {!isRtl && <span className="w-2 h-2 rounded-full bg-red-500 dark:bg-rose-950/40 block"></span>}
                </h4>
                <ul className="space-y-1.5 font-medium text-slate-700 dark:text-slate-200">
                  {currentStage.forbidden.map((food: string, fIdx: number) => (
                    <li key={fIdx} className="text-xs flex items-start gap-1.5 leading-normal">
                      <span className="text-red-500 mt-1 flex-none">•</span>
                      <span>{food}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        )}
      </section>

      {/* BABY FOOD JOURNAL & REACTIONS REGISTER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* New item journal - Left */}
        <div className="lg:col-span-4 bg-white dark:bg-[#162222] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center gap-1.5">
            <Utensils className="w-5 h-5 text-amber-500 animate-pulse" />
            <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
              {language === 'en' ? 'Interactive Baby Taste Diary' : 'مفكرة تسجيل وفحص أكلات طفلي'}
            </h3>
          </div>

          <p className={`text-[11px] text-slate-400 dark:text-slate-400 leading-normal ${isRtl ? 'text-end' : 'text-start'}`}>
            {language === 'en'
              ? 'Log single ingredient meals one by one. Check off allergies or preferences to systematically record your infant biological triggers.'
              : 'سجلي الأطعمة الفردية الجديدة التي يتذوقها الرضيع لأول مرة مع تفصيل ردود الفعل لتأمين بنية صحية خالية من تشوهات الحساسية.'}
          </p>

          <form onSubmit={handleAddJournalEntry} className="space-y-4">
            
            {/* Food Name */}
            <div className={`space-y-1 ${isRtl ? 'text-end' : 'text-start'}`}>
              <label className="text-[11px] text-slate-600 dark:text-slate-300 font-bold block">{language === 'en' ? 'Food Ingredient Name:' : 'اسم الغذاء الذي تم تذوقه:'}</label>
              <input 
                type="text" 
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                placeholder={language === 'en' ? 'e.g. Mashed pear, organic egg yolk...' : 'مثلاً: هريس الشوفان والزبادي، بيض...'}
                className="w-full text-xs bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 px-3 py-2.5 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-400 placeholder:text-slate-400 text-inherit"
                required
              />
            </div>

            {/* Test Date */}
            <div className={`space-y-1 ${isRtl ? 'text-end' : 'text-start'}`}>
              <label className="text-[11px] text-slate-600 dark:text-slate-300 font-bold block">{language === 'en' ? 'Test Date:' : 'تاريخ التجربة الأولى:'}</label>
              <input 
                type="date" 
                value={testDate}
                onChange={(e) => setTestDate(e.target.value)}
                className="w-full text-xs bg-slate-50 dark:bg-[#0f1717] border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-400 text-inherit"
                required
              />
            </div>

            {/* Reaction Selector (smiles) */}
            <div className={`space-y-1.5 ${isRtl ? 'text-end' : 'text-start'}`}>
              <label className="text-[11px] text-slate-600 dark:text-slate-300 font-bold block">{language === 'en' ? 'Infant Reaction Score:' : 'ردة فعل الرضيع تجاه النكهة:'}</label>
              <div className="grid grid-cols-4 gap-1 bg-slate-50 dark:bg-[#0f1717] p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center select-none">
                
                <button
                  type="button"
                  onClick={() => setReaction('love')}
                  className={`py-1.5 px-0.5 rounded-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    reaction === 'love' ? 'bg-white dark:bg-[#162222] text-emerald-600 dark:text-emerald-300 shadow-2xs scale-102 font-bold' : 'text-slate-400 dark:text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <Smile className="w-4 h-4 text-emerald-500" />
                  <span className="text-[9px]">{language === 'en' ? 'Loved' : 'أحبّه 🥰'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReaction('neutral')}
                  className={`py-1.5 px-0.5 rounded-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    reaction === 'neutral' ? 'bg-white dark:bg-[#162222] text-teal-600 dark:text-teal-300 shadow-2xs scale-102 font-bold' : 'text-slate-400 dark:text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <Smile className="w-4 h-4 text-teal-600 dark:text-teal-300" />
                  <span className="text-[9px]">{language === 'en' ? 'Neutral' : 'مقبول 🙂'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReaction('dislike')}
                  className={`py-1.5 px-0.5 rounded-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    reaction === 'dislike' ? 'bg-white dark:bg-[#162222] text-slate-700 dark:text-slate-200 shadow-2xs scale-102 font-bold' : 'text-slate-400 dark:text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <Frown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  <span className="text-[9px]">{language === 'en' ? 'Dislike' : 'لم يحبه ☹️'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReaction('allergy')}
                  className={`py-1.5 px-0.5 rounded-lg transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    reaction === 'allergy' ? 'bg-white dark:bg-[#162222] text-red-700 dark:text-rose-200 shadow-2xs scale-102 font-bold' : 'text-slate-400 dark:text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <span className="text-[9px]">{language === 'en' ? 'Allergy!' : 'حساسية! ⚠️'}</span>
                </button>

              </div>
            </div>

            {/* Allergy symptoms details */}
            {reaction === 'allergy' && (
              <div className={`space-y-1 ${isRtl ? 'text-end' : 'text-start'}`}>
                <label className="text-[11px] text-red-700 dark:text-rose-200 font-bold block">{language === 'en' ? 'Observed physical reaction symptoms:' : 'ما هي أعراض الحساسية التي ظهرت؟'}</label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder={language === 'en' ? 'e.g., small skin redness around cheeks, light runny stomach...' : 'طفح جلدي عند الفم، إحمرار بالخدين، إسهال مباغت...'}
                  rows={2}
                  className="w-full text-xs bg-red-50/50 dark:bg-rose-950/40 border border-red-200 dark:border-rose-900/60 p-2 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-400 outline-none placeholder:text-red-300 text-inherit resize-none"
                  required
                ></textarea>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 dark:bg-amber-950/40 hover:bg-amber-600 text-white font-extrabold text-xs sm:text-sm cursor-pointer transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-white" />
              {language === 'en' ? 'Record Entry to Log' : 'أضيفي لمفكرة التذوق اليومية'}
            </button>
          </form>
        </div>

        {/* Display List of Weaning entries - Right */}
        <div className="lg:col-span-8 bg-white dark:bg-[#162222] rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          
          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 ${isRtl ? 'text-end' : 'text-start'}`}>
            <div>
              <h4 className="font-display font-extrabold text-base text-slate-800 dark:text-slate-100">{language === 'en' ? 'Taste Verification & Trials Registry' : 'سجل تلمس وتجريب الأكلات السابقة'}</h4>
              <p className="text-xs text-slate-400 dark:text-slate-400">{language === 'en' ? 'Trace infant triggers, preferences, and dietary tolerance logs securely.' : 'ملخص ومذكرات الأبسط لتجنيب عائلتك صعوبة التحسس والأعراض'}</p>
            </div>

            {/* Small filter controls */}
            <div className="flex bg-slate-50 dark:bg-[#0f1717] p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-[10px] sm:text-xs select-none">
              <button
                onClick={() => setJournalFilter('all')}
                className={`px-3 py-1 font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  journalFilter === 'all' ? 'bg-white dark:bg-[#162222] text-amber-600 dark:text-amber-300' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                {language === 'en' ? 'All' : 'الكل'} ({journal.length})
              </button>
              <button
                onClick={() => setJournalFilter('allergy')}
                className={`px-3 py-1 font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  journalFilter === 'allergy' ? 'bg-white dark:bg-[#162222] text-red-700 dark:text-rose-200' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                {language === 'en' ? 'Allergies ⚠️' : 'أحدثت حساسية ⚠️'} ({journal.filter(j => j.babyReaction === 'allergy').length})
              </button>
              <button
                onClick={() => setJournalFilter('loved')}
                className={`px-3 py-1 font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  journalFilter === 'loved' ? 'bg-white dark:bg-[#162222] text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                }`}
              >
                {language === 'en' ? 'Loved 🥰' : 'أحبها الرضيع 🥰'}
              </button>
            </div>
          </div>

          {/* List display */}
          <div className="space-y-3 overflow-y-auto max-h-[340px] pe-1 flex-1">
            {filteredJournal.length > 0 ? (
              filteredJournal.map((item) => (
                <div 
                  key={item.id}
                  className={`border rounded-xl p-3.5 flex justify-between items-center transition-all hover:bg-slate-50/50 ${isRtl ? 'text-end flex-row' : 'text-start flex-row-reverse'} ${
                    item.babyReaction === 'allergy' 
                      ? 'bg-red-50/35 dark:bg-rose-950/40 border-red-200 dark:border-rose-900/60' 
                      : 'bg-slate-50/50 dark:bg-[#0f1717] border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className={`space-y-1 flex-1 ${isRtl ? 'text-end' : 'text-start'}`}>
                    <div className={`flex items-center gap-2 ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
                      <strong className="text-xs sm:text-sm text-slate-800 dark:text-slate-100">{language === 'en' ? (item.foodNameEn || item.foodNameAr) : (item.foodNameAr || item.foodNameEn)}</strong>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1 whitespace-nowrap ${
                        item.babyReaction === 'love' 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' 
                          : item.babyReaction === 'neutral'
                            ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300'
                            : item.babyReaction === 'dislike'
                              ? 'bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300'
                              : 'bg-red-50 dark:bg-rose-950/40 text-red-700 dark:text-rose-200 border border-red-200 dark:border-rose-900/60'
                      }`}>
                        {item.babyReaction === 'love' && (language === 'en' ? ' Loved 🥰' : '🥰 أحبّه وبشدة')}
                        {item.babyReaction === 'neutral' && (language === 'en' ? ' Neutral 🙂' : '🙂 تذوقه بمقبول')}
                        {item.babyReaction === 'dislike' && (language === 'en' ? ' Disliked ☹️' : '☹️ لم يستسغه')}
                        {item.babyReaction === 'allergy' && (language === 'en' ? ' Allergy! ⚠️' : '⚠️ حساسية وهياج!')}
                      </span>
                    </div>

                    <div className={`flex gap-4 text-[10px] text-slate-400 dark:text-slate-400 ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
                      <span className="flex items-center gap-0.5">
                        <Calendar className="w-3 text-slate-400 dark:text-slate-400" />
                        {language === 'en' ? 'Tested Date: ' : 'تاريخ التجربة: '}{item.date}
                      </span>
                    </div>

                    {item.babyReaction === 'allergy' && (item.symptomsEn || item.symptomsAr) && (
                      <div className="p-2 bg-red-100/50 dark:bg-rose-950/60 border border-red-200 dark:border-rose-900/60 text-[11px] text-red-800 dark:text-rose-200 rounded-lg max-w-lg leading-relaxed mt-2 font-bold text-start">
                        <strong>{language === 'en' ? 'Observed reactions: ' : 'الأعراض المرصودة: '}</strong> 
                        {language === 'en' ? (item.symptomsEn || item.symptomsAr) : (item.symptomsAr || item.symptomsEn)}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleDeleteEntry(item.id)}
                    className="p-1.5 text-slate-400 dark:text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-slate-50 dark:bg-[#0f1717] rounded-2xl text-slate-400 dark:text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-800">
                {language === 'en' 
                  ? 'No entries correspond to this filter currently.' 
                  : 'لا توجد تجارب طعام مسجلة بهذا الفلتر المعين. تصفح الفلاتر الأخرى بالأعلى.'}
              </div>
            )}
          </div>

        </div>

      </section>

      {/* WEANING RECIPES INDEX */}
      <section className="bg-white dark:bg-[#162222] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-start">
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
            <Utensils className="w-5 h-5 text-amber-500" />
            {language === 'en' ? 'Healthy Infant Kitchen: Safe At-Home Recipes' : 'مطبخ صحة الرضيع: وصفات سهلة وطبيعية للتحضير بالمنزل'}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            {language === 'en' ? 'Maternally certified recipes completely free from added sodium and sugar, preserving natural vitamin density.' : 'وصفات مغذية، خالية كلياً من الملح والسكور المضافة، ومبسطة بالخطوات التحضيرية لأم دافئة'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          
          {/* Recipes choices - Left */}
          <div className={`lg:col-span-4 space-y-2 select-none ${isRtl ? 'border-l ps-4 text-end' : 'border-r pe-4 text-start'} border-slate-100 dark:border-slate-800`}>
            {WEANING_RECIPES.map((rec, idx) => {
              const isActive = activeRecipeIdx === idx;
              const translatedRec = getRecipeText(idx, rec);
              return (
                <button
                  key={rec.id}
                  onClick={() => setActiveRecipeIdx(idx)}
                  className={`w-full p-3.5 rounded-2xl border transition-all cursor-pointer block ${isRtl ? 'text-end' : 'text-start'} ${
                    isActive 
                      ? 'bg-amber-500 dark:bg-amber-950/40 text-white border-amber-500 scale-102 shadow-xs font-bold' 
                      : 'bg-slate-50 dark:bg-[#0f1717] border-slate-200/45 text-slate-700 dark:text-slate-200 hover:bg-slate-100/70'
                  }`}
                >
                  <span className="text-[10px] block opacity-80 mb-0.5">{language === 'en' ? 'Target: ' : 'الفئة: '}{translatedRec.ageRange}</span>
                  <span className="text-xs sm:text-sm block">{translatedRec.title}</span>
                </button>
              );
            })}
          </div>

          {/* Recipe details - Right */}
          {currentRecipe && (
            <div className={`lg:col-span-8 bg-slate-50/50 dark:bg-[#0f1717] rounded-3xl p-5 sm:p-7 border border-slate-200/35 flex flex-col justify-between ${isRtl ? 'text-end' : 'text-start'}`}>
              
              <div className="space-y-4">
                <div className={`flex justify-between items-center ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
                  <span className="text-[10px] bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold px-2.5 py-0.5 rounded-full border border-amber-100 dark:border-amber-900/60 whitespace-nowrap">
                     {language === 'en' ? 'Safe from: ' : 'العمر الموصى به: '}{currentRecipe.ageRange}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-400 whitespace-nowrap">{language === 'en' ? 'Prep time: ' : 'وقت التجهيز: '}{currentRecipe.prepTime}</span>
                </div>

                <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-100">{currentRecipe.title}</h4>
                
                {/* Ingredients */}
                <div className="space-y-1.5 pt-2">
                  <strong className="text-xs text-amber-800 dark:text-amber-300 font-bold block">{language === 'en' ? 'Pure Organic Ingredients:' : 'المكونات والمقادير السلوية:'}</strong>
                  <div className={`flex flex-wrap gap-2 ${isRtl ? 'justify-start' : 'justify-end'}`}>
                    {currentRecipe.ingredients.map((ing: string, iIdx: number) => (
                      <span key={iIdx} className="text-xs bg-white dark:bg-[#162222] text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-slate-200/50 shadow-2xs font-bold whitespace-nowrap">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-2 pt-2 text-start">
                  <strong className="text-xs text-amber-800 dark:text-amber-300 font-bold block">{language === 'en' ? 'Maternal Home Kitchen Quick Steps:' : 'خطوات التحضير والطهي الصحّـي:'}</strong>
                  <div className="space-y-1.5 font-semibold text-slate-800 dark:text-slate-100">
                    {currentRecipe.steps.map((step: string, sIdx: number) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold flex items-center justify-center flex-none mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* ALLERGY WARNING PANEL & 3-DAY TESTING RULE */}
      <section className="bg-red-50 dark:bg-rose-950/40 border border-red-200 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 ${isRtl ? 'text-end' : 'text-start'}`}>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-red-950 dark:text-rose-200 flex items-center gap-1.5">
              <AlertTriangle className="w-5 h-5 text-red-700 dark:text-rose-200" />
              {language === 'en' ? 'Allergy Watch Panel & Essential 3-Day Rule' : 'مُحذر الحساسية وقانون الفحص التجريبي الذاتي لـ ٣ أيام'}
            </h3>
            <p className="text-xs text-red-800/80 font-bold">{language === 'en' ? 'Protect your infant by safely screening food trigger responses early.' : 'خطوات تحصين طفلك ومعرفة مثيرات التحسس المخفية قبل فوات الأوان'}</p>
          </div>
          
          <div className="bg-red-500/10 dark:bg-rose-950/40 border border-red-200 dark:border-rose-900/60 text-red-800 dark:text-rose-200 px-4 py-2.5 rounded-2xl text-xs font-bold leading-relaxed text-start">
            {language === 'en'
              ? 'Maternal 3-Day Rule: When introducing a new solid ingredient, serve a tiny volume in the morning for 3 consecutive days without adding other foods. Carefully check for lips redness, itchy skin blemishes, or digestion anomalies.'
              : 'قانون الـ ٣ أيام التجريبي: عند تجريب أي طعام صلب جديد، قدمي كمية ضئيلة في الصباح بمفرده لمدة ٣ أيام متتالية دون الخلط بنوع آخر. راقبي بوعي تام خلو جلده وفمه وخروجه من أي علامات طفح أو تهييج.'}
          </div>
        </div>

        {/* Major culprits list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3">
          {ALLERGY_ALARM_FOODS.map((food, index) => {
            const translatedAl = getAllergyText(index, food);
            return (
              <div key={index} className={`bg-white dark:bg-[#162222] rounded-2xl p-4.5 border border-red-100 dark:border-rose-900/60 shadow-2xs space-y-2.5 flex flex-col justify-between ${isRtl ? 'text-end' : 'text-start'}`}>
                <div className="space-y-2">
                  <span className="text-[10px] bg-red-100 dark:bg-rose-950/60 text-red-700 dark:text-rose-200 font-bold px-2 py-0.5 rounded-md inline-block">
                    {language === 'en' ? 'High Risk Culprit' : 'مثير بالـغ الشـيوع'}
                  </span>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100">{translatedAl.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                    <strong className="text-red-700 dark:text-rose-200 font-bold">{language === 'en' ? 'Observed reaction signs: ' : 'كيف تظهر الحساسية؟ '}</strong> {translatedAl.symptoms}
                  </p>
                </div>

                <div className="border-t border-slate-50 pt-2.5 mt-3 text-[10px] text-slate-400 dark:text-slate-400 font-normal leading-normal">
                  {translatedAl.notes}
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
