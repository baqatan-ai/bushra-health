import React from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCivilDate } from '../lib/dates';

export default function DevTimeMachineBar() {
  const { timeMachineDate, setTimeMachineDate, todayDate } = useLanguage();
  if (!import.meta.env.DEV) return null;

  return (
    <div
      dir="ltr"
      className="fixed bottom-3 start-3 z-[80] flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-[11px] shadow-lg border border-slate-700"
    >
      <Clock className="w-3.5 h-3.5 text-[#cc843c]" />
      <span className="font-bold">Time Machine:</span>
      <input
        type="date"
        value={timeMachineDate ?? formatCivilDate(todayDate)}
        onChange={(e) => setTimeMachineDate(e.target.value || null)}
        className="bg-slate-800 text-white px-1.5 py-0.5 rounded text-[11px] border border-slate-600"
      />
      {timeMachineDate && (
        <button
          type="button"
          onClick={() => setTimeMachineDate(null)}
          className="text-amber-300 hover:underline font-bold cursor-pointer"
        >
          Reset
        </button>
      )}
    </div>
  );
}
