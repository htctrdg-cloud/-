export const yemenCities = [
  'صنعاء',
  'عدن',
  'تعز',
  'الحديدة',
  'إب',
  'حضرموت - المكلا',
  'مأرب',
  'ذمار',
  'صعدة',
  'سيئون',
] as const;

export const yemenSats = [
  'نايل سات 7W',
  'عرب سات 26E',
  'سهيل سات 25.8E',
  'هوت بيرد 13E',
] as const;

export type YemenCity = (typeof yemenCities)[number];
export type YemenSat = (typeof yemenSats)[number];

export interface SatInfo {
  name: YemenSat;
  elevation: number;
  azimuth: number;
  lnbSkew: number;
  strongFreq: string;
  note: string;
}

const defaultNote =
  'الاتجاه محسوب من الشمال الحقيقي (True North). لف اللاقط (LNB Skew) مع عقارب الساعة عند الوقوف أمام الصحن.';

export const yemenAngles: Record<YemenCity, Record<YemenSat, SatInfo>> = {
  'صنعاء': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 29.6,
      azimuth: 258.0,
      lnbSkew: 70.6,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 62.3,
      azimuth: 231.2,
      lnbSkew: 48.7,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 62.1,
      azimuth: 231.5,
      lnbSkew: 49.0,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 50.0,
      azimuth: 246.4,
      lnbSkew: 62.1,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'عدن': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 29.3,
      azimuth: 260.2,
      lnbSkew: 73.9,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 63.3,
      azimuth: 237.3,
      lnbSkew: 55.1,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 63.1,
      azimuth: 237.6,
      lnbSkew: 55.4,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 50.2,
      azimuth: 250.5,
      lnbSkew: 66.8,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'تعز': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 30.2,
      azimuth: 259.2,
      lnbSkew: 72.7,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 63.7,
      azimuth: 234.2,
      lnbSkew: 52.0,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 63.6,
      azimuth: 234.5,
      lnbSkew: 52.3,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 50.9,
      azimuth: 248.7,
      lnbSkew: 64.9,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'الحديدة': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 31.0,
      azimuth: 257.9,
      lnbSkew: 71.0,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 63.8,
      azimuth: 230.0,
      lnbSkew: 47.8,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 63.6,
      azimuth: 230.4,
      lnbSkew: 48.1,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 51.5,
      azimuth: 246.1,
      lnbSkew: 62.1,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'إب': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 29.9,
      azimuth: 259.0,
      lnbSkew: 72.3,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 63.3,
      azimuth: 233.7,
      lnbSkew: 51.4,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 63.2,
      azimuth: 234.0,
      lnbSkew: 51.7,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 50.6,
      azimuth: 248.2,
      lnbSkew: 64.3,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'حضرموت - المكلا': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 24.8,
      azimuth: 260.4,
      lnbSkew: 72.7,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 58.3,
      azimuth: 239.6,
      lnbSkew: 56.6,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 58.2,
      azimuth: 239.8,
      lnbSkew: 56.8,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 45.3,
      azimuth: 251.0,
      lnbSkew: 66.3,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'مأرب': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 28.5,
      azimuth: 258.4,
      lnbSkew: 70.7,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 61.3,
      azimuth: 232.7,
      lnbSkew: 50.1,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 61.1,
      azimuth: 233.0,
      lnbSkew: 50.4,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 48.8,
      azimuth: 247.1,
      lnbSkew: 62.6,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'ذمار': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 29.6,
      azimuth: 258.7,
      lnbSkew: 71.6,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 62.7,
      azimuth: 232.9,
      lnbSkew: 50.6,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 62.5,
      azimuth: 233.3,
      lnbSkew: 50.9,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 50.1,
      azimuth: 247.6,
      lnbSkew: 63.5,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'صعدة': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 29.7,
      azimuth: 256.6,
      lnbSkew: 68.5,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 61.5,
      azimuth: 227.7,
      lnbSkew: 45.0,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 61.3,
      azimuth: 228.0,
      lnbSkew: 45.4,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 49.7,
      azimuth: 243.9,
      lnbSkew: 59.2,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
  'سيئون': {
    'نايل سات 7W': {
      name: 'نايل سات 7W',
      elevation: 24.8,
      azimuth: 259.4,
      lnbSkew: 70.9,
      strongFreq: '11747 V 27500',
      note: defaultNote,
    },
    'عرب سات 26E': {
      name: 'عرب سات 26E',
      elevation: 57.8,
      azimuth: 236.8,
      lnbSkew: 53.5,
      strongFreq: '11230 H 27500',
      note: defaultNote,
    },
    'سهيل سات 25.8E': {
      name: 'سهيل سات 25.8E',
      elevation: 57.6,
      azimuth: 237.0,
      lnbSkew: 53.8,
      strongFreq: '10770 V 27500',
      note: defaultNote,
    },
    'هوت بيرد 13E': {
      name: 'هوت بيرد 13E',
      elevation: 45.1,
      azimuth: 249.1,
      lnbSkew: 63.9,
      strongFreq: '11747 H 27500',
      note: defaultNote,
    },
  },
};

