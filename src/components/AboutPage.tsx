import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Lock, ShieldCheck, WifiOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { language } = useLanguage();
  const isRtl = language === 'ar';

  const pillars = [
    {
      icon: WifiOff,
      arTitle: 'يعمل بالكامل بدون إنترنت',
      enTitle: '100% Offline Ready',
      arDesc: 'جميع الحاسبات والأدلة والبيانات محفوظة على جهازكِ لتعمل حتى في المنزل أو أثناء السفر.',
      enDesc: 'All calculators, guides, and records work offline directly on your device.',
    },
    {
      icon: Lock,
      arTitle: 'خصوصية تامة بدون حساب',
      enTitle: 'Private — No Account Needed',
      arDesc: 'لا نطلب تسجيلاً ولا نرسل أي بيانات شخصية أو طبية إلى أي خادم خارجي.',
      enDesc: 'No login required. Zero personal or clinical data ever leaves your phone.',
    },
    {
      icon: ShieldCheck,
      arTitle: 'سلامة سريرية بإشراف طبي',
      enTitle: 'Clinically Reviewed Safety',
      arDesc: 'حاسبات مبنية على معايير منظمة الصحة العالمية وتوجيهات وزارة الصحة بسلطنة عُمان.',
      enDesc: 'Built on official WHO growth standards and Oman Ministry of Health guidance.',
    },
    {
      icon: HeartHandshake,
      arTitle: 'مجاني بالكامل بدون إعلانات',
      enTitle: 'Free Forever, Zero Ads',
      arDesc: 'مبادرة توعوية لخدمة المرأة والأسرة العُمانية من مرحلة ما قبل الزواج حتى ٦ سنوات للطفل.',
      enDesc: 'A calm public-health companion from premarital care through early childhood.',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="about-page">
      <section className="rounded-3xl bg-gradient-to-br from-[#095c5c] to-[#063f3f] text-white p-6 sm:p-8 shadow-md space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
          {language === 'ar' ? 'منصة صحة المرأة والطفل — عُمان' : 'Women & Child Health — Oman'}
        </span>
        <h1 className="font-display font-black text-2xl sm:text-3xl leading-tight">
          {language === 'ar'
            ? 'بُشرى: رفيقتكِ الصحية الهادئة في كل مرحلة'
            : 'Bushra: Your Calm Health Companion at Every Stage'}
        </h1>
        <p className="text-sm text-teal-100 leading-relaxed">
          {language === 'ar'
            ? 'دليل سريري مبسّط يرافقكِ من التخطيط الأسري والحمل وحتى متابعة نمو وتطعيمات طفلكِ، بواجهة عربية وإنجليزية هادئة تحفظ خصوصيتكِ على هاتفكِ.'
            : 'A quiet, clinically reviewed companion guiding you from family planning and pregnancy through your child’s growth and vaccinations, stored privately on your phone.'}
        </p>
        <div className="pt-2">
          <Link
            to="/today"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-sm font-bold transition-colors"
          >
            {language === 'ar' ? 'ابدئي الآن' : 'Start Now'}
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-2 shadow-2xs"
            >
              <span className="w-10 h-10 rounded-xl bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-300 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h2 className="font-display font-extrabold text-base text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar' ? item.arTitle : item.enTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'ar' ? item.arDesc : item.enDesc}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
