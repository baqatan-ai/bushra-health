import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useLanguage } from '../context/LanguageContext';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { language } = useLanguage();

  if (isOnline) return null;

  return (
    <div 
      className="fixed bottom-24 lg:bottom-4 start-4 z-50 flex items-center gap-2.5 rounded-xl bg-amber-600/95 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-white shadow-xl border border-amber-400/30 animate-pulse"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <WifiOff className="w-4 h-4 flex-shrink-0" />
      <span>
        {language === 'ar' 
          ? 'وضع العمل دون إنترنت — يتم تصفح البيانات المحفوظة محلياً.'
          : 'Offline Mode — Browsing locally cached data.'}
      </span>
    </div>
  );
};

export default OfflineIndicator;
