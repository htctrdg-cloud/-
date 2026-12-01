import { Download, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallBannerProps {
  compact?: boolean;
}

export function PWAInstallBanner({ compact = false }: PWAInstallBannerProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [minimized, setMinimized] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstallAction = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowGuideModal(true);
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      {minimized ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleInstallAction}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            تثبيت الأيقونة على الشاشة
          </button>
        </div>
      ) : (
        <div
          role="region"
          aria-label="تثبيت التطبيق على الشاشة الرئيسية"
          className={`bg-teal-50 border border-teal-200 rounded-2xl flex items-center justify-between gap-3 ${
            compact ? 'p-3.5' : 'p-4'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="أيقونة فني اليمن"
              className="w-11 h-11 rounded-xl shrink-0 border border-teal-200"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-teal-950 truncate">
                ثبّت تطبيق فني اليمن على شاشة جوالك
              </p>
              <p className="text-xs text-teal-800 mt-0.5 leading-snug">
                لتشغيله كأيقونة مستقلة وبسرعة أوفلاين بدون متصفح
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInstallAction}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Download className="w-4 h-4" />
              {isInstallable ? 'تثبيت الآن' : 'تثبيت الأيقونة'}
            </button>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="تصغير رسالة التثبيت"
              className="min-h-[42px] min-w-[36px] flex items-center justify-center rounded-xl text-teal-800 hover:bg-teal-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showGuideModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/pwa-192x192.png"
                  alt="فني اليمن"
                  className="w-10 h-10 rounded-xl border border-slate-200"
                />
                <h3 className="text-base font-bold text-slate-900">
                  تثبيت الأيقونة على سطح الشاشة
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="إغلاق"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">1.</span>
                  <span>
                    اضغط على زر المشاركة <Share className="inline w-4 h-4 text-teal-700 mx-0.5" />{' '}
                    أسفل متصفح Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">2.</span>
                  <span>اختر «إضافة إلى الصفحة الرئيسية» (Add to Home Screen).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">3.</span>
                  <span>اضغط «إضافة» لتظهر أيقونة فني اليمن مباشرة على شاشة الجوال.</span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">1.</span>
                  <span>
                    اضغط على قائمة المتصفح{' '}
                    <MoreVertical className="inline w-4 h-4 text-teal-700 mx-0.5" /> أعلى الشاشة.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">2.</span>
                  <span>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-teal-700">3.</span>
                  <span>
                    أكد التثبيت لتعمل أيقونة فني اليمن مباشرة مثل أي تطبيق أوفلاين{' '}
                    <Smartphone className="inline w-4 h-4 text-teal-700 mx-0.5" />.
                  </span>
                </li>
              </ol>
            )}

            <div className="flex gap-2">
              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setShowGuideModal(false);
                  }}
                  className="flex-1 min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold"
                >
                  تثبيت مباشر الآن
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
              >
                حسناً
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