export interface YemenFreq {
  sat: YemenSat;
  freq: string;
  pol: 'H' | 'V';
  sr: string;
  fec: string;
  channel: string;
}

export const yemenFreqs: YemenFreq[] = [
  {
    sat: 'نايل سات 7W',
    freq: '11747',
    pol: 'V',
    sr: '27500',
    fec: '5/6',
    channel: 'أقوى تردد للضبط - العربية',
  },
  {
    sat: 'نايل سات 7W',
    freq: '12341',
    pol: 'H',
    sr: '27500',
    fec: '3/4',
    channel: 'التردد الشبكي الشامل',
  },
  {
    sat: 'نايل سات 7W',
    freq: '12054',
    pol: 'V',
    sr: '27500',
    fec: '5/6',
    channel: 'قنوات المجد',
  },
  {
    sat: 'نايل سات 7W',
    freq: '11938',
    pol: 'V',
    sr: '27500',
    fec: '5/6',
    channel: 'قنوات اليمن',
  },
  {
    sat: 'نايل سات 7W',
    freq: '12149',
    pol: 'H',
    sr: '27500',
    fec: '5/6',
    channel: 'السعودية قرآن',
  },
  {
    sat: 'عرب سات 26E',
    freq: '11230',
    pol: 'H',
    sr: '27500',
    fec: '3/4',
    channel: 'أقوى تردد - السعودية',
  },
  {
    sat: 'عرب سات 26E',
    freq: '12149',
    pol: 'H',
    sr: '27500',
    fec: '5/6',
    channel: 'السعودية الإخبارية',
  },
  {
    sat: 'عرب سات 26E',
    freq: '11938',
    pol: 'V',
    sr: '27500',
    fec: '5/6',
    channel: 'العربية HD',
  },
  {
    sat: 'عرب سات 26E',
    freq: '12284',
    pol: 'V',
    sr: '27500',
    fec: '5/6',
    channel: 'العربية HD بديل',
  },
  {
    sat: 'عرب سات 26E',
    freq: '12169',
    pol: 'H',
    sr: '27500',
    fec: '3/4',
    channel: 'التردد الشبكي',
  },
  {
    sat: 'سهيل سات 25.8E',
    freq: '10770',
    pol: 'V',
    sr: '27500',
    fec: '3/4',
    channel: 'أقوى تردد - beIN',
  },
  {
    sat: 'سهيل سات 25.8E',
    freq: '10810',
    pol: 'H',
    sr: '27500',
    fec: '2/3',
    channel: 'beIN',
  },
  {
    sat: 'هوت بيرد 13E',
    freq: '11747',
    pol: 'H',
    sr: '27500',
    fec: '3/4',
    channel: 'أقوى تردد - العربية HD',
  },
  {
    sat: 'هوت بيرد 13E',
    freq: '10992',
    pol: 'V',
    sr: '27500',
    fec: '3/4',
    channel: 'بديل',
  },
];

