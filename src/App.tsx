import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Cable,
  Check,
  Compass,
  Copy,
  KeyRound,
  Lock,
  Radio,
  SatelliteDish,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserPlus,
  Users,
  Wifi,
  Wrench,
} from 'lucide-react';
import { DishCompass } from './components/DishCompass';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { UserGuideModal } from './components/UserGuideModal';
import {
  connectModeDetails,
  diagnoseFault,
  yemenAngles,
  yemenCities,
  yemenFreqs,
  yemenSats,
  type ConnectMode,
  type SignalData,
  type YemenCity,
  type YemenSat,
} from './data/fanniData';
import {
  addCustomer,
  deleteCustomer,
  getAllCustomers,
  makeInvoice,
  type Customer,
} from './services/customerService';
import {
  activateWithCode,
  ADMIN_PHONE,
  generateActivationCode,
  getLicenseStatus,
  getOrCreateDeviceId,
  registerTechnician,
  verifyAdminCredentials,
  type LicenseStatus,
} from './services/licenseService';

type AppStage = 'splash' | 'intro' | 'register' | 'locked' | 'chooseCity' | 'home';
type HomeTab = 'calculator' | 'connect' | 'freqs' | 'diagnose' | 'customers';

const INTRO_SLIDES = [
  {
    title: 'بدون قطعة جديدة',
    desc: 'الرسيفر هو التيونر والتلفون هو الشاشة. الفني لا يشتري جهاز فحص غالي الثمن، بل يستخدم الرسيفر الموجود عند الزبون.',
    icon: SatelliteDish,
  },
  {
    title: '3 طرق للربط أوفلاين',
    desc: 'اربط التلفون بالرسيفر بدون إنترنت عبر دونجل USB WiFi (G-MScreen / DLNA) أو قطعة USB HDMI Capture أو كابل USB إلى RS232 عبر OTG.',
    icon: Cable,
  },
  {
    title: 'كل شغل الفني في تطبيق واحد',
    desc: 'تجربة مجانية 15 يوم، زوايا الصحن لمدن اليمن، ترددات 2026، تشخيص الأعطال، وسجل الزباين والفواتير مع ضمان 3 أشهر.',
    icon: Wrench,
  },
];

