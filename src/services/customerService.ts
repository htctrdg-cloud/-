export interface Customer {
  name: string;
  phone: string;
  city: string;
  sat: string;
  dishSize: string;
  price: number;
  date: string;
  notes: string;
  workType: string;
}

const STORAGE_KEY = 'customers_v1';

export function getAllCustomers(): Customer[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addCustomer(customer: Customer): Customer[] {
  const list = getAllCustomers();
  const updated = [customer, ...list];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCustomer(index: number): Customer[] {
  const list = getAllCustomers();
  const updated = list.filter((_, i) => i !== index);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function makeInvoice(c: Customer): string {
  const formattedPrice = Number.isInteger(c.price) ? String(c.price) : c.price.toFixed(1);
  return `*فاتورة عمل - فني اليمن (Fanni Yemen)*
--------------------------------
العميل: ${c.name}
الجوال: ${c.phone}
المدينة: ${c.city}
التاريخ: ${c.date}
--------------------------------
نوع العمل: ${c.workType}
القمر الصناعي: ${c.sat}
مقاس الصحن: ${c.dishSize}
المبلغ: ${formattedPrice} ريال
ملاحظات: ${c.notes.trim() ? c.notes : 'لا توجد'}
--------------------------------
*الضمان:* ضمان فني لمدة 3 أشهر على جودة الضبط وتثبيت الصحن والوصلات (لا يشمل الكسر أو العبث بالصحن أو أعطال الرسيفر الداخلية).
شكراً لاختياركم فني اليمن!`;
}
