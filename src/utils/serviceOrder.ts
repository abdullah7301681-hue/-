import { CENTER_INFO } from '../data/centerInfo';
import type { ServiceCategory, ServiceItem } from '../data/services';

export interface ServiceRequestInput {
  customerName: string;
  phone: string;
  brand: string;
  deviceModel: string;
  serviceTitle: string;
  notes: string;
  ownershipConfirmed: boolean;
}

export interface ValidationErrors {
  customerName?: string;
  phone?: string;
  brand?: string;
  deviceModel?: string;
  serviceTitle?: string;
  ownershipConfirmed?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationErrors;
}

export interface PreparedOrder extends ServiceRequestInput {
  referenceId: string;
  createdAtLabel: string;
  whatsappUrl: string;
  summaryText: string;
  isSecurityService: boolean;
}

const SECURITY_SERVICE_TITLES = new Set([
  'خدمات FRP',
  'فك قفل الشاشة وفق الصلاحيات القانونية',
]);

export function requiresOwnershipConfirmation(serviceTitle: string): boolean {
  return SECURITY_SERVICE_TITLES.has(serviceTitle.trim());
}

/**
 * Normalizes Arabic/Eastern numerals to ASCII digits and strips formatting whitespace/dashes.
 */
export function normalizePhoneDigits(rawPhone: string): string {
  const arabicZero = '٠'.charCodeAt(0);
  const persianZero = '۰'.charCodeAt(0);

  let ascii = '';
  for (const ch of rawPhone) {
    const code = ch.charCodeAt(0);
    if (code >= arabicZero && code <= arabicZero + 9) {
      ascii += String(code - arabicZero);
    } else if (code >= persianZero && code <= persianZero + 9) {
      ascii += String(code - persianZero);
    } else {
      ascii += ch;
    }
  }

  return ascii.replace(/[\s\-().+]/g, '');
}

/**
 * Validates customer service request fields with clear Arabic feedback.
 */
export function validateServiceRequest(input: ServiceRequestInput): ValidationResult {
  const errors: ValidationErrors = {};

  const trimmedName = input.customerName.trim();
  if (!trimmedName) {
    errors.customerName = 'يرجى إدخال الاسم الكامل.';
  } else if (trimmedName.length < 2) {
    errors.customerName = 'يجب أن يحتوي الاسم على حرفين على الأقل.';
  }

  const normalizedDigits = normalizePhoneDigits(input.phone.trim());
  if (!normalizedDigits) {
    errors.phone = 'يرجى إدخال رقم الهاتف أو الواتساب للتواصل.';
  } else if (!/^\d{8,15}$/.test(normalizedDigits)) {
    errors.phone = 'يرجى إدخال رقم هاتف صحيح (من 8 إلى 15 رقماً، مثل 771941271).';
  }

  if (!input.brand.trim()) {
    errors.brand = 'يرجى اختيار نوع الشركة المصنّعة للهاتف.';
  }

  if (!input.deviceModel.trim()) {
    errors.deviceModel = 'يرجى كتابة موديل الهاتف (مثال: Galaxy A54 أو Redmi Note 13).';
  }

  if (!input.serviceTitle.trim()) {
    errors.serviceTitle = 'يرجى اختيار الخدمة المطلوبة.';
  }

  if (requiresOwnershipConfirmation(input.serviceTitle) && !input.ownershipConfirmed) {
    errors.ownershipConfirmed =
      'لخدمات الحماية وفك القفل، يرجى الإقرار بأن الهاتف مملوك لك أو لديك تفويض قانوني بشأنه.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Filters the service catalog by category tab and Arabic/Latin search terms.
 */
export function filterServices(
  services: ServiceItem[],
  category: ServiceCategory,
  searchQuery: string
): ServiceItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return services.filter((service) => {
    const matchesCategory = category === 'all' || service.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      service.title,
      service.description,
      service.categoryLabel,
      service.scope,
      service.details.whenNeeded,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Generates a readable local reference code for the prepared WhatsApp message.
 */
export function generateOrderRef(seedTimestamp: number = Date.now()): string {
  const suffix = String(Math.abs(seedTimestamp) % 100000).padStart(5, '0');
  return `SHQ-${suffix}`;
}

/**
 * Builds the Arabic plain-text order summary for user review before opening WhatsApp.
 */
export function formatOrderSummary(
  input: ServiceRequestInput,
  referenceId: string
): string {
  const lines = [
    `السلام عليكم ورحمة الله،`,
    `طلب خدمة عبر موقع ${CENTER_INFO.brandName}`,
    `مرجع الرسالة: ${referenceId}`,
    `الاسم: ${input.customerName.trim()}`,
    `رقم التواصل: ${normalizePhoneDigits(input.phone.trim())}`,
    `الشركة: ${input.brand.trim()}`,
    `الموديل: ${input.deviceModel.trim()}`,
    `الخدمة المطلوبة: ${input.serviceTitle.trim()}`,
  ];

  if (requiresOwnershipConfirmation(input.serviceTitle) && input.ownershipConfirmed) {
    lines.push('إقرار الملكية: أقر بأن الجهاز مملوك لي أو لدي تفويض قانوني بشأنه.');
  }

  if (input.notes.trim()) {
    lines.push(`تفاصيل العطل: ${input.notes.trim()}`);
  }

  return lines.join('\n');
}

/**
 * Builds a working WhatsApp deep link for a direct inquiry or reviewed service request.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CENTER_INFO.whatsappInternational}?text=${encoded}`;
}

export function buildDirectWhatsAppUrl(serviceTitle?: string): string {
  const text = serviceTitle
    ? `السلام عليكم ${CENTER_INFO.brandName}، أرغب بالاستفسار عن خدمة: ${serviceTitle}`
    : `السلام عليكم ${CENTER_INFO.brandName}، أرغب في الاستفسار عن خدمات صيانة وبرمجة الهواتف الذكية.`;
  return buildWhatsAppUrl(text);
}

/**
 * Prepares a reviewable WhatsApp message payload (does not imply remote DB persistence).
 */
export function createPreparedOrder(
  input: ServiceRequestInput,
  now: Date = new Date()
): PreparedOrder {
  const referenceId = generateOrderRef(now.getTime());
  const summaryText = formatOrderSummary(input, referenceId);
  const whatsappUrl = buildWhatsAppUrl(summaryText);
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  return {
    ...input,
    customerName: input.customerName.trim(),
    phone: normalizePhoneDigits(input.phone.trim()),
    brand: input.brand.trim(),
    deviceModel: input.deviceModel.trim(),
    serviceTitle: input.serviceTitle.trim(),
    notes: input.notes.trim(),
    referenceId,
    createdAtLabel: `${hours}:${minutes}`,
    whatsappUrl,
    summaryText,
    isSecurityService: requiresOwnershipConfirmation(input.serviceTitle),
  };
}
