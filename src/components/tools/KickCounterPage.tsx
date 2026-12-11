import React, { useEffect, useState } from 'react';
import { Activity, AlertTriangle, RotateCcw, Save } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { db } from '../../db/database';
import { formatCivilDate } from '../../lib/dates';

interface KickSession {
  id: string;
  date: string;
  count: number;
  durationMin: number;
}

export default function KickCounterPage() {
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';

  const [count, setCount] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [savedSessions, setSavedSessions] = useState<KickSession[]>([]);

  const profileId = activeProfile?.id ?? 'guest-pregnancy';

  const loadSessions = async () => {
    const rows = await db.moments
      .where('profileId')
      .equals(profileId)
      .filter((m) => m.type === 'kick_session')
      .reverse()
      .toArray();
    setSavedSessions(
      rows.slice(0, 6).map((r) => {
        const payload = (r.payload ?? {}) as { count?: number; durationMin?: number };
        return {
          id: r.id,
          date: r.date,
          count: payload.count ?? 0,
          durationMin: payload.durationMin ?? 0,
        };
      })
    );
  };

  useEffect(() => {
    void loadSessions();
  }, [profileId]);

  const handleKick = () => {
    if (startedAt === null) setStartedAt(Date.now());
    setCount((c) => c + 1);
  };

  const handleSave = async () => {
    if (count === 0) return;
    const durationMin = startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 60000)) : 1;
    await db.moments.put({
      id: `kick-${Date.now()}`,
      profileId,
      date: formatCivilDate(todayDate),
      type: 'kick_session',
      title: 'Kick Count Session',
      payload: { count, durationMin },
      createdAt: new Date().toISOString(),
    });
    setCount(0);
    setStartedAt(null);
    await loadSessions();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="kick-counter-page">
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-6 text-center space-y-5 shadow-xs">
        <div className="space-y-1">
          <h1 className="font-display font-black text-xl sm:text-2xl text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'عدّاد حركات الجنين' : 'Fetal Kick Counter'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {language === 'ar'
              ? 'اضغطي مع كل حركة واضحة أو ركلة تشعرين بها (مناسب من الأسبوع ٢٨).'
              : 'Tap each time you feel a clear kick or roll (recommended from week 28).'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleKick}
          data-testid="kick-tap-btn"
          className="w-40 h-40 mx-auto rounded-full bg-[#095c5c] hover:bg-[#063f3f] active:scale-95 text-white flex flex-col items-center justify-center gap-1 shadow-lg transition-transform cursor-pointer"
        >
          <Activity className="w-7 h-7 text-[#f6e7d4]" />
          <span className="font-display font-black text-4xl tabular-nums">{count}</span>
          <span className="text-xs font-bold text-teal-100">
            {language === 'ar' ? 'سجّلي حركة' : 'Tap Kick'}
          </span>
        </button>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={count === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#cc843c] hover:bg-[#a86829] disabled:opacity-40 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'ar' ? 'حفظ الجلسة' : 'Save Session'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCount(0);
              setStartedAt(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0f1717] text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{language === 'ar' ? 'تصفير' : 'Reset'}</span>
          </button>
        </div>
      </section>

      <section className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-rose-900 dark:text-rose-100 leading-relaxed">
          {language === 'ar'
            ? 'إذا لاحظتِ قلة واضحة في حركة جنينكِ مقارنة بمعتاده اليومي، لا تنتظري لليوم التالي — توجهي لطوارئ النساء والولادة فوراً للاطمئنان.'
            : 'If your baby moves noticeably less than their usual pattern, do not wait until tomorrow — go to Maternity Emergency for a prompt check.'}
        </p>
      </section>

      {savedSessions.length > 0 && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-3">
          <h2 className="font-display font-bold text-sm text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'آخر الجلسات المحفوظة' : 'Recent Saved Sessions'}
          </h2>
          <div className="space-y-2">
            {savedSessions.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] text-xs font-bold"
              >
                <span className="tabular-nums text-slate-600 dark:text-slate-300">{s.date}</span>
                <span className="text-[#095c5c] dark:text-teal-300 tabular-nums">
                  {language === 'ar'
                    ? `${s.count} حركة • ${s.durationMin} د`
                    : `${s.count} kicks • ${s.durationMin} min`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