export function diagnoseFault(query: string): string[] {
  const text = query.trim();
  if (!text) {
    return ['الرجاء كتابة وصف العطل أو اختيار أحد الأزرار السريعة بالأسفل.'];
  }
  if (text.includes('تروح') || text.includes('تقطع')) {
    return [
      'التشخيص: الإشارة تروح / تقطع',
      'فحص الوصلة (F-Connector) من جهة اللاقط والرسيفر.',
      'قص طرف الكابل المتأكسد وإعادة تقشيره وتركيبه بإحكام.',
      'التأكد من عدم ملامسة الشعيرات النحاسية للسلك الداخلي.',
      'تثبيت مسامير الصحن واللاقط لمنع الاهتزاز مع الرياح.',
    ];
  }
  if (
    text.includes('لا توجد إشارة') ||
    text.includes('لايوجد إشارة') ||
    text.includes('مافي إشارة')
  ) {
    return [
      'التشخيص: لا توجد إشارة',
      'فحص الكابل والتأكد من عدم وجود قطع أو التماس.',
      'فحص الرسيفر (تفعيل تغذية LNB 13V/18V وإعدادات الدايزك DiSEqC).',
      'تجربة تردد قوي مثل 11747 V 27500 للنايل سات.',
      'تحريك الصحن ببطء 1 سم يميناً أو يساراً مع مراقبة الجودة.',
    ];
  }
  if (text.includes('مطر') || text.includes('شتاء') || text.includes('غيم')) {
    return [
      'التشخيص: ضعف الإشارة وقت المطر',
      'استخدام صحن أكبر (90 سم أو أكثر) لزيادة هامش الإشارة.',
      'تغطية اللاقط والوصلات بعازل مطري محكم لمنع تسرب المياه.',
      'رفع جودة الإشارة في الجو الصحو فوق 80%.',
    ];
  }
  if (text.includes('بعض القنوات') || text.includes('ناقصة') || text.includes('اختفت')) {
    return [
      'التشخيص: اختفاء بعض القنوات',
      'مسح التردد القديم الذي توقف من قائمة الترددات.',
      'إضافة التردد الجديد الصحيح من قسم الترددات 2026.',
      'تفعيل البحث الشبكي (Network Search) وفحص قطبية H/V في اللاقط.',
    ];
  }
  if (text.includes('تكسير') || text.includes('تشويش') || text.includes('تقطيع')) {
    return [
      'التشخيص: تكسير في الصورة',
      'تحريك الصحن بدقة مليمترية يميناً ويساراً وأعلى وأسفل.',
      'ضبط زاوية لف اللاقط (LNB Skew) حسب مدينتك.',
      'الاستمرار في الضبط لين توصل الجودة (Quality) فوق 70%.',
    ];
  }
  return [
    'التشخيص العام',
    'تأكد من سلامة الكابل والوصلات من الرسيفر إلى اللاقط.',
    'راجع زوايا مدينتك في حاسبة الصحن واضبط الاتجاه والارتفاع.',
    'اضبط على أقوى تردد للقمر وتابع شريط الجودة حتى يتجاوز 70%.',
  ];
}

export type ConnectMode = 'wifiDongle' | 'usbCapture' | 'usbSerial' | 'none';

export interface SignalData {
  strength: number;
  quality: number;
  cn: number;
  ber: number;
  locked: boolean;
}

export const connectModeDetails: Record<
  Exclude<ConnectMode, 'none'>,
  { name: string; subtitle: string; steps: string[] }
> = {
  wifiDongle: {
    name: 'واي فاي دونجل (شبكة محلية بدون إنترنت)',
    subtitle: 'USB WiFi في الرسيفر + G-MScreen / DLNA',
    steps: [
      'ركّب قطعة USB WiFi في منفذ الرسيفر (لا يلزم إنترنت).',
      'من الرسيفر فعّل G-MScreen أو DLNA أو نقطة اتصال الرسيفر المحلية.',
      'اربط تلفونك على شبكة الرسيفر مباشرة عبر الواي فاي المحلي.',
      'أدخل IP الرسيفر المحلي والمنفذ ثم اضغط اتصال.',
    ],
  },
  usbCapture: {
    name: 'قطعة USB Capture (HDMI إلى OTG)',
    subtitle: 'HDMI الرسيفر -> USB Capture -> تلفون OTG',
    steps: [
      'وصل منفذ HDMI من الرسيفر إلى قطعة USB HDMI Capture.',
      'وصل القطعة في التلفون عبر وصلة OTG (أوفلاين بالكامل).',
      'اسمح بصلاحية USB OTG لقراءة شاشة الرسيفر ومؤشر الإشارة.',
      'اضغط اتصال للمتابعة الفورية أثناء تحريك الصحن.',
    ],
  },
  usbSerial: {
    name: 'سيريال RS232 (USB to RS232 OTG)',
    subtitle: 'RS232 الرسيفر -> محول OTG بسرعة 115200',
    steps: [
      'وصل منفذ RS232 في الرسيفر بمحول USB to RS232.',
      'وصل المحول بالتلفون عبر كابل OTG (أوفلاين بالكامل).',
      'سرعة النقل مضبوطة تلقائياً على BaudRate 115200.',
      'اضغط اتصال لقراءة بيانات التيونر مباشرة.',
    ],
  },
};
