import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  Info,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { CENTER_INFO, SUPPORTED_BRANDS } from '../data/centerInfo';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { SERVICES } from '../data/services';
import {
  buildDirectWhatsAppUrl,
  createPreparedOrder,
  requiresOwnershipConfirmation,
  validateServiceRequest,
  type PreparedOrder,
  type ServiceRequestInput,
  type ValidationErrors,
} from '../utils/serviceOrder';

export interface SelectionToken {
  value: string;
  seq: number;
}

interface ContactSectionProps {
  selectedServiceToken: SelectionToken;
  selectedBrandToken: SelectionToken;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INITIAL_FORM_STATE: ServiceRequestInput = {
  customerName: '',
  phone: '',
  brand: '',
  deviceModel: '',
  serviceTitle: '',
  notes: '',
  ownershipConfirmed: false,
};

export function ContactSection({
  selectedServiceToken,
  selectedBrandToken,
  nameInputRef,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<ServiceRequestInput>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedOrder, setPreparedOrder] = useState<PreparedOrder | null>(null);
  const [whatsappConfirmed, setWhatsappConfirmed] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<{
    target: string;
    status: 'success' | 'error';
  } | null>(null);
  const [imageError, setImageError] = useState(false);

  // Uses monotonic sequence tokens so re-selecting the same service/brand always updates the form
  useEffect(() => {
    if (selectedServiceToken.seq > 0 && selectedServiceToken.value) {
      setFormState((prev) => ({
        ...prev,
        serviceTitle: selectedServiceToken.value,
        ownershipConfirmed: requiresOwnershipConfirmation(selectedServiceToken.value)
          ? prev.ownershipConfirmed
          : false,
      }));
      setErrors((prev) => ({
        ...prev,
        serviceTitle: undefined,
        ownershipConfirmed: undefined,
      }));
      setPreparedOrder(null);
      setWhatsappConfirmed(false);
    }
  }, [selectedServiceToken]);

  useEffect(() => {
    if (selectedBrandToken.seq > 0 && selectedBrandToken.value) {
      setFormState((prev) => ({ ...prev, brand: selectedBrandToken.value }));
      setErrors((prev) => ({ ...prev, brand: undefined }));
      setPreparedOrder(null);
      setWhatsappConfirmed(false);
    }
  }, [selectedBrandToken]);

  const isSecuritySelected = requiresOwnershipConfirmation(formState.serviceTitle);
  const directWhatsAppHref = buildDirectWhatsAppUrl(formState.serviceTitle || undefined);

  const handleFieldChange = (
    field: keyof ServiceRequestInput,
    value: string | boolean
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (field !== 'notes' && errors[field as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyText = async (text: string, target: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        setCopyFeedback({ target, status: 'success' });
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(temp);
        setCopyFeedback({ target, status: ok ? 'success' : 'error' });
      } catch {
        setCopyFeedback({ target, status: 'error' });
      }
    }

    window.setTimeout(() => {
      setCopyFeedback((current) => (current?.target === target ? null : current));
    }, 2800);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validation = validateServiceRequest(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setWhatsappConfirmed(false);

    // Brief visual preparation phase prevents rapid duplicate clicks and shows honest loading state
    window.setTimeout(() => {
      const order = createPreparedOrder(formState);
      setPreparedOrder(order);
      setIsSubmitting(false);
    }, 220);
  };

  const handleEditOrder = () => {
    setPreparedOrder(null);
    setWhatsappConfirmed(false);
  };

  const handleResetOrder = () => {
    setPreparedOrder(null);
    setWhatsappConfirmed(false);
    setFormState(INITIAL_FORM_STATE);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--accent-text)]">تواصل مباشر وسريع</p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
            تواصل مع مركز الشرق أو جهّز طلب خدمتك
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            تواصل معنا مباشرة عبر الاتصال الهاتفي أو واتساب، أو استخدم النموذج أدناه لمراجعة
            تفاصيل هاتفك وتجهيز رسالة منظمة قبل فتح واتساب بإذنك.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Information Panel */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-input)]">
                {!imageError ? (
                  <img
                    src={MEDIA_ASSETS.flashingStation}
                    alt="محطة برمجة وتفليش الهواتف الذكية في مركز الشرق"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[var(--bg-surface)]">
                    <span className="text-base font-bold text-[var(--text-primary)]">
                      {CENTER_INFO.brandName}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  {CENTER_INFO.brandName}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  لصيانة وبرمجة الهواتف الذكية
                </p>

                <dl className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm">
                  <div className="flex items-start justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-[var(--text-muted)]">
                      <UserCheck
                        className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>المبرمج</span>
                    </dt>
                    <dd className="font-semibold text-[var(--text-primary)]">
                      {CENTER_INFO.programmer}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-[var(--text-muted)]">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>اتصال</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href={CENTER_INFO.phoneHref}
                        dir="ltr"
                        className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                      >
                        {CENTER_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(CENTER_INFO.phoneDisplay, 'phone')}
                        aria-label="نسخ رقم الاتصال 730161681"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                      >
                        {copyFeedback?.target === 'phone' && copyFeedback.status === 'success' ? (
                          <Check
                            className="h-4 w-4 text-[var(--status-success)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-[var(--text-muted)]">
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>واتساب</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href={directWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="font-mono tabular-nums font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                      >
                        {CENTER_INFO.whatsappDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(CENTER_INFO.whatsappDisplay, 'whatsapp')}
                        aria-label="نسخ رقم الواتساب 771941271"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                      >
                        {copyFeedback?.target === 'whatsapp' && copyFeedback.status === 'success' ? (
                          <Check
                            className="h-4 w-4 text-[var(--status-success)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-[var(--text-muted)] shrink-0">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>الموقع</span>
                    </dt>
                    <dd className="text-left font-medium leading-relaxed text-[var(--text-primary)]">
                      {CENTER_INFO.location}.
                    </dd>
                  </div>
                </dl>

                {/* Direct Working Call & WhatsApp Buttons */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-bold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>واتساب مباشر</span>
                  </a>

                  <a
                    href={CENTER_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--btn-secondary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--btn-secondary-hover)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>اتصال مباشر</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Validated Service Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              {preparedOrder ? (
                <div data-testid="order-confirmation" className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-[var(--border-subtle)] pb-5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--status-success-bg)' }}
                    >
                      <CheckCircle2
                        className="h-6 w-6 text-[var(--status-success)]"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                        مراجعة رسالة الطلب قبل الإرسال عبر واتساب
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        مرجع الرسالة:{' '}
                        <span
                          dir="ltr"
                          className="font-mono tabular-nums font-bold text-[var(--accent-text)]"
                        >
                          {preparedOrder.referenceId}
                        </span>{' '}
                        · لم يتم حفظ بياناتك في خادم أو قاعدة بيانات، ولن يُفتح واتساب إلا بعد
                        ضغطك على زر التأكيد أدناه.
                      </p>
                    </div>
                  </div>

                  {/* Exact Message Preview */}
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-4">
                    <p className="text-xs font-bold text-[var(--text-muted)]">
                      نص الرسالة التي ستُفتح في واتساب:
                    </p>
                    <pre
                      data-testid="whatsapp-message-preview"
                      className="mt-2 whitespace-pre-wrap font-[var(--font-sans)] text-sm leading-relaxed text-[var(--text-primary)]"
                    >
                      {preparedOrder.summaryText}
                    </pre>
                  </div>

                  {whatsappConfirmed && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-accent)] p-3.5 text-sm text-[var(--text-primary)]"
                      style={{ backgroundColor: 'var(--status-info-bg)' }}
                    >
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>
                        تم فتح رابط واتساب بناءً على طلبك. تأكد من إرسال الرسالة داخل تطبيق واتساب
                        لإتمام التواصل مع {CENTER_INFO.programmerTitle}.
                      </span>
                    </div>
                  )}

                  {copyFeedback?.target === 'summary' && (
                    <div
                      role="status"
                      className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium"
                      style={{
                        backgroundColor:
                          copyFeedback.status === 'success'
                            ? 'var(--status-success-bg)'
                            : 'var(--status-error-bg)',
                        color:
                          copyFeedback.status === 'success'
                            ? 'var(--status-success)'
                            : 'var(--status-error)',
                      }}
                    >
                      {copyFeedback.status === 'success'
                        ? 'تم نسخ نص الرسالة إلى الحافظة بنجاح.'
                        : 'تعذّر النسخ التلقائي؛ يمكنك تحديد النص أعلاه ونسخه يدوياً.'}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedOrder.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setWhatsappConfirmed(true)}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-bold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>تأكيد وفتح واتساب للإرسال</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyText(preparedOrder.summaryText, 'summary')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--btn-secondary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-secondary-hover)] cursor-pointer whitespace-nowrap"
                    >
                      <Copy className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>نسخ نص الرسالة</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEditOrder}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
                    >
                      <Edit3 className="h-4 w-4" aria-hidden="true" />
                      <span>تعديل البيانات</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetOrder}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>طلب جديد</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="نموذج طلب خدمة صيانة أو برمجة">
                  <div className="border-b border-[var(--border-subtle)] pb-5">
                    <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                      نموذج تجهيز طلب الخدمة
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      أدخل بيانات هاتفك والخدمة المطلوبة لعرض ملخص الرسالة ومراجعتها قبل إرسالها
                      عبر واتساب.
                    </p>
                  </div>

                  {/* Honest Privacy & No-Backend Notice */}
                  <div
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                    style={{ backgroundColor: 'var(--status-info-bg)' }}
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <span>
                      ملاحظة الخصوصية: لا تتوفر خدمة خلفية لتخزين الطلبات في قاعدة بيانات حالياً،
                      ولا يتم حفظ بياناتك الشخصية محلياً. يتم تجهيز الرسالة لتراجعها وتؤكد فتح
                      واتساب بنفسك.
                    </span>
                  </div>

                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--status-error)] p-3.5 text-sm font-medium text-[var(--status-error)]"
                      style={{ backgroundColor: 'var(--status-error-bg)' }}
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>يرجى استكمال الحقول الموضّحة أدناه بشكل صحيح قبل المتابعة.</span>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="order-customer-name"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        الاسم الكامل <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="order-customer-name"
                        name="customerName"
                        type="text"
                        autoComplete="name"
                        value={formState.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'error-customer-name' : undefined}
                        placeholder="أدخل اسمك الكامل"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      />
                      {errors.customerName && (
                        <p
                          id="error-customer-name"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        رقم الهاتف أو الواتساب <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <input
                        id="order-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        autoComplete="tel"
                        value={formState.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="771941271"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-2.5 text-right font-mono text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Brand Selector */}
                    <div>
                      <label
                        htmlFor="order-brand"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        الشركة المصنّعة <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <select
                        id="order-brand"
                        name="brand"
                        value={formState.brand}
                        onChange={(e) => handleFieldChange('brand', e.target.value)}
                        aria-invalid={Boolean(errors.brand)}
                        aria-describedby={errors.brand ? 'error-brand' : undefined}
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      >
                        <option value="">اختر نوع الشركة</option>
                        {SUPPORTED_BRANDS.map((brand) => (
                          <option key={brand.id} value={brand.name}>
                            {brand.name} – {brand.arabicLabel}
                          </option>
                        ))}
                        <option value="أخرى">شركة أخرى</option>
                      </select>
                      {errors.brand && (
                        <p
                          id="error-brand"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.brand}
                        </p>
                      )}
                    </div>

                    {/* Device Model */}
                    <div>
                      <label
                        htmlFor="order-model"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        موديل الهاتف <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <input
                        id="order-model"
                        name="deviceModel"
                        type="text"
                        value={formState.deviceModel}
                        onChange={(e) => handleFieldChange('deviceModel', e.target.value)}
                        aria-invalid={Boolean(errors.deviceModel)}
                        aria-describedby={errors.deviceModel ? 'error-model' : undefined}
                        placeholder="مثال: Galaxy A54 أو Redmi Note 13"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      />
                      {errors.deviceModel && (
                        <p
                          id="error-model"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.deviceModel}
                        </p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-service"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        الخدمة المطلوبة <span className="text-[var(--accent-text)]">*</span>
                      </label>
                      <select
                        id="order-service"
                        name="serviceTitle"
                        value={formState.serviceTitle}
                        onChange={(e) => handleFieldChange('serviceTitle', e.target.value)}
                        aria-invalid={Boolean(errors.serviceTitle)}
                        aria-describedby={errors.serviceTitle ? 'error-service' : undefined}
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      >
                        <option value="">اختر الخدمة المطلوبة</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.indexLabel}. {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.serviceTitle && (
                        <p
                          id="error-service"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.serviceTitle}
                        </p>
                      )}
                    </div>

                    {/* Conditional Ownership & Official Recovery Notice for Security / Unlock Services */}
                    {isSecuritySelected && (
                      <div className="sm:col-span-2 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft-bg)] p-4">
                        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <ShieldAlert
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                            aria-hidden="true"
                          />
                          <p>
                            تنبيه مهم: خدمات الحماية (FRP) وفك قفل الشاشة مقتصرة حصراً على الأجهزة
                            التي يملكها العميل أو لديه تفويض قانوني بشأنها. كما يُنصح دائماً
                            بمحاولة استعادة الحسابات المرتبطة عبر القنوات الرسمية للشركات المصنّعة
                            (Google / Samsung / Xiaomi / Huawei).
                          </p>
                        </div>

                        <label className="mt-3 flex items-start gap-2.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer">
                          <input
                            id="order-ownership-confirm"
                            type="checkbox"
                            checked={formState.ownershipConfirmed}
                            onChange={(e) =>
                              handleFieldChange('ownershipConfirmed', e.target.checked)
                            }
                            aria-invalid={Boolean(errors.ownershipConfirmed)}
                            aria-describedby={
                              errors.ownershipConfirmed ? 'error-ownership' : undefined
                            }
                            className="mt-1 h-4 w-4 shrink-0 rounded accent-[var(--accent-primary)]"
                          />
                          <span>
                            أقرّ بأن الهاتف مملوك لي أو لدي تفويض قانوني صريح لطلب هذه الخدمة.
                          </span>
                        </label>

                        {errors.ownershipConfirmed && (
                          <p
                            id="error-ownership"
                            role="alert"
                            className="mt-2 text-xs font-medium text-[var(--status-error)]"
                          >
                            {errors.ownershipConfirmed}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Problem Notes */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-notes"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        وصف العطل أو ملاحظات إضافية (اختياري)
                      </label>
                      <textarea
                        id="order-notes"
                        name="notes"
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => handleFieldChange('notes', e.target.value)}
                        placeholder="اشرح باختصار حالة الهاتف أو المشكلة الحالية..."
                        className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)]"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
                    <p className="text-xs text-[var(--text-muted)]">
                      سيتم عرض تفاصيل الرسالة كاملة للمراجعة قبل فتح واتساب.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-bold text-[var(--accent-on-primary)] transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>جاري تجهيز الرسالة...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>مراجعة وتجهيز الطلب</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
