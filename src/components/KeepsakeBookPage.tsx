import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BookOpen, CalendarPlus, Camera, Plus, Printer, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { db, type MomentRecord, type PhotoRecord } from '../db/database';
import { formatCivilDate } from '../lib/dates';
import { buildIcsCalendar, downloadTextFile } from '../lib/calendarIcs';

export default function KeepsakeBookPage() {
  const { id } = useParams<{ id: string }>();
  const { language, activeProfile, todayDate } = useLanguage();
  const isRtl = language === 'ar';

  const profileId = id && id !== 'default' ? id : activeProfile?.id ?? 'guest-book';
  const [moments, setMoments] = useState<MomentRecord[]>([]);
  const [photos, setPhotos] = useState<Array<PhotoRecord & { objectUrl: string }>>([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');

  const loadBook = async () => {
    const [mRows, pRows] = await Promise.all([
      db.moments.where('profileId').equals(profileId).reverse().toArray(),
      db.photos.where('profileId').equals(profileId).reverse().toArray(),
    ]);
    setMoments(mRows);
    setPhotos((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.objectUrl));
      return pRows.map((p) => ({
        ...p,
        objectUrl: URL.createObjectURL(p.blob),
      }));
    });
  };

  useEffect(() => {
    void loadBook();
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.objectUrl));
    };
  }, [profileId]);

  const handleAddMoment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() && !noteBody.trim()) return;
    await db.moments.put({
      id: `moment-${Date.now()}`,
      profileId,
      date: formatCivilDate(todayDate),
      type: 'keepsake_note',
      title: noteTitle.trim() || (language === 'ar' ? 'ذكرى جميلة' : 'Sweet Memory'),
      payload: { body: noteBody.trim() },
      createdAt: new Date().toISOString(),
    });
    setNoteTitle('');
    setNoteBody('');
    await loadBook();
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await db.photos.put({
      id: `photo-${Date.now()}`,
      profileId,
      stageKey: formatCivilDate(todayDate),
      mimeType: file.type || 'image/jpeg',
      blob: file,
      caption: photoCaption.trim() || undefined,
      createdAt: new Date().toISOString(),
    });
    setPhotoCaption('');
    e.target.value = '';
    await loadBook();
  };

  const handleExportCalendar = () => {
    const todayIso = formatCivilDate(todayDate);
    const ics = buildIcsCalendar(
      [
        {
          uid: `bushra-backup-reminder-${todayIso}`,
          dateIso: todayIso,
          summary:
            language === 'ar'
              ? 'تذكير بُشرى: حفظ نسخة احتياطية لبيانات الأسرة'
              : 'Bushra Reminder: Save family data backup (.bushra)',
          description:
            language === 'ar'
              ? 'افتحي الإعدادات في بُشرى لتصدير ملف النسخة الاحتياطية.'
              : 'Open Settings in Bushra to export your encrypted .bushra backup.',
        },
      ],
      'Bushra Reminders'
    );
    downloadTextFile(`bushra-reminders-${todayIso}.ics`, ics, 'text/calendar;charset=utf-8');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8" dir={isRtl ? 'rtl' : 'ltr'} id="keepsake-book-page">
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-900 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-[#095c5c] text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </span>
          <div>
            <h1 className="font-display font-black text-lg sm:text-xl text-[#1f2a2a] dark:text-slate-100">
              {language === 'ar' ? 'كتاب الذكريات والصور' : 'Family Keepsake Book'}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'ar'
                ? 'سجّلي اللحظات والصور الجميلة واطبعيها متى شئتِ.'
                : 'Capture milestones and photos, ready to print anytime.'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={handleExportCalendar}
            data-testid="export-ics-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-bold cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{language === 'ar' ? 'تذكير تقويم (.ics)' : 'Calendar (.ics)'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#cc843c] hover:bg-[#a86829] text-white text-xs font-bold cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{language === 'ar' ? 'طباعة الكتاب' : 'Print Book'}</span>
          </button>
        </div>
      </section>

      {/* Add Memory + Photo */}
      <section className="rounded-3xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-5 space-y-4 print:hidden">
        <form onSubmit={handleAddMoment} className="space-y-3">
          <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
            {language === 'ar' ? 'إضافة لحظة أو ملاحظة' : 'Add a Memory Note'}
          </strong>
          <input
            type="text"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            placeholder={language === 'ar' ? 'عنوان اللحظة (مثال: أول ابتسامة)' : 'Title (e.g. First smile)'}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-sm font-semibold text-[#1f2a2a] dark:text-slate-100"
          />
          <textarea
            rows={2}
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            placeholder={language === 'ar' ? 'اكتبي تفاصيل الذكرى...' : 'Write your note...'}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-teal-800 bg-[#faf9f5] dark:bg-[#0f1717] text-sm text-[#1f2a2a] dark:text-slate-100"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#095c5c] hover:bg-[#063f3f] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'ar' ? 'حفظ الذكرى' : 'Save Memory'}</span>
            </button>
            <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fcf6ef] dark:bg-[#241b12] text-[#8c5319] dark:text-[#e5a463] border border-[#cc843c]/40 text-xs font-bold cursor-pointer">
              <Camera className="w-4 h-4" />
              <span>{language === 'ar' ? 'إضافة صورة' : 'Add Photo'}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
        </form>
      </section>

      {/* Photos Grid */}
      {photos.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {photos.map((p) => (
            <figure
              key={p.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 shadow-2xs"
            >
              <img src={p.objectUrl} alt={p.caption ?? 'Memory'} className="w-full h-56 object-cover" />
              <figcaption className="p-3 flex items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>{p.caption || p.stageKey}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await db.photos.delete(p.id);
                    await loadBook();
                  }}
                  aria-label="Delete photo"
                  className="text-rose-600 cursor-pointer print:hidden"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {/* Timeline Moments */}
      <section className="space-y-3">
        {moments.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-6">
            {language === 'ar' ? 'لا توجد ذكريات محفوظة بعد.' : 'No memories saved yet.'}
          </p>
        ) : (
          moments.map((m) => {
            const payload = (m.payload ?? {}) as { body?: string };
            return (
              <div
                key={m.id}
                className="rounded-2xl bg-white dark:bg-[#162222] border border-slate-200 dark:border-teal-900 p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-[#095c5c] dark:text-teal-300 tabular-nums">
                    {m.date}
                  </span>
                  <strong className="text-sm font-extrabold text-[#1f2a2a] dark:text-slate-100 block">
                    {m.title}
                  </strong>
                  {payload.body && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {payload.body}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await db.moments.delete(m.id);
                    await loadBook();
                  }}
                  aria-label="Delete memory"
                  className="text-slate-400 hover:text-rose-600 cursor-pointer print:hidden"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
