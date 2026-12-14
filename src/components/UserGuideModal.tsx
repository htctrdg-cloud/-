import {
  AnimatePresence,
  MotionConfig,
  motion,
} from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  FileText,
  Radio,
  SatelliteDish,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useState } from 'react';

interface UserGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const DEMO_CITIES = [
  { name: 'صنعاء', elevation: 51, azimuth: 237, skew: 35, rotateDish: -39 },
  { name: 'عدن', elevation: 47, azimuth: 245, skew: 37, rotateDish: -43 },
  { name: 'المكلا', elevation: 55, azimuth: 253, skew: 32, rotateDish: -35 },
] as const;

const DEMO_MODES = [
  {
    key: 'wifi',
    label: 'دونجل WiFi',
    port: '192.168.1.1 : 20000',
    quality: 0.82,
    strength: 0.88,
    detail: 'يتصل الجوال بشبكة الرسيفر المحلية لعرض الإشارة على الشاشة',
  },
  {
    key: 'hdmi',
    label: 'HDMI Capture',
    port: 'OTG UVC 1080p',
    quality: 0.86,
    strength: 0.91,
    detail: 'تظهر شاشة الرسيفر ومؤشر الإشارة مباشرة على التلفون عبر OTG',
  },
  {
    key: 'rs232',
    label: 'كابل RS232',
    port: '115200 bps Serial',
    quality: 0.9,
    strength: 0.94,
    detail: 'قراءة أرقام القوة والجودة وC/N بدقة فورية بدون تأخير',
  },
] as const;

function ConceptAnimation() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 text-white border border-slate-800 overflow-hidden">
      <svg
        viewBox="0 0 360 150"
        className="w-full h-36"
        role="img"
        aria-label="رسم متحرك يوضح انتقال الإشارة من الصحن إلى الرسيفر ثم الهاتف"
      >
        {/* Connection paths */}
        <path
          d="M 62 72 L 155 72"
          stroke="#1E293B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 205 72 L 298 72"
          stroke="#1E293B"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Animated signal flow packets (compositor transform only) */}
        <motion.circle
          r="5"
          cy="72"
          fill="#2DD4BF"
          animate={{ cx: [68, 152], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          r="5"
          cy="72"
          fill="#F59E0B"
          animate={{ cx: [210, 294], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.5,
            delay: 0.75,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Node 1: Dish */}
        <g transform="translate(24, 40)">
          <rect
            width="52"
            height="64"
            rx="14"
            fill="#0F766E"
            fillOpacity="0.25"
            stroke="#14B8A6"
            strokeWidth="1.5"
          />
          <path
            d="M 16 24 C 16 36 26 44 36 44 L 18 20 Z"
            fill="#FFFFFF"
            fillOpacity="0.25"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="20" r="3.5" fill="#F59E0B" />
          <text
            x="26"
            y="80"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11"
            fontWeight="600"
          >
            الصحن
          </text>
        </g>

        {/* Node 2: Receiver (Tuner) */}
        <g transform="translate(148, 40)">
          <motion.rect
            width="64"
            height="64"
            rx="14"
            fill="#0F766E"
            stroke="#2DD4BF"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '32px 32px' }}
          />
          <rect x="12" y="25" width="40" height="14" rx="4" fill="#042F2E" />
          <text
            x="32"
            y="35"
            textAnchor="middle"
            fill="#5EEAD4"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            TUNER
          </text>
          <text
            x="32"
            y="80"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11"
            fontWeight="600"
          >
            الرسيفر
          </text>
        </g>

        {/* Node 3: Phone (Screen) */}
        <g transform="translate(284, 34)">
          <rect
            width="50"
            height="76"
            rx="12"
            fill="#1E293B"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <rect x="7" y="10" width="36" height="52" rx="6" fill="#0F172A" />
          <motion.rect
            x="11"
            y="28"
            width="28"
            height="7"
            rx="3"
            fill="#10B981"
            animate={{ scaleX: [0.55, 0.95, 0.85] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '11px 31px' }}
          />
          <text
            x="25"
            y="22"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            86%
          </text>
          <text
            x="25"
            y="92"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11"
            fontWeight="600"
          >
            تلفونك
          </text>
        </g>
      </svg>

      <div className="mt-2 pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
        <span>إشارة مباشرة بدون قطعة فحص خارجية</span>
        <span className="font-mono text-teal-400 tabular-nums">OFFLINE READY</span>
      </div>
    </div>
  );
}

