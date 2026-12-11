import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  HelpCircle,
  PhoneCall,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resolveClinicalDataset } from '../content/loader';
import { DraftBadge } from '../content/DraftBadge';
import type {
  AskFlowEndpoint,
  AskFlowItem,
  ClinicalEnvelope,
  SupportContactItem,
} from '../content/types';
import askFlowsRaw from '../content/ask-flows.json';
import supportContactsRaw from '../content/support-contacts.json';
import { searchItems } from '../lib/search';
import { buildGlobalSearchIndex } from '../lib/searchIndex';
import { calculateChildAges, calculatePregnancyProgress } from '../lib/dates';

interface AskBushraPageProps {
  forceIsProd?: boolean;
}

export default function AskBushraPage({ forceIsProd }: AskBushraPageProps) {
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';

  const [query, setQuery] = useState('');
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);
  const [nodeHistory, setNodeHistory] = useState<string[]>([]);
  const [activeEndpoint, setActiveEndpoint] = useState<AskFlowEndpoint | null>(null);

  const searchIndex = useMemo(
    () => buildGlobalSearchIndex(forceIsProd !== undefined ? { isProd: forceIsProd } : undefined),
    [forceIsProd]
  );
  const searchResults = useMemo(() => searchItems(query, searchIndex, 8), [query, searchIndex]);

  const contactsResolved = useMemo(
    () =>
      resolveClinicalDataset(
        supportContactsRaw as ClinicalEnvelope<SupportContactItem>,
        forceIsProd !== undefined ? { isProd: forceIsProd } : undefined
      ),
    [forceIsProd]
  );

  const flowsResolved = useMemo(
    () =>
      resolveClinicalDataset(
        askFlowsRaw as ClinicalEnvelope<AskFlowItem>,
        forceIsProd !== undefined ? { isProd: forceIsProd } : undefined
      ),
    [forceIsProd]
  );

  const stageSuggestions = useMemo(() => {
    if (activeProfile?.type === 'pregnancy') {
      const prog = calculatePregnancyProgress(
        {
          datingMethod: activeProfile.datingMethod,
          lmpDate: activeProfile.lmpDate,
          cycleLengthDays: activeProfile.cycleLengthDays,
          eddDate: activeProfile.eddDate,
          ivfTransferDate: activeProfile.ivfTransferDate,
          ivfEmbryoDay: activeProfile.ivfEmbryoDay,
        },
        todayDate
      );
      return [
        {
          labelAr: `تغيرات الأسبوع ${prog.weeks} من الحمل`,
          labelEn: `Changes at pregnancy week ${prog.weeks}`,
          route: `/pregnancy/week/${Math.min(40, Math.max(4, Math.round(prog.weeks / 4) * 4 || 4))}`,
        },
        {
          labelAr: 'علامات المخاض وحركة الجنين',
          labelEn: 'Labor signs & fetal movement',
          route: '/pregnancy/week/28',
        },
        {
          labelAr: 'تجهيز حقيبة المستشفى',
          labelEn: 'Hospital bag checklist',
          route: '/pregnancy/week/36',
        },
      ];
    }

    if (activeProfile?.type === 'child') {
      const ages = calculateChildAges(
        activeProfile.birthDate,
        activeProfile.gestationalAgeAtBirthWeeks,
        activeProfile.gestationalAgeAtBirthDays,
        todayDate
      );
      return [
        {
          labelAr: `جرعة الحرارة الآمنة لطفل عمره ${ages.chronological.completedMonths} شهراً`,
          labelEn: `Safe fever dose for ${ages.chronological.completedMonths}-month child`,
          route: '/tools/fever-dose',
        },
        {
          labelAr: 'منحنى نمو الطفل (WHO)',
          labelEn: 'WHO child growth percentile',
          route: '/tools/growth',
        },
        {
          labelAr: 'جدول التطعيمات الوطني',
          labelEn: 'Child vaccination schedule',
          route: `/child/${activeProfile.id}/vaccines`,
        },
      ];
    }

    return [
      {
        labelAr: 'حساب جرعة الباراسيتامول والإيبوبروفين',
        labelEn: 'Calculate paracetamol & ibuprofen dose',
        route: '/tools/fever-dose',
      },
      {
        labelAr: 'منحنى نمو الطفل (WHO)',
        labelEn: 'WHO growth percentile chart',
        route: '/tools/growth',
      },
      {
        labelAr: 'فحص ما قبل الزواج والثلاسيميا',
        labelEn: 'Premarital & thalassemia screening',
        route: '/premarital',
      },
      {
        labelAr: 'فحص طيف التوحد المبكر (M-CHAT-R)',
        labelEn: 'Early autism screen (M-CHAT-R)',
        route: '/tools/autism-screening',
      },
    ];
  }, [activeProfile, todayDate]);

  const activeFlow = flowsResolved.items.find((f) => f.id === selectedFlowId) ?? null;
  const currentNodeId = nodeHistory[nodeHistory.length - 1] ?? activeFlow?.startNodeId ?? null;
  const currentNode = activeFlow?.nodes.find((n) => n.id === currentNodeId) ?? null;

  const startFlow = (flow: AskFlowItem) => {
    setSelectedFlowId(flow.id);
    setNodeHistory([flow.startNodeId]);
    setActiveEndpoint(null);
  };

  const resetFlow = () => {
    setSelectedFlowId(null);
    setNodeHistory([]);
    setActiveEndpoint(null);
  };

  const stepBackFlow = () => {
    if (activeEndpoint) {
      setActiveEndpoint(null);
      return;
    }
    if (nodeHistory.length > 1) {
      setNodeHistory((prev) => prev.slice(0, -1));
    } else {
      resetFlow();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="ask-bushra-page">
      {/* Header */}
      <header className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-100 dark:border-teal-900 p-5 sm:p-6 shadow-xs space-y-2">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-[#095c5c] text-white flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5" />
          </span>
          <div>
            <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#1f2a2a] dark:text-slate-100">
              {language === 'ar' ? 'اسألي بُشرى (يعمل بالكامل بدون إنترنت)' : 'Ask Bushra (100% Offline Guide)'}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'ar'
                ? 'بحث فوري في الأدلة المعتمدة، اقتراحات حسب مرحلتكِ، ومسارات إرشادية واضحة دون إرسال أي بيانات.'
                : 'Instant search over approved guides, stage-matched suggestions, and offline triage with zero network calls.'}
            </p>
          </div>
        </div>
      </header>

      {/* 1. Smart Offline Search */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-3 shadow-xs">
        <label className="block space-y-2">
          <span className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 flex items-center gap-1.5">
            <Search className="w-4 h-4 text-[#095c5c] dark:text-teal-300" />
            <span>{language === 'ar' ? 'ابحثي في الأدلة والحاسبات' : 'Smart Search'}</span>
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="ask-smart-search-input"
            placeholder={
              language === 'ar'
                ? 'اكتبي سؤالكِ مثل: باراسيتامول، حمى، توحد، ثلاسيميا، رضاعة...'
                : 'Type a topic: fever, paracetamol, autism, thalassemia, latch...'
            }
            className="w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-sm font-semibold text-[#1f2a2a] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#095c5c]"
          />
        </label>

        {query.trim() && (
          <div className="space-y-2" data-testid="ask-smart-search-results">
            {searchResults.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-400 py-2">
                {language === 'ar'
                  ? 'لم نجد تطابقاً مباشراً. جربي كلمة مفتاحية أقصر أو تواصلي مع 24441999.'
                  : 'No direct match found. Try a shorter keyword or call 24441999.'}
              </p>
            ) : (
              searchResults.map(({ item }) => (
                <Link
                  key={item.id}
                  to={item.route}
                  className="p-3.5 rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] hover:bg-[#f0f7f7] dark:hover:bg-teal-950/60 border border-slate-200 dark:border-teal-900 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0">
                    <strong className="text-sm font-bold text-[#095c5c] dark:text-teal-300 block">
                      {item.title[language]}
                    </strong>
                    <span className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1 block">
                      {item.summary[language]}
                    </span>
                  </div>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 text-[#cc843c] shrink-0" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#cc843c] shrink-0" />
                  )}
                </Link>
              ))
            )}
          </div>
        )}
      </section>

      {/* 2. Stage-Matched Suggestions */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-3 shadow-xs">
        <h2 className="font-display font-bold text-sm sm:text-base text-[#1f2a2a] dark:text-slate-100 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#cc843c]" />
          <span>
            {language === 'ar' ? 'مقترحات مناسبة لمرحلتكِ الآن' : 'Suggested for Your Current Stage'}
          </span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {stageSuggestions.map((sug, idx) => (
            <Link
              key={idx}
              to={sug.route}
              className="px-3.5 py-2 rounded-xl bg-[#f0f7f7] dark:bg-teal-950/70 hover:border-[#095c5c] border border-teal-200 dark:border-teal-800 text-xs sm:text-sm font-bold text-[#095c5c] dark:text-teal-200 transition-colors"
            >
              {language === 'ar' ? sug.labelAr : sug.labelEn}
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Guided Question Flows (Part E11 — gated as draft until Dr Idris approves) */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-4 shadow-xs" data-testid="ask-guided-flows-section">
        {flowsResolved.isDraft && (
          <DraftBadge language={language} source="ask-flows.json" />
        )}

        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#095c5c] dark:text-teal-300" />
            <span>{language === 'ar' ? 'مسارات الأسئلة الإرشادية' : 'Guided Symptom & Care Flows'}</span>
          </h2>
          {activeFlow && (
            <button
              type="button"
              onClick={resetFlow}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#095c5c] dark:text-teal-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'كل المسارات' : 'All flows'}</span>
            </button>
          )}
        </div>

        {!flowsResolved.available ? (
          <div className="p-4 rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] border border-teal-200 dark:border-teal-900 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {language === 'ar'
              ? 'المسارات الإرشادية قيد المراجعة الطبية من الطبيب المشرف. يمكنكِ استخدام البحث الذكي أعلاه أو الأدوات المعتمدة مباشرة.'
              : 'Guided symptom flows are currently awaiting clinical review. Use Smart Search above or open any approved tool directly.'}
          </div>
        ) : !activeFlow ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {flowsResolved.items.map((flow) => (
              <button
                key={flow.id}
                type="button"
                onClick={() => startFlow(flow)}
                data-testid={`ask-flow-btn-${flow.id}`}
                className="p-4 rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] hover:border-[#095c5c] border border-slate-200 dark:border-teal-900 text-start space-y-1 cursor-pointer transition-colors"
              >
                <strong className="text-sm font-extrabold text-[#095c5c] dark:text-teal-300 block">
                  {flow.title[language]}
                </strong>
                <span className="text-xs text-slate-600 dark:text-slate-300 block">
                  {flow.subtitle[language]}
                </span>
              </button>
            ))}
          </div>
        ) : activeEndpoint ? (
          <div className="space-y-4">
            <div
              data-testid="ask-flow-endpoint"
              className={`p-5 rounded-2xl border-2 space-y-3 ${
                activeEndpoint.kind === 'emergency'
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 dark:border-rose-700 text-rose-950 dark:text-rose-100'
                  : 'bg-[#f0f7f7] dark:bg-teal-950/60 border-[#095c5c] dark:border-teal-500 text-[#1f2a2a] dark:text-slate-100'
              }`}
            >
              <strong className="font-display font-extrabold text-base block">
                {activeEndpoint.title[language]}
              </strong>
              <p className="text-sm leading-relaxed">{activeEndpoint.body[language]}</p>

              {activeEndpoint.kind === 'emergency' && (
                <a
                  href={`tel:${activeEndpoint.phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-sm font-bold"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{activeEndpoint.actionLabel[language]}</span>
                </a>
              )}

              {(activeEndpoint.kind === 'tool_link' || activeEndpoint.kind === 'advice') &&
                activeEndpoint.route && (
                  <Link
                    to={activeEndpoint.route}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-sm font-bold"
                  >
                    <span>{activeEndpoint.routeLabel?.[language] ?? (language === 'ar' ? 'فتح الأداة' : 'Open Tool')}</span>
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Link>
                )}
            </div>

            <button
              type="button"
              onClick={stepBackFlow}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
            >
              {language === 'ar' ? 'الخطوة السابقة' : 'Previous step'}
            </button>
          </div>
        ) : (
          currentNode && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] border border-teal-200 dark:border-teal-800 space-y-3">
                <strong className="font-display font-bold text-base text-[#1f2a2a] dark:text-slate-100 block">
                  {currentNode.question[language]}
                </strong>
                <div className="space-y-2">
                  {currentNode.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`ask-option-${opt.id}`}
                      onClick={() => {
                        if (opt.endpoint) {
                          setActiveEndpoint(opt.endpoint);
                        } else if (opt.nextNodeId) {
                          setNodeHistory((prev) => [...prev, opt.nextNodeId!]);
                        }
                      }}
                      className="w-full p-3.5 rounded-xl bg-white dark:bg-[#162222] hover:border-[#095c5c] border border-slate-200 dark:border-teal-900 text-start text-sm font-bold text-[#1f2a2a] dark:text-slate-100 cursor-pointer transition-colors"
                    >
                      {opt.label[language]}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={stepBackFlow}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
              >
                {language === 'ar' ? 'رجوع' : 'Back'}
              </button>
            </div>
          )
        )}
      </section>

      {/* 4. Approved Oman Support & Emergency Contacts */}
      {contactsResolved.available && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contactsResolved.items.map((contact) => (
            <div
              key={contact.id}
              className={`rounded-2xl p-4 border space-y-2 ${
                contact.urgent
                  ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800'
                  : 'bg-white dark:bg-[#162222] border-teal-200 dark:border-teal-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShieldAlert
                  className={`w-4 h-4 shrink-0 ${
                    contact.urgent ? 'text-rose-700 dark:text-rose-300' : 'text-[#095c5c] dark:text-teal-300'
                  }`}
                />
                <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100">
                  {contact.title[language]}
                </strong>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {contact.description[language]}
              </p>
              <a
                href={`tel:${contact.phone}`}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white ${
                  contact.urgent
                    ? 'bg-rose-700 hover:bg-rose-800'
                    : 'bg-[#095c5c] hover:bg-[#063f3f]'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{contact.actionLabel[language]}</span>
              </a>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
