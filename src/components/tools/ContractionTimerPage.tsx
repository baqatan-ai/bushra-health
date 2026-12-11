import React, { useEffect, useState } from 'react';
import { Clock, Play, Square, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { db } from '../../db/database';
import { formatCivilDate } from '../../lib/dates';

interface ContractionEntry {
  id: string;
  startedAt: number;
  durationSec: number;
}

export default function ContractionTimerPage() {
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';

  const [activeStart, setActiveStart] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [entries, setEntries] = useState<ContractionEntry[]>([]);

  const profileId = activeProfile?.id ?? 'guest-pregnancy';

  const loadEntries = async () => {
    const rows = await db.moments
      .where('profileId')
      .equals(profileId)
      .filter((m) => m.type === 'contraction')
      .reverse()
      .toArray();
    setEntries(
      rows.slice(0, 10).map((r) => {
        const p = (r.payload ?? {}) as { startedAt?: number; durationSec?: number };
        return {
          id: r.id,
          startedAt: p.startedAt ?? Date.now(),
          durationSec: p.durationSec ?? 0,
        };
      })
    );
  };

  useEffect(() => {
    void loadEntries();
  }, [profileId]);

  useEffect(() => {
    if (activeStart === null) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - activeStart) / 1000));
    }, 500);
    return () => window.clearInterval(id);
  }, [activeStart]);

  const handleToggle = async () => {
    if (activeStart === null) {
      setActiveStart(Date.now());
      setElapsedSec(0);
    } else {
      const durationSec = Math.max(1, Math.round((Date.now() - activeStart) / 1000));
      await db.moments.put({
        id: `ctr-${Date.now()}`,
        profileId,
        date: formatCivilDate(todayDate),
        type: 'contraction',
        title: 'Contraction',
        payload: { startedAt: activeStart, durationSec },
        createdAt: new Date().toISOString(),
      });
      setActiveStart(null);
      setElapsedSec(0);
      await loadEntries();
    }
  };

  const clearAll = async () => {
    const ids = entries.map((e) => e.id);
    await db.moments.bulkDelete(ids);
    setEntries([]);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="contraction-timer-page">
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-6 text-center space-y-5 shadow-xs">
        <div className="space-y-1">
          <h1 className="font-display font-black text-xl sm:text-2xl text-[#1f2a2a] dark:text-slate-100">
            {language === 'ar' ? 'مؤقت الانقباضات' : 'Contraction Timer'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {language === 'ar'
              ? 'ابدئي عند بداية الانقباض وأوقفي عند انتهائه لحساب المدة والفاصل الزمني.'
              : 'Tap Start when a contraction begins and Stop when it fades to track duration and spacing.'}
          </p>
        </div>

        <div className="font-display font-black text-4xl text-[#095c5c] dark:text-teal-300 tabular-nums">
          {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
          {String(elapsedSec % 60).padStart(2, '0')}
        </div>

        <button
          type="button"
          onClick={handleToggle}
          data-testid="contraction-toggle-btn"
          className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-bold text-sm shadow-md cursor-pointer transition-colors ${
            activeStart === null
              ? 'bg-[#095c5c] hover:bg-[#063f3f]'
              : 'bg-rose-700 hover:bg-rose-800'
          }`}
        >
          {activeStart === null ? <Play className="w-4 h-4" /> : <Square className="w-4 h-4" />}
          <span>
            {activeStart === null
              ? language === 'ar'
                ? 'بداية الانقباض'
                : 'Start Contraction'
              : language === 'ar'
                ? 'انتهاء الانقباض'
                : 'Stop Contraction'}
          </span>
        </button>
      </section>

      {entries.length > 0 && (
        <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-sm text-[#1f2a2a] dark:text-slate-100 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#095c5c] dark:text-teal-300" />
              <span>{language === 'ar' ? 'سجل الانقباضات' : 'Contraction Log'}</span>
            </h2>
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'مسح' : 'Clear'}</span>
            </button>
          </div>
          <div className="space-y-2">
            {entries.map((entry, idx) => {
              const prev = entries[idx + 1];
              const gapMin = prev
                ? Math.max(0, Math.round((entry.startedAt - prev.startedAt) / 60000))
                : null;
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#faf9f5] dark:bg-[#0f1717] text-xs font-bold tabular-nums"
                >
                  <span className="text-[#095c5c] dark:text-teal-300">
                    {language === 'ar' ? `المدة: ${entry.durationSec} ثانية` : `Duration: ${entry.durationSec}s`}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {gapMin !== null
                      ? language === 'ar'
                        ? `الفاصل: ${gapMin} دقيقة`
                        : `Interval: ${gapMin}m`
                      : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
