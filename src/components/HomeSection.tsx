/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Activity,
  Apple,
  ArrowLeft,
  ArrowRight,
  Baby,
  Calendar,
  Clock,
  Droplets,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PWAInstallButton from './PWAInstallButton';

interface HomeSectionProps {
  setActiveSection: (section: string) => void;
  searchQuery: string;
}

export default function HomeSection({ setActiveSection, searchQuery }: HomeSectionProps) {
  const { language, t } = useLanguage();
  const isRtl = language === 'ar';

  const mainSiteSections = [
    {
      id: 'premarital',
      titleAr: 'فحص ما قبل الزواج',
      titleEn: 'Premarital Screening',
      subtitleAr: 'فحوصات التوافق الجيني، الأوراق الرسمية، وخارطة المراكز الصحية المعتمدة.',
      subtitleEn: 'Genetic screening, required documentation, and approved clinic directory.',
      icon: MapPin,
      featuresAr: ['فحص أمراض الدم الوراثية', 'دليل المستندات المطلوبة', 'عناوين المراكز المعتمدة'],
      featuresEn: ['Genetic compatibility simulator', 'Required documents checklist', 'Certified clinics map'],
      badgeAr: 'المرحلة ١',
      badgeEn: 'Stage 1',
    },
    {
      id: 'planning',
      titleAr: 'التخطيط الأسري والخصوبة',
      titleEn: 'Family Planning',
      subtitleAr: 'حاسبة أيام الإباضة والخصوبة، وسائل مباعدة الولادات الآمنة، والمشورة الطبية.',
      subtitleEn: 'Ovulation & fertility tracker, birth spacing methods, and medical counsel.',
      icon: Calendar,
      featuresAr: ['حاسبة أيام الإباضة والخصوبة', 'وسائل المباعدة بين الولادات', 'إرشادات صحية سرية'],
      featuresEn: ['Ovulation & cycle calculator', 'Healthy birth spacing options', 'Private health guidance'],
      badgeAr: 'المرحلة ٢',
      badgeEn: 'Stage 2',
    },
    {
      id: 'pregnancy',
      titleAr: 'صحة الحمل والولادة',
      titleEn: 'Pregnancy & Childbirth',
      subtitleAr: 'متتبع أسابيع الحمل، قائمة حقيبة الولادة، وتمارين الحوض الآمنة.',
      subtitleEn: 'Weekly pregnancy milestones, hospital bag checklist, and prenatal fitness.',
      icon: Clock,
      featuresAr: ['متتبع أسابيع الحمل', 'حقيبة الولادة والمستشفى', 'تمارين الثلثين والولادة'],
      featuresEn: ['Weekly milestone tracker', 'Hospital delivery bag list', 'Safe prenatal exercises'],
      badgeAr: 'المرحلة ٣',
      badgeEn: 'Stage 3',
    },
    {
      id: 'breastfeeding',
      titleAr: 'الرضاعة الطبيعية',
      titleEn: 'Breastfeeding Guide',
      subtitleAr: 'حاسبة كميات حليب الرضيع، الوضعيات السليمة للإرضاع، وتصحيح المفاهيم.',
      subtitleEn: 'Milk intake guide, ergonomic latching postures, and lactation fact-checks.',
      icon: Droplets,
      featuresAr: ['حاسبة كمية الحليب اليومية', 'وضعيات الالتقام السليم', 'تحديات الرضاعة وحلولها'],
      featuresEn: ['Daily milk intake guide', 'Ergonomic feeding holds', 'Latching troubleshooting'],
      badgeAr: 'المرحلة ٤',
      badgeEn: 'Stage 4',
    },
    {
      id: 'weaning',
      titleAr: 'الأطعمة ومفكرة الفطام',
      titleEn: 'Weaning & Infant Food',
      subtitleAr: 'جدول مراحل الأطعمة التكميلية، وصفات الرضع، ومفكرة الحساسية الغذائية.',
      subtitleEn: 'Month-by-month solid food guide, infant recipes, and allergy journal.',
      icon: Apple,
      featuresAr: ['جدول الأطعمة بالأشهر', 'مطبخ وصفات الرضع', 'دفتر تسجيل الحساسية'],
      featuresEn: ['Month-by-month weaning stages', 'Healthy baby recipes', 'Taste & allergy log'],
      badgeAr: 'المرحلة ٥',
      badgeEn: 'Stage 5',
    },
    {
      id: 'child',
      titleAr: 'صحة ومتابعة الطفل',
      titleEn: 'Child Health & Growth',
      subtitleAr: 'البطاقة الوردية للتطعيمات، منحنى النمو (WHO)، وحاسبة جرعة الحرارة الآمنة.',
      subtitleEn: 'National vaccination tracker, WHO growth curves, and safe fever dose calculator.',
      icon: Baby,
      featuresAr: ['جدول التطعيمات الوطني', 'منحنى النمو WHO', 'حاسبة جرعة الحرارة'],
      featuresEn: ['National vaccination tracker', 'WHO growth curves', 'Safe fever medicine dose'],
      badgeAr: 'المرحلة ٦',
      badgeEn: 'Stage 6',
    },
    {
      id: 'wellness',
      titleAr: 'صحة المرأة وسن الأمان',
      titleEn: "Women's Health & Menopause",
      subtitleAr: 'الفحص الذاتي للثدي والماموجرام، مسحة عنق الرحم، وإرشادات سن الأمان.',
      subtitleEn: 'Breast self-exam & mammograms, cervical screening, and healthy aging care.',
      icon: Activity,
      featuresAr: ['دليل فحص الثدي والماموجرام', 'بروتوكول مسحة عنق الرحم', 'إرشادات سن الأمان'],
      featuresEn: ['Breast exam & mammogram guide', 'Routine cervical screening', 'Menopause wellness'],
      badgeAr: 'صحة مستدامة',
      badgeEn: 'Lifelong Care',
    },
  ];

  const filteredSections =
    searchQuery.trim() === ''
      ? mainSiteSections
      : mainSiteSections.filter((sec) => {
          const q = searchQuery.toLowerCase();
          return (
            sec.titleAr.toLowerCase().includes(q) ||
            sec.titleEn.toLowerCase().includes(q) ||
            sec.subtitleAr.toLowerCase().includes(q) ||
            sec.subtitleEn.toLowerCase().includes(q)
          );
        });

  return (
    <div
      className="space-y-8 py-2 sm:py-4 text-start"
      dir={isRtl ? 'rtl' : 'ltr'}
      id="home-section-container"
    >
      {/* Calm Header */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-6 sm:p-8 shadow-xs space-y-2.5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-200 border border-teal-200 dark:border-teal-800">
          {language === 'ar' ? 'رحلتي الصحية' : 'My Health Journey'}
        </span>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-[#1f2a2a] dark:text-slate-100 leading-tight">
          {t('heroTitlePart1')}{' '}
          <span className="text-[#095c5c] dark:text-teal-300">{t('heroTitlePart2')}</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
          {t('heroDesc')}
        </p>
      </section>

      {/* Stage Cards Grid */}
      <section className="space-y-4" id="main-sections-portal">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-teal-900 pb-3">
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#1f2a2a] dark:text-slate-100 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#095c5c] dark:bg-teal-400 rounded-full" />
            <span>{language === 'ar' ? 'الأقسام والمراحل الصحية' : 'Health Stages & Guides'}</span>
          </h2>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
            {filteredSections.length} {language === 'ar' ? 'أقسام' : 'sections'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 hover:border-[#095c5c] dark:hover:border-teal-400 p-5 text-start flex flex-col justify-between gap-4 shadow-2xs transition-all cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-2xl bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#fcf6ef] dark:bg-[#241b12] text-[#8c5319] dark:text-[#e5a463] border border-[#cc843c]/30">
                      {language === 'ar' ? section.badgeAr : section.badgeEn}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-base text-[#1f2a2a] dark:text-slate-100 group-hover:text-[#095c5c] dark:group-hover:text-teal-300 transition-colors">
                      {language === 'ar' ? section.titleAr : section.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {language === 'ar' ? section.subtitleAr : section.subtitleEn}
                    </p>
                  </div>

                  <ul className="space-y-1 pt-1">
                    {(language === 'ar' ? section.featuresAr : section.featuresEn).map((f, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#cc843c] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-teal-900/70 text-xs font-extrabold text-[#095c5c] dark:text-teal-300">
                  <span>{language === 'ar' ? 'استعراض القسم' : 'Open section'}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <PWAInstallButton variant="card" />

      {/* Calm National Contact Center Banner */}
      <section className="rounded-3xl bg-[#063f3f] text-white p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 border border-teal-800 shadow-sm">
        <div className="space-y-1 text-center sm:text-start">
          <h4 className="font-display font-bold text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2 text-[#f6e7d4]">
            <PhoneCall className="w-4 h-4 text-[#cc843c]" />
            <span>{t('emergencyTitle')}</span>
          </h4>
          <p className="text-xs text-teal-100 max-w-xl leading-relaxed">{t('emergencyDesc')}</p>
        </div>
        <a
          href="tel:24441999"
          className="shrink-0 px-5 py-2.5 rounded-full bg-[#cc843c] hover:bg-[#a86829] text-white font-bold text-xs sm:text-sm transition-colors"
        >
          {t('emergencyBtn')}
        </a>
      </section>
    </div>
  );
}