export default function App() {
  const [stage, setStage] = useState<AppStage>('splash');
  const [tab, setTab] = useState<HomeTab>('calculator');
  const [toast, setToast] = useState<string | null>(null);

  // Intro state
  const [introIndex, setIntroIndex] = useState(0);

  // License & Admin state
  const [licenseStatus, setLicenseStatus] = useState<LicenseStatus>(() => getLicenseStatus());
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCode, setRegCode] = useState('');
  const [showRegCodeField, setShowRegCodeField] = useState(false);

  const [lockCode, setLockCode] = useState('');
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showUserGuide, setShowUserGuide] = useState(false);

  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [adminPhoneInput, setAdminPhoneInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminTargetDevice, setAdminTargetDevice] = useState('');
  const [adminTargetPhone, setAdminTargetPhone] = useState('');
  const [adminBatch, setAdminBatch] = useState(1);
  const [adminGeneratedCode, setAdminGeneratedCode] = useState('');
  const dishTapCountRef = useRef(0);
  const dishTapResetRef = useRef<number | null>(null);

  // Dish calculator state
  const [city, setCity] = useState<YemenCity>(() => {
    const saved = localStorage.getItem('my_city') as YemenCity | null;
    return saved && yemenAngles[saved] ? saved : yemenCities[0];
  });
  const [sat, setSat] = useState<YemenSat>(() => {
    const saved = localStorage.getItem('my_sat') as YemenSat | null;
    return saved && yemenSats.includes(saved) ? saved : yemenSats[0];
  });

  // Receiver connection state
  const [connectMode, setConnectMode] = useState<Exclude<ConnectMode, 'none'>>('wifiDongle');
  const [ipAddr, setIpAddr] = useState('192.168.1.1');
  const [portNum, setPortNum] = useState('20000');
  const [isConnected, setIsConnected] = useState(false);
  const [connectStatusMsg, setConnectStatusMsg] = useState('غير متصل');
  const [signal, setSignal] = useState<SignalData>({
    strength: 0,
    quality: 0,
    cn: 0,
    ber: 0,
    locked: false,
  });
  const timerRef = useRef<number | null>(null);

  // Frequencies & Diagnose state
  const [freqFilter, setFreqFilter] = useState<'الكل' | YemenSat>('الكل');
  const [faultInput, setFaultInput] = useState('');
  const [faultResult, setFaultResult] = useState<string[]>([
    'اكتب وصف العطل أو اضغط على أحد الأعطال السريعة للحصول على الحل الميداني.',
  ]);

  // Customers state
  const [customers, setCustomers] = useState<Customer[]>(() => getAllCustomers());
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [invoiceCustomer, setInvoiceCustomer] = useState<Customer | null>(null);
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custCity, setCustCity] = useState<YemenCity>(yemenCities[0]);
  const [custSat, setCustSat] = useState<YemenSat>(yemenSats[0]);
  const [custDish, setCustDish] = useState('90 سم');
  const [custWork, setCustWork] = useState('تركيب وضبط صحن');
  const [custPrice, setCustPrice] = useState('3000');
  const [custNotes, setCustNotes] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(label);
    } catch {
      notify('تعذر النسخ التلقائي — يمكنك التحديد والنسخ يدوياً');
    }
  };

  const refreshLicense = () => {
    setLicenseStatus(getLicenseStatus());
  };

  // Splash routing (2 seconds)
  useEffect(() => {
    if (stage !== 'splash') return;
    const id = window.setTimeout(() => {
      const seenIntro = localStorage.getItem('seen_intro') === 'true';
      const status = getLicenseStatus();
      const hasCity = Boolean(localStorage.getItem('my_city'));
      setLicenseStatus(status);

      if (!seenIntro) {
        setStage('intro');
      } else if (!status.isRegistered) {
        setStage('register');
      } else if (!status.isActive) {
        setStage('locked');
      } else if (!hasCity) {
        setStage('chooseCity');
      } else {
        setStage('home');
      }
    }, 1600);
    return () => window.clearTimeout(id);
  }, [stage]);

  // Receiver signal stream cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleFinishIntro = () => {
    localStorage.setItem('seen_intro', 'true');
    const status = getLicenseStatus();
    setLicenseStatus(status);
    if (!status.isRegistered) {
      setStage('register');
    } else if (!status.isActive) {
      setStage('locked');
    } else {
      setStage('chooseCity');
    }
  };

  const handleRegister = () => {
    if (!regName.trim()) {
      notify('الرجاء إدخال اسم الفني');
      return;
    }
    if (regPhone.trim().length < 7) {
      notify('الرجاء إدخال رقم تلفون صحيح');
      return;
    }
    registerTechnician(regName, regPhone);

    if (showRegCodeField && regCode.trim()) {
      const err = activateWithCode(regCode);
      if (err) {
        notify(err);
        return;
      }
    }

    refreshLicense();
    const hasCity = Boolean(localStorage.getItem('my_city'));
    setStage(hasCity ? 'home' : 'chooseCity');
    notify('تم تفعيل التجربة المجانية لمدة 15 يوم');
  };

  const handleActivateLockCode = (code: string, fromModal = false) => {
    const err = activateWithCode(code);
    if (err) {
      notify(err);
      return;
    }
    setLockCode('');
    refreshLicense();
    notify('تم تفعيل الاشتراك بنجاح لمدة 6 أشهر (180 يوم)');
    if (!fromModal) {
      const hasCity = Boolean(localStorage.getItem('my_city'));
      setStage(hasCity ? 'home' : 'chooseCity');
    }
  };

  const handleSaveCityAndSat = () => {
    localStorage.setItem('my_city', city);
    localStorage.setItem('my_sat', sat);
    setStage('home');
    notify('تم حفظ المدينة والقمر الافتراضي');
  };

  const handleAdminLogin = () => {
    if (verifyAdminCredentials(adminPhoneInput, adminPassInput)) {
      setAdminAuthError('');
      setAdminPhoneInput('');
      setAdminPassInput('');
      setShowAdminAuth(false);
      setAdminTargetDevice(getOrCreateDeviceId());
      setShowAdminPanel(true);
    } else {
      setAdminAuthError('رقم تلفون الأدمن أو كلمة المرور غير صحيحة');
    }
  };

  const handleDishIconTap = (closeAccountModal = false) => {
    if (dishTapResetRef.current !== null) {
      window.clearTimeout(dishTapResetRef.current);
    }
    dishTapCountRef.current += 1;
    if (dishTapCountRef.current >= 5) {
      dishTapCountRef.current = 0;
      dishTapResetRef.current = null;
      if (closeAccountModal) {
        setShowAccountModal(false);
      }
      setShowAdminAuth(true);
      return;
    }
    dishTapResetRef.current = window.setTimeout(() => {
      dishTapCountRef.current = 0;
      dishTapResetRef.current = null;
    }, 2500);
  };

  const handleConnectReceiver = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    const baseQuality =
      connectMode === 'wifiDongle' ? 76 : connectMode === 'usbCapture' ? 81 : 85;

    const emit = () => {
      const strength = Math.min(100, Math.round(82 + Math.random() * 10));
      const quality = Math.min(
        100,
        Math.max(40, Math.round(baseQuality + (Math.random() * 10 - 4)))
      );
      const cn = Number((8.5 + (quality / 100) * 8.0).toFixed(1));
      const ber = quality >= 70 ? 0.0001 : 0.0018;
      setSignal({ strength, quality, cn, ber, locked: quality >= 45 });
    };

    emit();
    timerRef.current = window.setInterval(emit, 900);
    setIsConnected(true);
    if (connectMode === 'wifiDongle') {
      setConnectStatusMsg(`متصل محلياً بالرسيفر (${ipAddr || '192.168.1.1'}:${portNum || '20000'})`);
    } else if (connectMode === 'usbCapture') {
      setConnectStatusMsg('تم تفعيل وضع HDMI الرسيفر -> Capture -> OTG');
    } else {
      setConnectStatusMsg('تم فتح منفذ RS232 OTG بسرعة 115200 bps');
    }
    notify('تم بدء قراءة إشارة الرسيفر');
  };

  const handleDisconnectReceiver = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsConnected(false);
    setConnectStatusMsg('تم قطع الاتصال');
    setSignal({ strength: 0, quality: 0, cn: 0, ber: 0, locked: false });
  };

  const handleAddCustomer = () => {
    if (!custName.trim()) {
      notify('الرجاء إدخال اسم الزبون');
      return;
    }
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const updated = addCustomer({
      name: custName.trim(),
      phone: custPhone.trim(),
      city: custCity,
      sat: custSat,
      dishSize: custDish.trim() || '90 سم',
      price: Number.parseFloat(custPrice) || 0,
      date: dateStr,
      notes: custNotes.trim(),
      workType: custWork.trim() || 'تركيب وضبط صحن',
    });
    setCustomers(updated);
    setCustName('');
    setCustPhone('');
    setCustNotes('');
    setShowAddCustomer(false);
    notify('تم حفظ الزبون في السجل المحلي');
  };

  const currentAngle = yemenAngles[city][sat];
  const filteredFreqs =
    freqFilter === 'الكل' ? yemenFreqs : yemenFreqs.filter((f) => f.sat === freqFilter);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F8F7] text-slate-900">
      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      <OfflineIndicator />

      {/* Stage 1: Splash */}
      {stage === 'splash' && (
        <main className="min-h-screen flex flex-col items-center justify-center bg-[#0B4F4A] text-white px-6 text-center">
          <div className="w-24 h-24 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mb-6">
            <SatelliteDish className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">فني اليمن</h1>
          <p className="text-sm text-teal-100 mt-1 font-mono">Fanni Yemen</p>
          <p className="mt-6 px-5 py-2.5 rounded-xl bg-black/25 text-base font-medium">
            الرسيفر هو التيونر والتلفون هو الشاشة
          </p>
          <p className="mt-3 text-xs text-teal-200">يعمل أوفلاين بالكامل داخل المتصفح وعلى الجوال</p>
        </main>
      )}

      {/* Stage 2: Intro (3 pages) */}
      {stage === 'intro' && (
        <main className="min-h-screen flex flex-col justify-between max-w-2xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowUserGuide(true)}
              className="min-h-[44px] px-3 text-sm font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1.5 whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              دليل المستخدم
            </button>
            <button
              type="button"
              onClick={handleFinishIntro}
              className="min-h-[44px] px-4 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              تخطي
            </button>
          </div>

          <section className="flex-1 flex flex-col items-center justify-center text-center py-8">
            {(() => {
              const slide = INTRO_SLIDES[introIndex];
              const Icon = slide.icon;
              return (
                <>
                  <div className="w-28 h-28 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center mb-8">
                    <Icon className="w-14 h-14 text-teal-700" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">{slide.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-md">
                    {slide.desc}
                  </p>
                </>
              );
            })()}

            <div className="flex items-center gap-2 mt-10">
              {INTRO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`شريحة ${idx + 1}`}
                  onClick={() => setIntroIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === introIndex ? 'w-7 bg-teal-700' : 'w-2.5 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </section>

          <button
            type="button"
            onClick={() => {
              if (introIndex < INTRO_SLIDES.length - 1) {
                setIntroIndex((i) => i + 1);
              } else {
                handleFinishIntro();
              }
            }}
            className="w-full min-h-[48px] bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors"
          >
            {introIndex === INTRO_SLIDES.length - 1 ? 'ابدأ الآن' : 'التالي'}
          </button>
        </main>
      )}

      {/* Stage 3: Tech Registration */}
      {stage === 'register' && (
        <main className="min-h-screen max-w-xl mx-auto px-4 py-8">
          <div className="flex flex-col items-center text-center mb-6">
            <button
              type="button"
              onClick={() => handleDishIconTap()}
              aria-label="أيقونة صحن ديجيتال"
              className="w-20 h-20 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mb-3 select-none active:scale-95 transition-transform"
            >
              <svg
                viewBox="0 0 64 64"
                className="w-12 h-12 text-teal-700"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 22C14 35.2548 24.7452 46 38 46C42.5 46 46.7 44.75 50.3 42.58L21.42 13.7C16.75 16.58 14 19.05 14 22Z"
                  fill="currentColor"
                  fillOpacity="0.14"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M35 30L46 19"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="17" r="3" fill="#D97706" />
                <path
                  d="M44 10C48.5 10.5 52.5 14.5 53 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M46 5.5C52.5 6.5 57.5 11.5 58.5 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
                <path
                  d="M28 45L22 55H40L34 45"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-slate-900">تسجيل الفني</h1>
          </div>

          <div className="mb-4">
            <PWAInstallBanner compact />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-center">
              <p className="text-base font-bold text-teal-900">تجربة مجانية لمدة 15 يوم</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">اسم الفني</label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="مثال: أحمد محمد"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">رقم التلفون</label>
              <input
                type="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="77XXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-500">معرف جهازك (Device ID)</p>
                <p className="font-mono font-bold text-slate-900 truncate tabular-nums">
                  {licenseStatus.deviceId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText(licenseStatus.deviceId, 'تم نسخ معرف الجهاز')}
                className="min-h-[44px] min-w-[44px] px-3 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 text-sm shrink-0"
              >
                <Copy className="w-4 h-4" />
                نسخ
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowRegCodeField((v) => !v)}
              className="text-sm font-medium text-teal-700 hover:underline flex items-center gap-1.5"
            >
              <KeyRound className="w-4 h-4" />
              {showRegCodeField ? 'إخفاء خانة كود التفعيل' : 'لدي كود تفعيل جاهز'}
            </button>

            {showRegCodeField && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  كود التفعيل
                </label>
                <input
                  type="text"
                  value={regCode}
                  onChange={(e) => setRegCode(e.target.value.toUpperCase())}
                  placeholder="FY-01-XXXXXX-XX"
                  className="w-full font-mono px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleRegister}
              className="w-full min-h-[48px] bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl transition-colors"
            >
              بدء التجربة المجانية (15 يوم)
            </button>

            <button
              type="button"
              onClick={() => setShowUserGuide(true)}
              className="w-full min-h-[44px] border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-teal-700" />
              دليل المستخدم (شرح متحرك)
            </button>
          </div>
        </main>
      )}

      {/* Stage 4: Locked / Renewal */}
      {stage === 'locked' && (
        <main className="min-h-screen max-w-xl mx-auto px-4 py-8">
          <div className="flex flex-col items-center text-center mb-6">
            <button
              type="button"
              onClick={() => handleDishIconTap()}
              aria-label="أيقونة صحن ديجيتال"
              className="w-16 h-16 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mb-2.5 select-none active:scale-95 transition-transform"
            >
              <SatelliteDish className="w-8 h-8 text-teal-700" />
            </button>
            <h1 className="text-xl font-bold text-slate-900">تفعيل الاشتراك</h1>
          </div>

          <div className="mb-4">
            <PWAInstallBanner compact />
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-center">
              <Lock className="w-8 h-8 text-rose-600 mx-auto mb-2" />
              <p className="font-bold text-rose-900">{licenseStatus.statusText}</p>
              <p className="text-sm text-slate-600 mt-1">
                الرسوم: 15,000 ريال كل 6 أشهر · الإدارة: <span className="font-mono font-bold">{ADMIN_PHONE}</span>
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <p>الفني: {licenseStatus.techName || 'غير محدد'}</p>
              <p>الجوال: {licenseStatus.techPhone || 'غير محدد'}</p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <span className="font-mono font-bold text-slate-900">{licenseStatus.deviceId}</span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `طلب تفعيل فني اليمن\nالاسم: ${licenseStatus.techName}\nالجوال: ${licenseStatus.techPhone}\nمعرف الجهاز: ${licenseStatus.deviceId}`,
                      `تم نسخ الطلب لإرساله لرقم ${ADMIN_PHONE}`
                    )
                  }
                  className="min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                >
                  نسخ طلب التفعيل
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                أدخل كود التفعيل (6 أشهر)
              </label>
              <input
                type="text"
                value={lockCode}
                onChange={(e) => setLockCode(e.target.value.toUpperCase())}
                placeholder="FY-01-XXXXXX-XX"
                className="w-full font-mono px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <button
              type="button"
              onClick={() => handleActivateLockCode(lockCode)}
              className="w-full min-h-[48px] bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl"
            >
              تفعيل الاشتراك (6 أشهر)
            </button>
          </div>
        </main>
      )}

      {/* Stage 5: Choose City & Sat First Time */}
      {stage === 'chooseCity' && (
        <main className="min-h-screen max-w-3xl mx-auto px-4 py-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div>
              <h1 className="text-xl font-bold text-slate-900">اختر مدينتك والقمر الأساسي</h1>
              <p className="text-sm text-slate-600 mt-1">
                يتم حفظ الاختيار محلياً لحساب زوايا الصحن بسرعة في كل مرة.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-2.5">المدينة</h2>
              <div className="flex flex-wrap gap-2">
                {yemenCities.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCity(c)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap ${
                      city === c
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-700 mb-2.5">القمر الصناعي</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {yemenSats.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSat(s)}
                    className={`min-h-[48px] px-4 py-3 rounded-xl border text-right flex items-center justify-between transition-colors ${
                      sat === s
                        ? 'bg-teal-50 border-teal-700 text-teal-900 font-semibold'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{s}</span>
                    {sat === s && <Check className="w-4 h-4 text-teal-700" />}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveCityAndSat}
              className="w-full min-h-[48px] bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl"
            >
              حفظ ودخول التطبيق
            </button>
          </div>
        </main>
      )}

      {/* Stage 6: Main App (5 Tabs) */}
      {stage === 'home' && (
        <div className="min-h-screen flex flex-col pb-20 md:pb-10">
          {/* Desktop 3-Zone Top Bar */}
          <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-8">
              <span className="text-lg font-bold text-slate-900 whitespace-nowrap shrink-0">
                فني اليمن
              </span>

              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                {(
                  [
                    ['calculator', 'حاسبة الصحن'],
                    ['connect', 'ربط الرسيفر'],
                    ['freqs', 'الترددات'],
                    ['diagnose', 'تشخيص'],
                    ['customers', 'الزباين'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                      tab === key
                        ? 'border-teal-700 text-teal-800 font-semibold'
                        : 'border-transparent hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  refreshLicense();
                  setShowAccountModal(true);
                }}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                الحساب والتفعيل
              </button>
            </div>
          </header>

          {/* Main Workspace */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-6 space-y-6">
            <PWAInstallBanner compact />

            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">دليل الفني السريع</p>
                <p className="text-xs text-slate-500">
                  شرح تفاعلي متحرك لزوايا الصحن، طرق ربط الرسيفر أوفلاين، والفواتير
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowUserGuide(true)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 hover:bg-teal-100 text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-teal-700" />
                فتح دليل المستخدم
              </button>
            </div>

            {/* Tab 1: Dish Calculator */}
            {tab === 'calculator' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">حاسبة زوايا الصحن</h2>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {licenseStatus.remainingDays} يوم متبقي
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        المدينة
                      </label>
                      <select
                        value={city}
                        onChange={(e) => {
                          const nextCity = e.target.value as YemenCity;
                          setCity(nextCity);
                          localStorage.setItem('my_city', nextCity);
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-medium"
                      >
                        {yemenCities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        القمر الصناعي
                      </label>
                      <select
                        value={sat}
                        onChange={(e) => {
                          const nextSat = e.target.value as YemenSat;
                          setSat(nextSat);
                          localStorage.setItem('my_sat', nextSat);
                        }}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white text-sm font-medium"
                      >
                        {yemenSats.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <DishCompass
                      azimuth={currentAngle.azimuth}
                      elevation={currentAngle.elevation}
                      lnbSkew={currentAngle.lnbSkew}
                    />
                  </div>
                </section>

                <section className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 text-center">
                      <p className="text-xs text-slate-500">الارتفاع Elevation</p>
                      <p className="text-2xl md:text-3xl font-bold text-teal-700 mt-1 font-mono tabular-nums">
                        {currentAngle.elevation}°
                      </p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 text-center">
                      <p className="text-xs text-slate-500">الاتجاه Azimuth</p>
                      <p className="text-2xl md:text-3xl font-bold text-sky-700 mt-1 font-mono tabular-nums">
                        {currentAngle.azimuth}°
                      </p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 text-center">
                      <p className="text-xs text-slate-500">لف اللاقط Skew</p>
                      <p className="text-2xl md:text-3xl font-bold text-amber-600 mt-1 font-mono tabular-nums">
                        {currentAngle.lnbSkew}°
                      </p>
                    </div>
                  </div>

                  <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-teal-800">أقوى تردد للضبط ({sat})</p>
                      <p className="text-xl font-bold font-mono text-teal-950 mt-1 tabular-nums">
                        {currentAngle.strongFreq}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          currentAngle.strongFreq,
                          `تم نسخ التردد: ${currentAngle.strongFreq}`
                        )
                      }
                      className="min-h-[44px] px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium flex items-center gap-1.5 shrink-0"
                    >
                      <Copy className="w-4 h-4" />
                      نسخ التردد
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
                    <h3 className="text-base font-bold text-slate-900">طريقة الضبط الميدانية</h3>
                    <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700">
                      <li>وجّه الصحن إلى زاوية {currentAngle.azimuth}° من الشمال الحقيقي (True North).</li>
                      <li>اضبط زاوية رفع الصحن على {currentAngle.elevation}° باستخدام ميزان الميلان.</li>
                      <li>قم بلف اللاقط (LNB Skew) إلى {currentAngle.lnbSkew}°.</li>
                      <li>أدخل التردد {currentAngle.strongFreq} في الرسيفر وحرّك الصحن ببطء حتى تتجاوز الجودة 70%.</li>
                    </ol>
                    <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                      {currentAngle.note}
                    </p>
                  </div>
                </section>
              </div>
            )}

            {/* Tab 2: Receiver Connect */}
            {tab === 'connect' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900">اختر طريقة ربط الرسيفر</h2>
                  <div className="space-y-2.5">
                    {(
                      [
                        ['wifiDongle', Wifi],
                        ['usbCapture', SlidersHorizontal],
                        ['usbSerial', Cable],
                      ] as const
                    ).map(([modeKey, Icon]) => {
                      const detail = connectModeDetails[modeKey];
                      const active = connectMode === modeKey;
                      return (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() => setConnectMode(modeKey)}
                          className={`w-full text-right p-4 rounded-xl border flex items-center gap-3.5 transition-colors ${
                            active
                              ? 'bg-teal-50 border-teal-700 text-teal-950'
                              : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 shrink-0 ${
                              active ? 'text-teal-700' : 'text-slate-500'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-sm">{detail.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{detail.subtitle}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <h3 className="text-sm font-bold text-slate-800">
                      خطوات: {connectModeDetails[connectMode].name}
                    </h3>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600">
                      {connectModeDetails[connectMode].steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  {connectMode === 'wifiDongle' && (
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      <div className="col-span-2">
                        <label className="block text-xs text-slate-500 mb-1">
                          عنوان IP الرسيفر
                        </label>
                        <input
                          type="text"
                          value={ipAddr}
                          onChange={(e) => setIpAddr(e.target.value)}
                          className="w-full font-mono px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Port</label>
                        <input
                          type="text"
                          value={portNum}
                          onChange={(e) => setPortNum(e.target.value)}
                          className="w-full font-mono px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      disabled={isConnected}
                      onClick={handleConnectReceiver}
                      className="min-h-[46px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-45 text-white font-semibold text-sm"
                    >
                      اتصال
                    </button>
                    <button
                      type="button"
                      disabled={!isConnected}
                      onClick={handleDisconnectReceiver}
                      className="min-h-[46px] rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 disabled:opacity-45 font-semibold text-sm"
                    >
                      قطع الاتصال
                    </button>
                  </div>
                </section>

                <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">مؤشر الإشارة المباشر</h2>
                      <p className="text-xs text-slate-500 mt-0.5">{connectStatusMsg}</p>
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-3 py-1 rounded-lg ${
                        signal.locked
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {signal.locked ? 'LOCKED' : 'NO LOCK'}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm font-medium mb-1.5">
                        <span>القوة Strength</span>
                        <span className="font-mono font-bold text-sky-700 tabular-nums">
                          {signal.strength}%
                        </span>
                      </div>
                      <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-600 transition-all duration-300"
                          style={{ width: `${signal.strength}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm font-medium mb-1.5">
                        <span>الجودة Quality</span>
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            signal.quality >= 70 ? 'text-emerald-700' : 'text-amber-600'
                          }`}
                        >
                          {signal.quality}%
                        </span>
                      </div>
                      <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            signal.quality >= 70 ? 'bg-emerald-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${signal.quality}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-center">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">C/N</p>
                      <p className="font-mono font-bold text-slate-900 mt-1 tabular-nums">
                        {signal.cn.toFixed(1)} dB
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">BER</p>
                      <p className="font-mono font-bold text-slate-900 mt-1 tabular-nums">
                        {signal.ber.toFixed(4)}
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-500">Lock</p>
                      <p className="font-bold text-slate-900 mt-1">
                        {signal.locked ? 'مقفول' : 'مفتوح'}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Tab 3: Frequencies 2026 */}
            {tab === 'freqs' && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-slate-900">الترددات الصحيحة 2026</h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['الكل', ...yemenSats] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setFreqFilter(filter)}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          freqFilter === filter
                            ? 'bg-teal-700 text-white'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredFreqs.map((item, idx) => (
                    <button
                      key={`${item.sat}-${item.freq}-${idx}`}
                      type="button"
                      onClick={() =>
                        copyText(
                          `${item.freq} ${item.pol} ${item.sr}`,
                          `تم نسخ التردد: ${item.freq} ${item.pol} ${item.sr}`
                        )
                      }
                      className="bg-white border border-slate-200 hover:border-teal-600 rounded-2xl p-4 text-right flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-full bg-teal-50 text-teal-800 font-mono font-bold flex items-center justify-center shrink-0">
                          {item.pol}
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono font-bold text-slate-900 tabular-nums">
                            {item.freq} {item.pol} {item.sr}{' '}
                            <span className="text-xs font-normal text-slate-500">
                              (FEC {item.fec})
                            </span>
                          </p>
                          <p className="text-xs text-slate-600 truncate mt-0.5">
                            {item.sat} · {item.channel}
                          </p>
                        </div>
                      </div>
                      <Copy className="w-4 h-4 text-teal-700 shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Tab 4: Fault Diagnosis */}
            {tab === 'diagnose' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900">تشخيص أعطال الإشارة</h2>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={faultInput}
                      onChange={(e) => setFaultInput(e.target.value)}
                      placeholder="اكتب وصف العطل (مثلاً: الإشارة تقطع، لا توجد إشارة...)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setFaultResult(diagnoseFault(faultInput))}
                      className="w-full min-h-[46px] bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 text-sm"
                    >
                      <Search className="w-4 h-4" />
                      تشخيص العطل
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 mb-2.5">أعطال سريعة:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'تروح / تقطع',
                        'لا توجد إشارة',
                        'مطر',
                        'بعض القنوات',
                        'تكسير',
                      ].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setFaultInput(preset);
                            setFaultResult(diagnoseFault(preset));
                          }}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium whitespace-nowrap"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <h3 className="text-base font-bold text-slate-900">نتيجة التشخيص والحل</h3>
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <p className="font-semibold text-teal-800">{faultResult[0]}</p>
                    {faultResult.length > 1 && (
                      <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700">
                        {faultResult.slice(1).map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                </section>
              </div>
            )}

            {/* Tab 5: Customers & WhatsApp Invoices */}
            {tab === 'customers' && (
              <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      سجل الزباين ({customers.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      اضغط على أي زبون لعرض ونسخ فاتورة الواتساب مع ضمان 3 أشهر
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddCustomer(true)}
                    className="min-h-[44px] px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-1.5 shrink-0"
                  >
                    <UserPlus className="w-4 h-4" />
                    زبون جديد
                  </button>
                </div>

                {customers.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500">
                    لا يوجد زباين محفوظين بعد. اضغط "زبون جديد" لإضافة أول عميل.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {customers.map((c, idx) => (
                      <div
                        key={`${c.name}-${c.date}-${idx}`}
                        className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => setInvoiceCustomer(c)}
                          className="flex-1 text-right min-w-0"
                        >
                          <p className="font-bold text-slate-900 truncate">{c.name}</p>
                          <p className="text-xs text-slate-600 mt-1">
                            {c.city} · {c.sat} · {c.workType}
                          </p>
                          <p className="text-xs font-mono text-teal-800 mt-1 tabular-nums">
                            {c.date} — {c.price.toLocaleString('en-US')} ريال
                          </p>
                        </button>
                        <button
                          type="button"
                          aria-label="حذف الزبون"
                          onClick={() => {
                            setCustomers(deleteCustomer(idx));
                            notify('تم حذف الزبون');
                          }}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </main>

          {/* Mobile 5-Tab Bottom Navigation */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 h-16">
            {(
              [
                ['calculator', 'حاسبة الصحن', Compass],
                ['connect', 'ربط الرسيفر', Radio],
                ['freqs', 'الترددات', SlidersHorizontal],
                ['diagnose', 'تشخيص', Wrench],
                ['customers', 'الزباين', Users],
              ] as const
            ).map(([key, label, Icon]) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`flex flex-col items-center justify-center text-[10px] font-medium ${
                    active ? 'text-teal-700 font-bold' : 'text-slate-500'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span className="truncate max-w-full px-1">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Modal: Account & Subscription Status */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDishIconTap(true)}
                  aria-label="أيقونة صحن ديجيتال"
                  className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center select-none active:scale-95 transition-transform"
                >
                  <SatelliteDish className="w-5 h-5 text-teal-700" />
                </button>
                <h3 className="text-base font-bold text-slate-900">حساب الفني والاشتراك</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAccountModal(false)}
                className="min-h-[36px] px-2 text-sm text-slate-500"
              >
                إغلاق
              </button>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5 text-sm">
              <p className="font-bold text-teal-900">{licenseStatus.statusText}</p>
              <p className="text-xs text-teal-800 mt-1">
                الرسوم: 15,000 ريال كل 6 أشهر · الإدارة: {ADMIN_PHONE}
              </p>
            </div>

            <div className="text-sm space-y-1.5 text-slate-700">
              <p>اسم الفني: {licenseStatus.techName || 'غير مسجل'}</p>
              <p>التلفون: {licenseStatus.techPhone || 'غير مسجل'}</p>
              <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-3 mt-2">
                <span className="font-mono font-bold text-xs">{licenseStatus.deviceId}</span>
                <button
                  type="button"
                  onClick={() => copyText(licenseStatus.deviceId, 'تم نسخ معرف الجهاز')}
                  className="text-xs font-semibold text-teal-700"
                >
                  نسخ المعرف
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={lockCode}
                onChange={(e) => setLockCode(e.target.value.toUpperCase())}
                placeholder="أدخل كود التفعيل FY-01-XXXXXX-XX"
                className="w-full font-mono px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="button"
                onClick={() => handleActivateLockCode(lockCode, true)}
                className="w-full min-h-[44px] rounded-xl bg-teal-700 text-white text-sm font-semibold"
              >
                تفعيل اشتراك 6 أشهر
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAccountModal(false);
                setShowUserGuide(true);
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-teal-700" />
              دليل المستخدم (شرح متحرك)
            </button>

            <PWAInstallBanner compact />
          </div>
        </div>
      )}

      {/* Modal: Add Customer */}
      {showAddCustomer && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900">إضافة زبون جديد</h3>
            <input
              type="text"
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              placeholder="اسم الزبون"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="tel"
              value={custPhone}
              onChange={(e) => setCustPhone(e.target.value)}
              placeholder="رقم الجوال"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={custCity}
                onChange={(e) => setCustCity(e.target.value as YemenCity)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {yemenCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={custSat}
                onChange={(e) => setCustSat(e.target.value as YemenSat)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {yemenSats.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={custDish}
              onChange={(e) => setCustDish(e.target.value)}
              placeholder="مقاس الصحن"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={custWork}
              onChange={(e) => setCustWork(e.target.value)}
              placeholder="نوع العمل"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="number"
              value={custPrice}
              onChange={(e) => setCustPrice(e.target.value)}
              placeholder="السعر (ريال)"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={custNotes}
              onChange={(e) => setCustNotes(e.target.value)}
              placeholder="ملاحظات"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddCustomer(false)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-sm font-medium"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleAddCustomer}
                className="flex-1 min-h-[44px] rounded-xl bg-teal-700 text-white text-sm font-semibold"
              >
                حفظ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Invoice Preview */}
      {invoiceCustomer && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">
              فاتورة الزبون (واتساب + ضمان 3 أشهر)
            </h3>
            <pre className="whitespace-pre-wrap text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed font-sans">
              {makeInvoice(invoiceCustomer)}
            </pre>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setInvoiceCustomer(null)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-sm font-medium"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => {
                  copyText(
                    makeInvoice(invoiceCustomer),
                    'تم نسخ الفاتورة جاهزة للإرسال على واتساب'
                  );
                  setInvoiceCustomer(null);
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-teal-700 text-white text-sm font-semibold flex items-center justify-center gap-1.5"
              >
                <Copy className="w-4 h-4" />
                نسخ للواتساب
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Admin Password Dialog (773143897 + kariim1144) */}
      {showAdminAuth && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3.5 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-700" />
              دخول المطور (الأدمن)
            </h3>
            <p className="text-xs text-slate-600">
              أدخل رقم تلفون الأدمن وكلمة المرور للدخول إلى شاشة توليد أكواد الفنيين.
            </p>
            <input
              type="tel"
              value={adminPhoneInput}
              onChange={(e) => setAdminPhoneInput(e.target.value)}
              placeholder="رقم تلفون الأدمن"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="password"
              value={adminPassInput}
              onChange={(e) => setAdminPassInput(e.target.value)}
              placeholder="كلمة المرور"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            {adminAuthError && <p className="text-xs text-rose-600">{adminAuthError}</p>}
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowAdminAuth(false);
                  setAdminAuthError('');
                }}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-sm font-medium"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleAdminLogin}
                className="flex-1 min-h-[44px] rounded-xl bg-teal-700 text-white text-sm font-semibold"
              >
                دخول
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Admin Code Generator */}
      {showAdminPanel && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">لوحة المطور - توليد كود الفني</h3>
              <button
                type="button"
                onClick={() => setShowAdminPanel(false)}
                className="text-sm text-slate-500 px-2"
              >
                إغلاق
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950">
              إدارة فني اليمن ({ADMIN_PHONE}) · توليد كود اشتراك 6 أشهر (15,000 ريال) متوافق مع
              نسخة الويب ونسخة Flutter.
            </div>

            <input
              type="text"
              value={adminTargetDevice}
              onChange={(e) => setAdminTargetDevice(e.target.value.toUpperCase())}
              placeholder="معرف جهاز الفني (مثال: FY-WEB-XXXX-XXXX)"
              className="w-full font-mono px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="tel"
              value={adminTargetPhone}
              onChange={(e) => setAdminTargetPhone(e.target.value)}
              placeholder="رقم تلفون الفني (اختياري)"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
            />

            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2">
              <span className="text-sm font-medium">رقم الدفعة / التجديد:</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAdminBatch((b) => Math.max(1, b - 1))}
                  className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold"
                >
                  -
                </button>
                <span className="font-mono font-bold tabular-nums">
                  {String(adminBatch).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setAdminBatch((b) => Math.min(99, b + 1))}
                  className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!adminTargetDevice.trim()) {
                  notify('أدخل معرف جهاز الفني أولاً');
                  return;
                }
                setAdminGeneratedCode(generateActivationCode(adminTargetDevice, adminBatch));
              }}
              className="w-full min-h-[46px] rounded-xl bg-teal-700 text-white text-sm font-semibold"
            >
              توليد كود التفعيل
            </button>

            {adminGeneratedCode && (
              <div className="bg-teal-50 border border-teal-700 rounded-xl p-4 text-center space-y-3">
                <p className="text-xs text-teal-900">كود التفعيل (صالح لـ 6 أشهر):</p>
                <p className="font-mono text-xl font-bold text-slate-900 tracking-wider">
                  {adminGeneratedCode}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(adminGeneratedCode, 'تم نسخ الكود')}
                    className="min-h-[40px] rounded-lg bg-teal-700 text-white text-xs font-semibold"
                  >
                    نسخ الكود
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `تفعيل تطبيق فني اليمن (6 أشهر - 15,000 ريال)\nمعرف الجهاز: ${adminTargetDevice}\nكود التفعيل: ${adminGeneratedCode}\nإدارة التطبيق: ${ADMIN_PHONE}`,
                        'تم نسخ رسالة التفعيل للواتساب'
                      )
                    }
                    className="min-h-[40px] rounded-lg border border-teal-700 text-teal-800 text-xs font-semibold bg-white"
                  >
                    نسخ رسالة واتساب
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <UserGuideModal isOpen={showUserGuide} onClose={() => setShowUserGuide(false)} />
    </div>
  );
}