function AnglesAnimation() {
  const [cityIdx, setCityIdx] = useState(0);
  const active = DEMO_CITIES[cityIdx];

  return (
    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-slate-400">جرّب تبديل المدينة:</span>
        <div className="flex items-center gap-1.5">
          {DEMO_CITIES.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setCityIdx(i)}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                cityIdx === i
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3 items-center">
        <div className="col-span-5 flex justify-center">
          <svg viewBox="0 0 120 110" className="w-28 h-24">
            <line
              x1="20"
              y1="96"
              x2="100"
              y2="96"
              stroke="#334155"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 54 96 L 60 66 L 66 96"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.g
              animate={{ rotate: active.rotateDish }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              style={{ transformOrigin: '60px 64px' }}
            >
              <path
                d="M 32 46 C 32 68 88 68 88 46 Z"
                fill="#14B8A6"
                fillOpacity="0.28"
                stroke="#2DD4BF"
                strokeWidth="2.5"
              />
              <line
                x1="60"
                y1="56"
                x2="60"
                y2="24"
                stroke="#E2E8F0"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="60" cy="22" r="4.5" fill="#F59E0B" />
            </motion.g>
          </svg>
        </div>

        <div className="col-span-7 grid grid-cols-3 gap-2 text-center">
          <div className="bg-slate-800/80 rounded-xl p-2.5">
            <p className="text-[10px] text-slate-400">الرفع</p>
            <motion.p
              key={`el-${active.name}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="text-base font-bold font-mono text-teal-400 tabular-nums mt-0.5"
            >
              {active.elevation}°
            </motion.p>
          </div>
          <div className="bg-slate-800/80 rounded-xl p-2.5">
            <p className="text-[10px] text-slate-400">الاتجاه</p>
            <motion.p
              key={`az-${active.name}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="text-base font-bold font-mono text-sky-400 tabular-nums mt-0.5"
            >
              {active.azimuth}°
            </motion.p>
          </div>
          <div className="bg-slate-800/80 rounded-xl p-2.5">
            <p className="text-[10px] text-slate-400">اللاقط</p>
            <motion.p
              key={`sk-${active.name}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="text-base font-bold font-mono text-amber-400 tabular-nums mt-0.5"
            >
              +{active.skew}°
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectAnimation() {
  const [modeIdx, setModeIdx] = useState(0);
  const mode = DEMO_MODES[modeIdx];

  return (
    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 space-y-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {DEMO_MODES.map((m, i) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setModeIdx(i)}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              modeIdx === i
                ? 'bg-teal-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-800/70 rounded-xl p-3 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-teal-300 tabular-nums">{mode.port}</span>
          <span className="font-mono font-bold text-emerald-400">LOCKED</span>
        </div>

        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>القوة Strength</span>
              <span className="font-mono tabular-nums">
                {Math.round(mode.strength * 100)}%
              </span>
            </div>
            <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-sky-400 rounded-full origin-right"
                initial={false}
                animate={{ scaleX: mode.strength }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
              <span>الجودة Quality</span>
              <span className="font-mono tabular-nums">
                {Math.round(mode.quality * 100)}%
              </span>
            </div>
            <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-400 rounded-full origin-right"
                initial={false}
                animate={{ scaleX: mode.quality }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 pt-1">{mode.detail}</p>
      </div>
    </div>
  );
}

function FreqDiagnoseAnimation() {
  const [fixed, setFixed] = useState(false);

  return (
    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-slate-300">محاكاة تشخيص عطل التقطيع:</span>
        <button
          type="button"
          onClick={() => setFixed((f) => !f)}
          className={`min-h-[34px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
            fixed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
          }`}
        >
          {fixed ? 'عرض حالة العطل' : 'تطبيق الحل الميداني'}
        </button>
      </div>

      <div className="bg-slate-800/80 rounded-xl p-3 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-200 font-medium">
            {fixed
              ? 'بعد ضبط زاوية LNB وفحص صامولة F-Connector'
              : 'العطل: الإشارة تروح وتقطع (جودة متذبذبة)'}
          </span>
          <span
            className={`font-mono font-bold ${
              fixed ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {fixed ? '88% LOCKED' : '38% UNSTABLE'}
          </span>
        </div>

        <div className="h-3 bg-slate-950 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full origin-right ${
              fixed ? 'bg-emerald-400' : 'bg-amber-500'
            }`}
            animate={
              fixed
                ? { scaleX: 0.88 }
                : { scaleX: [0.22, 0.45, 0.18, 0.38] }
            }
            transition={
              fixed
                ? { duration: 0.4, ease: EASE_OUT }
                : { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </div>

        <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-300 border-t border-slate-700/70">
          <span>أقوى تردد ضبط 2026:</span>
          <span className="font-mono text-teal-300 tabular-nums">
            11938 V 27500
          </span>
        </div>
      </div>
    </div>
  );
}

function InvoiceAnimation() {
  return (
    <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">فاتورة عمل — فني اليمن</span>
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-emerald-700 font-semibold flex items-center gap-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            ضمان 3 أشهر
          </motion.span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <span>الزبون: سعيد الحداد</span>
          <span className="font-mono tabular-nums text-left">صنعاء · نايل سات 7W</span>
          <span>العمل: تركيب وضبط صحن</span>
          <span className="font-mono font-bold text-teal-800 tabular-nums text-left">
            3,000 ريال
          </span>
        </div>
        <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          بضغطة واحدة تُنسخ الفاتورة كاملة جاهزة للإرسال على واتساب الزبون.
        </p>
      </motion.div>
    </div>
  );
}

function InstallAnimation() {
  return (
    <div className="bg-slate-900 rounded-2xl p-4 text-white border border-slate-800 flex items-center justify-center gap-6">
      <div className="w-32 h-36 rounded-2xl bg-slate-800 border-2 border-slate-600 p-2.5 flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-6 rounded-md bg-slate-700" />
          <div className="h-6 rounded-md bg-slate-700" />
          <div className="h-6 rounded-md bg-slate-700" />
          <div className="h-6 rounded-md bg-slate-700" />
          <motion.div
            animate={{ scale: [0.75, 1.08, 1], opacity: [0.4, 1, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: EASE_OUT }}
            className="h-6 rounded-md bg-teal-600 border border-teal-300 flex items-center justify-center"
          >
            <SatelliteDish className="w-3.5 h-3.5 text-white" />
          </motion.div>
          <div className="h-6 rounded-md bg-slate-700" />
        </div>
        <div className="text-center text-[10px] text-teal-300 font-semibold">
          أيقونة فني اليمن
        </div>
      </div>

      <div className="space-y-2 text-xs text-slate-200 max-w-[190px]">
        <p className="font-bold text-white">يعمل كتطبيق مستقل أوفلاين</p>
        <p className="text-slate-300 leading-relaxed">
          بعد تثبيت الأيقونة على شاشة الجوال تفتح جميع حاسبات الزوايا والترددات والزباين بدون إنترنت.
        </p>
      </div>
    </div>
  );
}

const GUIDE_CHAPTERS = [
  {
    id: 'concept',
    num: '01',
    title: 'الفكرة الأساسية: الرسيفر هو التيونر',
    subtitle: 'استبدل أجهزة الفحص الغالية بهاتفك ورسيفر الزبون',
    icon: SatelliteDish,
    Animation: ConceptAnimation,
    steps: [
      'يعتمد التطبيق على تحويل هاتفك إلى شاشة قراءة ذكية بينما يقوم رسيفر الزبون بدور جهاز استقبال الإشارة (Tuner).',
      'لا تحتاج لشراء جهاز Satfinder منفصل؛ يكفي توصيل الرسيفر بالهاتف بإحدى الطرق الثلاث أوفلاين.',
      'جميع الزوايا والترددات وسجل الزباين محفوظة محلياً على جهازك وتعمل في الأرياف والمناطق بدون شبكة.',
    ],
  },
  {
    id: 'angles',
    num: '02',
    title: 'حاسبة زوايا الصحن لمدن اليمن',
    subtitle: 'زوايا فلكية دقيقة لـ 10 مدن يمنية و4 أقمار رئيسية',
    icon: Compass,
    Animation: AnglesAnimation,
    steps: [
      'اختر المدينة (صنعاء، عدن، تعز، الحديدة، إب، المكلا، مأرب، ذمار، صعدة، سيئون) والقمر الصناعي المطلوب.',
      'اضبط اتجاه الصحن بالبوصلة (Azimuth)، ثم زاوية الارتفاع (Elevation)، ثم لف اللاقط (LNB Skew).',
      'اضغط على «نسخ التردد» لأخذ أقوى تردد مضمون للضبط وإدخاله في الرسيفر مباشرة.',
    ],
  },
  {
    id: 'connect',
    num: '03',
    title: 'ربط الرسيفر بالتلفون (3 طرق أوفلاين)',
    subtitle: 'WiFi دونجل، HDMI Capture، أو كابل RS232 عبر OTG',
    icon: Radio,
    Animation: ConnectAnimation,
    steps: [
      'دونجل WiFi: اربط الهاتف بنقطة الرسيفر المحلية وأدخل عنوان IP (مثل 192.168.1.1) والمنفذ 20000.',
      'قطعة HDMI Capture: وصّل مخرج HDMI من الرسيفر إلى الهاتف عبر وصلة OTG لمشاهدة شاشة الإشارة مباشرة.',
      'كابل USB إلى RS232: وصّل منفذ السيريال لمراقبة القوة والجودة وC/N وBER لحظياً.',
    ],
  },
  {
    id: 'freqs',
    num: '04',
    title: 'الترددات 2026 وتشخيص الأعطال',
    subtitle: 'ترددات محدثة بضغطة نسخ + حلول ميدانية لأشهر الأعطال',
    icon: SlidersHorizontal,
    Animation: FreqDiagnoseAnimation,
    steps: [
      'في تبويب «الترددات» استعرض القنوات وصفِّ حسب القمر، واضغط على أي بطاقة لنسخ التردد والاستقطاب ومعدل الترميز.',
      'في تبويب «تشخيص» اكتب وصف المشكلة أو اختر أحد الأعطال السريعة (تقطع، مطر، لا توجد إشارة، اختفاء بعض القنوات).',
      'اتبع خطوات الفحص المرتبة (صامولة F، الدايزك، اللاقط، الكيبل، أو الرطوبة) لحل العطل في الميدان بسرعة.',
    ],
  },
  {
    id: 'customers',
    num: '05',
    title: 'سجل الزباين وفاتورة الواتساب',
    subtitle: 'أرشفة أعمالك مع فاتورة جاهزة وضمان 3 أشهر',
    icon: FileText,
    Animation: InvoiceAnimation,
    steps: [
      'من تبويب «الزباين» اضغط «زبون جديد» لتسجيل الاسم، الجوال، المدينة، القمر، مقاس الصحن، السعر، ونوع العمل.',
      'اضغط على بطاقة أي زبون محفوظ لعرض الفاتورة الكاملة مع حساب ضمان 3 أشهر تلقائياً.',
      'اضغط «نسخ للواتساب» وأرسل الفاتورة مباشرة للزبون لحفظ حقك وحق العميل.',
    ],
  },
  {
    id: 'install',
    num: '06',
    title: 'التجربة المجانية والتثبيت على الشاشة',
    subtitle: '15 يوم تجربة مجانية + تثبيت الأيقونة على جوالك',
    icon: Download,
    Animation: InstallAnimation,
    steps: [
      'سجّل اسمك ورقم تلفونك لبدء تجربة مجانية كاملة لمدة 15 يوم، واحفظ معرف جهازك (Device ID).',
      'اضغط على زر «تثبيت الأيقونة» في أعلى الشاشة لإضافة أيقونة فني اليمن إلى شاشة هاتفك الرئيسية.',
      'عند انتهاء التجربة يمكنك نسخ طلب التفعيل من صفحة الحساب والتفعيل أو إدخال كود التفعيل لتجديد 6 أشهر.',
    ],
  },
] as const;

export function UserGuideModal({ isOpen, onClose }: UserGuideModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  if (!isOpen) return null;

  const chapter = GUIDE_CHAPTERS[chapterIndex];
  const ChapterIcon = chapter.icon;
  const AnimationPreview = chapter.Animation;

  const goTo = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= GUIDE_CHAPTERS.length) return;
    setDirection(nextIdx > chapterIndex ? 1 : -1);
    setChapterIndex(nextIdx);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="دليل المستخدم التفاعلي"
        className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="bg-white w-full md:max-w-3xl rounded-t-3xl md:rounded-3xl border border-slate-200 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-teal-700" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base md:text-lg font-bold text-slate-900 truncate">
                  دليل استخدام تطبيق فني اليمن
                </h2>
                <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span>الفصل {chapter.num} من 0{GUIDE_CHAPTERS.length}</span>
                  <span aria-hidden="true">·</span>
                  <span>شرح تفاعلي خطوة بخطوة</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق دليل المستخدم"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chapter Navigation Tabs */}
          <div className="px-5 pt-3 pb-2 border-b border-slate-100 overflow-x-auto shrink-0">
            <div className="flex items-center gap-1.5">
              {GUIDE_CHAPTERS.map((item, idx) => {
                const active = idx === chapterIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <span className="font-mono tabular-nums">{item.num}</span>
                    <span>
                      {idx === 0
                        ? 'الفكرة'
                        : idx === 1
                        ? 'الزوايا'
                        : idx === 2
                        ? 'ربط الرسيفر'
                        : idx === 3
                        ? 'الترددات والأعطال'
                        : idx === 4
                        ? 'الزباين'
                        : 'التثبيت'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Body */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, x: direction * -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * 18 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="space-y-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                    <ChapterIcon className="w-5 h-5 text-teal-700" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">{chapter.subtitle}</p>
                  </div>
                </div>

                {/* Live Animated Demonstration */}
                <AnimationPreview />

                {/* Numbered Practical Steps */}
                <div className="space-y-2.5 pt-1">
                  {chapter.steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: i * 0.05,
                        ease: EASE_OUT,
                      }}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <span className="w-6 h-6 rounded-lg bg-teal-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {i + 1}
                      </span>
                      <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              disabled={chapterIndex === 0}
              onClick={() => goTo(chapterIndex - 1)}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
            >
              <ChevronRight className="w-4 h-4" />
              السابق
            </button>

            <div className="hidden sm:flex items-center gap-1.5">
              {GUIDE_CHAPTERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`الانتقال للفصل ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === chapterIndex ? 'w-6 bg-teal-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            {chapterIndex < GUIDE_CHAPTERS.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(chapterIndex + 1)}
                className="min-h-[44px] px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                التالي
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold whitespace-nowrap"
              >
                ابدأ العمل الآن
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
