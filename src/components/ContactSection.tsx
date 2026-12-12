import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  UserCheck,
} from 'lucide-react';
import { CENTER_INFO, MEDIA_ASSETS, SUPPORTED_BRANDS } from '../data/centerInfo';
import { SERVICES } from '../data/services';
import {
  buildDirectWhatsAppUrl,
  createSubmittedOrder,
  validateServiceRequest,
  type ServiceRequestInput,
  type SubmittedOrder,
  type ValidationErrors,
} from '../utils/serviceOrder';

interface ContactSectionProps {
  preselectedService: string;
  preselectedBrand: string;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INITIAL_FORM_STATE: ServiceRequestInput = {
  customerName: '',
  phone: '',
  brand: '',
  deviceModel: '',
  serviceTitle: '',
  notes: '',
};

export function ContactSection({
  preselectedService,
  preselectedBrand,
  nameInputRef,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<ServiceRequestInput>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, serviceTitle: preselectedService }));
      setErrors((prev) => ({ ...prev, serviceTitle: undefined }));
      setSubmittedOrder(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedBrand) {
      setFormState((prev) => ({ ...prev, brand: preselectedBrand }));
      setErrors((prev) => ({ ...prev, brand: undefined }));
      setSubmittedOrder(null);
    }
  }, [preselectedBrand]);

  const directWhatsAppHref = buildDirectWhatsAppUrl(formState.serviceTitle || undefined);

  const handleFieldChange = (field: keyof ServiceRequestInput, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (field !== 'notes' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(key);
      window.setTimeout(() => {
        setCopiedTarget((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateServiceRequest(formState);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const order = createSubmittedOrder(formState);
    setSubmittedOrder(order);
  };

  const handleNewOrder = () => {
    setSubmittedOrder(null);
    setFormState(INITIAL_FORM_STATE);
    setErrors({});
  };

  return (
    <section id="contact" className="border-b border-white/10 bg-[#06080D] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#60A5FA]">تواصل مباشر وسريع</p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            تواصل مع مركز الشرق أو اطلب خدمتك الآن
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            تواصل معنا مباشرة عبر الاتصال الهاتفي أو واتساب، أو املأ نموذج طلب الخدمة لتجهيز كافة
            تفاصيل جهازك وإرسالها فوراً إلى المبرمج.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Information Panel */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C101A]">
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#0A0F1A]">
                {!imageError ? (
                  <img
                    src={MEDIA_ASSETS.flashingStation}
                    alt="محطة برمجة وتفليش الهواتف الذكية في مركز الشرق"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#101A31] to-[#06080D]">
                    <span className="text-base font-bold text-white">{CENTER_INFO.brandName}</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C101A] to-transparent"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-white">{CENTER_INFO.brandName}</h3>
                <p className="mt-1 text-sm text-slate-400">لصيانة وبرمجة الهواتف الذكية</p>

                <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm">
                  <div className="flex items-start justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-slate-400">
                      <UserCheck className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span>المبرمج</span>
                    </dt>
                    <dd className="font-semibold text-white">{CENTER_INFO.programmer}</dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-slate-400">
                      <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span>اتصال</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href={CENTER_INFO.phoneHref}
                        dir="ltr"
                        className="font-mono tabular-nums font-semibold text-white transition-colors hover:text-[#60A5FA]"
                      >
                        {CENTER_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(CENTER_INFO.phoneDisplay, 'phone')}
                        aria-label="نسخ رقم الاتصال"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-[#3B82F6]/50 hover:text-white cursor-pointer"
                      >
                        {copiedTarget === 'phone' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-slate-400">
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span>واتساب</span>
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href={directWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="font-mono tabular-nums font-semibold text-white transition-colors hover:text-[#60A5FA]"
                      >
                        {CENTER_INFO.whatsappDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(CENTER_INFO.whatsappDisplay, 'whatsapp')}
                        aria-label="نسخ رقم الواتساب"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-[#3B82F6]/50 hover:text-white cursor-pointer"
                      >
                        {copiedTarget === 'whatsapp' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-slate-400 shrink-0">
                      <MapPin className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span>الموقع</span>
                    </dt>
                    <dd className="text-left font-medium leading-relaxed text-white">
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
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>واتساب مباشر</span>
                  </a>

                  <a
                    href={CENTER_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#3B82F6]/60 hover:bg-white/[0.08] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    <Phone className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>اتصال مباشر</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Service Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0C101A] p-6 sm:p-8">
              {submittedOrder ? (
                <div data-testid="order-confirmation" className="space-y-6">
                  <div className="flex items-start gap-3.5 border-b border-white/10 pb-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A]/40 text-[#60A5FA]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white">
                        تم تجهيز طلب الخدمة بنجاح
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        رقم المرجع:{' '}
                        <span
                          dir="ltr"
                          className="font-mono tabular-nums font-semibold text-[#60A5FA]"
                        >
                          {submittedOrder.referenceId}
                        </span>{' '}
                        · يمكنك إرسال التفاصيل الآن عبر واتساب مباشرة إلى {CENTER_INFO.programmerTitle}.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div className="rounded-xl border border-white/8 bg-[#080C14] p-4">
                      <dt className="text-xs text-slate-400">الاسم الكامل</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedOrder.customerName}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-[#080C14] p-4">
                      <dt className="text-xs text-slate-400">رقم التواصل</dt>
                      <dd dir="ltr" className="mt-1 text-right font-mono tabular-nums font-semibold text-white">
                        {submittedOrder.phone}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-[#080C14] p-4">
                      <dt className="text-xs text-slate-400">الجهاز والموديل</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedOrder.brand} · {submittedOrder.deviceModel}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/8 bg-[#080C14] p-4">
                      <dt className="text-xs text-slate-400">الخدمة المطلوبة</dt>
                      <dd className="mt-1 font-semibold text-white">
                        {submittedOrder.serviceTitle}
                      </dd>
                    </div>
                  </dl>

                  {submittedOrder.notes && (
                    <div className="rounded-xl border border-white/8 bg-[#080C14] p-4 text-sm">
                      <p className="text-xs text-slate-400">ملاحظات العطل</p>
                      <p className="mt-1 leading-relaxed text-slate-200">{submittedOrder.notes}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedOrder.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>إرسال الطلب عبر واتساب</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyText(submittedOrder.summaryText, 'summary')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08] cursor-pointer whitespace-nowrap"
                    >
                      {copiedTarget === 'summary' ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>تم نسخ ملخص الطلب</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                          <span>نسخ تفاصيل الطلب</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleNewOrder}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>طلب خدمة أخرى</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="نموذج طلب خدمة صيانة أو برمجة">
                  <div className="border-b border-white/10 pb-5">
                    <h3 className="text-xl font-extrabold text-white">نموذج طلب الخدمة</h3>
                    <p className="mt-1 text-sm text-slate-400">
                      أدخل بيانات هاتفك والخدمة المطلوبة لتجهيز طلبك وإرساله مباشرة إلى المبرمج.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="order-customer-name"
                        className="block text-sm font-medium text-slate-200"
                      >
                        الاسم الكامل <span className="text-[#60A5FA]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="order-customer-name"
                        name="customerName"
                        type="text"
                        value={formState.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'error-customer-name' : undefined}
                        placeholder="أدخل اسمك الكامل"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                      />
                      {errors.customerName && (
                        <p
                          id="error-customer-name"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-sm font-medium text-slate-200"
                      >
                        رقم الهاتف أو الواتساب <span className="text-[#60A5FA]">*</span>
                      </label>
                      <input
                        id="order-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        value={formState.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="771941271"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-2.5 text-right font-mono text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Brand Selector */}
                    <div>
                      <label
                        htmlFor="order-brand"
                        className="block text-sm font-medium text-slate-200"
                      >
                        الشركة المصنّعة <span className="text-[#60A5FA]">*</span>
                      </label>
                      <select
                        id="order-brand"
                        name="brand"
                        value={formState.brand}
                        onChange={(e) => handleFieldChange('brand', e.target.value)}
                        aria-invalid={Boolean(errors.brand)}
                        aria-describedby={errors.brand ? 'error-brand' : undefined}
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-2.5 text-sm text-white transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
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
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {errors.brand}
                        </p>
                      )}
                    </div>

                    {/* Device Model */}
                    <div>
                      <label
                        htmlFor="order-model"
                        className="block text-sm font-medium text-slate-200"
                      >
                        موديل الهاتف <span className="text-[#60A5FA]">*</span>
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
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                      />
                      {errors.deviceModel && (
                        <p
                          id="error-model"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {errors.deviceModel}
                        </p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-service"
                        className="block text-sm font-medium text-slate-200"
                      >
                        الخدمة المطلوبة <span className="text-[#60A5FA]">*</span>
                      </label>
                      <select
                        id="order-service"
                        name="serviceTitle"
                        value={formState.serviceTitle}
                        onChange={(e) => handleFieldChange('serviceTitle', e.target.value)}
                        aria-invalid={Boolean(errors.serviceTitle)}
                        aria-describedby={errors.serviceTitle ? 'error-service' : undefined}
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-2.5 text-sm text-white transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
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
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {errors.serviceTitle}
                        </p>
                      )}
                    </div>

                    {/* Problem Notes */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-notes"
                        className="block text-sm font-medium text-slate-200"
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
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#080C14] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <p className="text-xs text-slate-400">
                      تُعالج جميع طلبات فك القفل والبرمجة وفق الصلاحيات القانونية المعتمدة.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>تأكيد طلب الخدمة</span>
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
