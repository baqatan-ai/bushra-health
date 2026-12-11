import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { searchItems } from '../lib/search';
import { buildGlobalSearchIndex } from '../lib/searchIndex';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const indexItems = useMemo(() => buildGlobalSearchIndex(), []);
  const results = useMemo(() => searchItems(query, indexItems, 14), [query, indexItems]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isRtl = language === 'ar';
  const suggestedChips =
    language === 'ar'
      ? ['باراسيتامول', 'حمى', 'توحد', 'ثلاسيميا', 'نمو', 'تطعيم']
      : ['fever', 'paracetamol', 'autism', 'thalassemia', 'growth', 'vaccine'];

  const handleOpenRoute = (route: string) => {
    navigate(route);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center pt-12 sm:pt-20 px-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={language === 'ar' ? 'البحث الشامل' : 'Global Search'}
        data-testid="global-search-dialog"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#162222] border border-teal-200 dark:border-teal-800 shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
      >
        <div className="flex items-center gap-2.5 p-4 border-b border-slate-200 dark:border-teal-900">
          <Search className="w-5 h-5 text-[#095c5c] dark:text-teal-300 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-testid="global-search-input"
            placeholder={
              language === 'ar'
                ? 'ابحثي عن دواء، تطعيم، توحد، ثلاسيميا، حمل...'
                : 'Search fever, paracetamol, autism, thalassemia...'
            }
            className="flex-1 bg-transparent text-sm sm:text-base font-semibold text-[#1f2a2a] dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-2 py-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#095c5c] cursor-pointer"
            >
              {language === 'ar' ? 'مسح' : 'Clear'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ar' ? 'إغلاق البحث' : 'Close search'}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-teal-950 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!query.trim() && (
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
                {language === 'ar' ? 'عمليات بحث سريعة:' : 'Quick searches:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {suggestedChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#f0f7f7] dark:bg-teal-950 text-[#095c5c] dark:text-teal-200 border border-teal-200 dark:border-teal-800 cursor-pointer hover:border-[#095c5c]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="py-8 text-center space-y-1">
              <p className="text-sm font-bold text-[#1f2a2a] dark:text-slate-100">
                {language === 'ar'
                  ? `لم نجد نتائج مطابقة لـ "${query}"`
                  : `No matches found for "${query}"`}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'ar'
                  ? 'جربي كلمات مثل: باراسيتامول، حمى، توحد، ثلاسيميا، تطعيم.'
                  : 'Try words like: fever, paracetamol, autism, thalassemia, growth.'}
              </p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-2" data-testid="global-search-results">
              {results.map(({ item }) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenRoute(item.route)}
                  data-testid={`search-result-${item.id}`}
                  className="w-full p-3.5 rounded-2xl bg-[#faf9f5] dark:bg-[#0f1717] hover:bg-[#f0f7f7] dark:hover:bg-teal-950/60 border border-slate-200 dark:border-teal-900 text-start flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <strong className="text-sm font-extrabold text-[#095c5c] dark:text-teal-300 block">
                      {item.title[language]}
                    </strong>
                    <span className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 block">
                      {item.summary[language]}
                    </span>
                  </div>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 text-[#cc843c] shrink-0" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#cc843c] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
