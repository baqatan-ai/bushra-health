import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../context/LanguageContext';
import { Download, Smartphone, Share2, PlusSquare, X, CheckCircle2 } from 'lucide-react';

interface PWAInstallButtonProps {
  variant?: 'navbar' | 'card' | 'badge';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ 
  variant = 'navbar',
  className = '' 
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { language } = useLanguage();
  const [showGuide, setShowGuide] = useState(false);
  const [installing, setInstalling] = useState(false);

  // If already running as an installed standalone PWA, suppress button
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      setInstalling(true);
      await install();
      setInstalling(false);
    } else {
      setShowGuide(true);
    }
  };

  // Content translations
  const label = language === 'ar' ? 'تثبيت التطبيق' : 'Install App';
  const subtitle = language === 'ar' 
    ? 'حمّل التطبيق على هاتفك لتصفح فوري وبدون إنترنت'
    : 'Install to your home screen for fast offline access';

  return (
    <>
      {variant === 'card' ? (
        <div 
          className={`bg-gradient-to-br from-[#095c5c] to-[#063f3f] text-white p-5 rounded-2xl shadow-md border border-teal-700/40 relative overflow-hidden ${className}`}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="absolute -start-6 -bottom-6 w-32 h-32 bg-white/5 rounded-full pointer-events-none" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 text-[#cc843c] flex-shrink-0">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-base text-white">
                    {language === 'ar' ? 'تطبيق بُشرى على هاتفك' : 'Bushra Mobile App'}
                  </h4>
                  <span className="bg-[#cc843c] text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                    PWA
                  </span>
                </div>
                <p className="text-xs text-teal-100/90 mt-1">
                  {subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={handleInstallClick}
              disabled={installing}
              className="inline-flex items-center justify-center gap-2 bg-[#cc843c] hover:bg-[#b57230] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex-shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>{installing ? (language === 'ar' ? 'جاري التثبيت...' : 'Installing...') : label}</span>
            </button>
          </div>
        </div>
      ) : variant === 'badge' ? (
        <button
          onClick={handleInstallClick}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 text-[#095c5c] border border-teal-200/80 dark:border-teal-900 text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer ${className}`}
          title={label}
        >
          <Smartphone className="w-3.5 h-3.5 text-[#095c5c]" />
          <span>{label}</span>
        </button>
      ) : (
        <button
          onClick={handleInstallClick}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer bg-gradient-to-r from-[#095c5c] to-[#0d7373] hover:from-[#063f3f] hover:to-[#095c5c] text-white shadow-xs hover:shadow-sm active:scale-95 ${className}`}
          title={label}
        >
          <Download className="w-3.5 h-3.5 text-[#cc843c]" />
          <span>{label}</span>
        </button>
      )}

      {/* Installation Instruction Modal (for iOS Safari or manual installation) */}
      {showGuide && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 transition-all opacity-100 duration-200"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#162222] p-6 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 relative">
            <button
              onClick={() => setShowGuide(false)}
              className="absolute top-4 start-4 p-1.5 rounded-lg text-slate-400 dark:text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900 flex items-center justify-center text-[#095c5c] flex-shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#095c5c]">
                  {language === 'ar' ? 'تثبيت منصة بُشرى كتطبيق هاتف' : 'Install Bushra App on Your Phone'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'ar' ? 'خطوات بسيطة وسريعة بدون متجر' : 'Quick simple steps without store accounts'}
                </p>
              </div>
            </div>

            {isIOS ? (
              /* iOS Safari instructions */
              <div className="space-y-3 my-4 bg-slate-50 dark:bg-[#0f1717] p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-100 text-[#095c5c] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'اضغط على زر المشاركة (Share)' : 'Tap the Share icon'}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 flex items-center gap-1">
                      <Share2 className="w-3.5 h-3.5 inline text-[#095c5c]" />
                      {language === 'ar' ? 'الموجود أسفل متصفح Safari' : 'At the bottom toolbar in Safari'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-brand-100 text-[#095c5c] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'اختر "إضافة إلى الصفحة الرئيسية"' : 'Select "Add to Home Screen"'}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5 flex items-center gap-1">
                      <PlusSquare className="w-3.5 h-3.5 inline text-[#cc843c]" />
                      {language === 'ar' ? 'مرر للأسفل واضغط على هذا الخيار' : 'Scroll down the share sheet and tap it'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'اضغط "إضافة" (Add) في الزاوية العلوية' : 'Tap "Add" in the top-right corner'}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      {language === 'ar' ? 'سيظهر التطبيق فوراً بين تطبيقات هاتفك كأيقونة مستقلة.' : 'The app icon will immediately appear on your home screen.'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Android / Chrome / Edge instructions */
              <div className="space-y-3 my-4 bg-slate-50 dark:bg-[#0f1717] p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-100 text-[#095c5c] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'افتح قائمة خيارات المتصفح (⋮)' : 'Open the browser menu (⋮)'}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      {language === 'ar' ? 'في الزاوية العلوية للمتصفح' : 'In the top corner of Chrome or Edge'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <div className="w-6 h-6 rounded-full bg-brand-100 text-[#095c5c] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {language === 'ar' ? 'اختر "تثبيت التطبيق" أو "إضافة للشاشة الرئيسية"' : 'Select "Install app" or "Add to Home screen"'}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      {language === 'ar' ? 'ستتم إضافة التطبيق بشاشة كاملة وبدون أشرطة التصفح.' : 'App installs in standalone native display mode.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-[11px] text-teal-800 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-950/50 p-2.5 rounded-lg border border-teal-100 dark:border-teal-900 mb-4">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300 flex-shrink-0" />
              <span>
                {language === 'ar'
                  ? 'يعمل التطبيق بدون الحاجة لإنترنت للتصفح السريع ويحفظ استهلاك البيانات.'
                  : 'Works offline with instant launch and saves mobile data.'}
              </span>
            </div>

            <button
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#095c5c] text-white font-bold text-xs hover:bg-[#063f3f] transition-all cursor-pointer shadow-xs"
            >
              {language === 'ar' ? 'حسناً، فهمت' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PWAInstallButton;
