export interface LicenseStatus {
  isRegistered: boolean;
  isActive: boolean;
  isPaid: boolean;
  remainingDays: number;
  techName: string;
  techPhone: string;
  deviceId: string;
  statusText: string;
}

export const TRIAL_DAYS = 15;
export const SUBSCRIPTION_DAYS = 180;
export const FEE_YEMENI_RIAL = 15000;
export const ADMIN_PHONE = '773143897';
export const ADMIN_PASSWORD = 'kariim1144';

const KEY_DEVICE_ID = 'device_id';
const KEY_TECH_NAME = 'tech_name';
const KEY_TECH_PHONE = 'tech_phone';
const KEY_REGISTERED = 'is_registered';
const KEY_TRIAL_START = 'trial_start_ms';
const KEY_SUB_EXPIRY = 'sub_expiry_ms';
const KEY_USED_CODES = 'used_codes_v1';

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const SECRET_SALT = 'FANNI_YEMEN_2026_KARIIM_9918';

function normalizeYemenPhone(input: string): string {
  let digits = input.replace(/[^0-9]/g, '');
  if (digits.startsWith('00967')) {
    digits = digits.slice(5);
  } else if (digits.startsWith('967') && digits.length > 9) {
    digits = digits.slice(3);
  }
  return digits;
}

export function verifyAdminCredentials(phone: string, password: string): boolean {
  return normalizeYemenPhone(phone) === ADMIN_PHONE && password.trim() === ADMIN_PASSWORD;
}

export function getOrCreateDeviceId(): string {
  const existing = localStorage.getItem(KEY_DEVICE_ID);
  if (existing && existing.length > 0) {
    return existing;
  }

  const part = (len: number) =>
    Array.from({ length: len }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');

  const newId = `FY-WEB-${part(4)}-${part(4)}`;
  localStorage.setItem(KEY_DEVICE_ID, newId);
  return newId;
}

export function registerTechnician(name: string, phone: string): void {
  getOrCreateDeviceId();
  localStorage.setItem(KEY_TECH_NAME, name.trim());
  localStorage.setItem(KEY_TECH_PHONE, phone.trim());
  localStorage.setItem(KEY_REGISTERED, 'true');
  if (!localStorage.getItem(KEY_TRIAL_START)) {
    localStorage.setItem(KEY_TRIAL_START, String(Date.now()));
  }
}

export function getLicenseStatus(): LicenseStatus {
  const deviceId = getOrCreateDeviceId();
  const isRegistered = localStorage.getItem(KEY_REGISTERED) === 'true';
  const techName = localStorage.getItem(KEY_TECH_NAME) ?? '';
  const techPhone = localStorage.getItem(KEY_TECH_PHONE) ?? '';
  const nowMs = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const subExpiryMs = Number(localStorage.getItem(KEY_SUB_EXPIRY) ?? '0');
  if (subExpiryMs > nowMs) {
    const daysLeft = Math.ceil((subExpiryMs - nowMs) / dayMs);
    return {
      isRegistered,
      isActive: true,
      isPaid: true,
      remainingDays: daysLeft,
      techName,
      techPhone,
      deviceId,
      statusText: `اشتراك مدفوع مفعل (متبقي ${daysLeft} يوم)`,
    };
  }

  const trialStartRaw = localStorage.getItem(KEY_TRIAL_START);
  if (isRegistered && trialStartRaw) {
    const trialEndMs = Number(trialStartRaw) + TRIAL_DAYS * dayMs;
    if (trialEndMs > nowMs) {
      const daysLeft = Math.ceil((trialEndMs - nowMs) / dayMs);
      return {
        isRegistered: true,
        isActive: true,
        isPaid: false,
        remainingDays: daysLeft,
        techName,
        techPhone,
        deviceId,
        statusText: `تجربة مجانية 15 يوم (متبقي ${daysLeft} يوم)`,
      };
    }
    return {
      isRegistered: true,
      isActive: false,
      isPaid: false,
      remainingDays: 0,
      techName,
      techPhone,
      deviceId,
      statusText: 'انتهت الفترة المجانية — يرجى التفعيل (15,000 ريال / 6 أشهر)',
    };
  }

  return {
    isRegistered,
    isActive: false,
    isPaid: false,
    remainingDays: 0,
    techName,
    techPhone,
    deviceId,
    statusText: 'غير مسجل بعد',
  };
}

function hashToChars(input: string, length: number): string {
  const bytes = new TextEncoder().encode(input);
  let h1 = 5381;
  let h2 = 2166136261;
  for (const b of bytes) {
    h1 = (h1 * 33 + b) & 0x7fffffff;
    h2 = ((h2 ^ b) * 16777) & 0x7fffffff;
  }
  let out = '';
  let state = (h1 ^ h2) & 0x7fffffff;
  for (let i = 0; i < length; i++) {
    state = (state * 48271 + 12345 + i * 97) & 0x7fffffff;
    const idx = (state >> 10) % ALPHABET.length;
    out += ALPHABET[idx];
  }
  return out;
}

export function generateActivationCode(deviceId: string, batch = 1): string {
  const normalizedId = deviceId.trim().toUpperCase();
  const clamped = Math.max(1, Math.min(99, batch));
  const batchStr = String(clamped).padStart(2, '0');
  const body = hashToChars(`${normalizedId}|${batchStr}|${SECRET_SALT}`, 6);
  const check = hashToChars(`CHK|${batchStr}|${body}|${SECRET_SALT}`, 2);
  return `FY-${batchStr}-${body}-${check}`;
}

export function activateWithCode(rawCode: string): string | null {
  const cleaned = rawCode.trim().toUpperCase();
  const parts = cleaned.split('-');
  if (
    parts.length !== 4 ||
    parts[0] !== 'FY' ||
    parts[1].length !== 2 ||
    parts[2].length !== 6 ||
    parts[3].length !== 2
  ) {
    return 'صيغة كود التفعيل غير صحيحة (مثال: FY-01-XXXXXX-XX)';
  }

  const batch = Number.parseInt(parts[1], 10);
  if (Number.isNaN(batch) || batch < 1 || batch > 99) {
    return 'رقم الدفعة في الكود غير صحيح';
  }

  const deviceId = getOrCreateDeviceId();
  const expected = generateActivationCode(deviceId, batch);
  if (cleaned !== expected) {
    return 'كود التفعيل لا يطابق معرف هذا الجهاز';
  }

  const usedRaw = localStorage.getItem(KEY_USED_CODES);
  const usedCodes: string[] = usedRaw ? JSON.parse(usedRaw) : [];
  if (usedCodes.includes(cleaned)) {
    return 'تم استخدام هذا الكود مسبقاً على هذا الجهاز';
  }

  const nowMs = Date.now();
  const currentExpiryMs = Number(localStorage.getItem(KEY_SUB_EXPIRY) ?? '0');
  const baseMs = currentExpiryMs > nowMs ? currentExpiryMs : nowMs;
  const newExpiryMs = baseMs + SUBSCRIPTION_DAYS * 24 * 60 * 60 * 1000;

  localStorage.setItem(KEY_SUB_EXPIRY, String(newExpiryMs));
  usedCodes.push(cleaned);
  localStorage.setItem(KEY_USED_CODES, JSON.stringify(usedCodes));
  localStorage.setItem(KEY_REGISTERED, 'true');
  return null;
}
